"use server";
// Messages control centre. The Developer controls everything; chat moderators (assigned only by the Developer) manage
// groups, reports and restrictions; a group's own administrators manage that group's description and members.
import { revalidatePath } from "next/cache";
import { requireMe, type Me } from "@/lib/auth";
import { sql } from "@/lib/db";
import { audit, clean } from "@/lib/security";
import { setSetting } from "@/lib/settings";
import { ChatError, UUID, chatSettings, isChatAdmin, retireKey, syncMembership, systemNote, purgeExpired } from "@/lib/chat";
import { normaliseChatSettings, type AutoRule } from "@/lib/logic/chat-policy";
import { moderate } from "@/lib/logic/moderation";
import { prepareAttachment } from "@/lib/attachments";
import { createHash } from "node:crypto";

type State = { error?: string; ok?: string };
const id = (v: unknown) => { const s = clean(v, 40); return UUID.test(s) ? s : null; };
const P = "/portal/chat/admin";

async function admin(): Promise<Me> {
  const me = await requireMe();
  if (!(await isChatAdmin(me))) throw new ChatError("Only the Developer or an assigned chat moderator can do this.", 403);
  return me;
}
async function developer(): Promise<Me> {
  const me = await requireMe();
  if (me.role !== "developer") throw new ChatError("Only the Developer can do this.", 403);
  return me;
}
/** Group administrators may manage their own group; chat admins may manage every group. */
async function groupManager(groupId: string | null): Promise<{ me: Me; group: Record<string, any>; chatAdmin: boolean }> {
  const me = await requireMe();
  if (!groupId) throw new ChatError("Group not found.", 404);
  const [group] = await sql`SELECT * FROM chat_conversations WHERE id = ${groupId} AND school_id = ${me.schoolId} AND kind = 'group'`;
  if (!group) throw new ChatError("Group not found.", 404);
  const chatAdmin = await isChatAdmin(me);
  if (!chatAdmin) {
    const [m] = await sql`SELECT role FROM chat_members WHERE conversation_id = ${groupId} AND user_id = ${me.id} AND NOT removed`;
    if (m?.role !== "admin") throw new ChatError("Only this group's administrators can do this.", 403);
  }
  return { me, group, chatAdmin };
}
const wrap = (fn: (fd: FormData) => Promise<string | void>) => async (_p: State, fd: FormData): Promise<State> => {
  try { const ok = await fn(fd); revalidatePath(P); return { ok: ok || "Saved." }; }
  catch (e) { return { error: e instanceof ChatError ? e.message : "Something went wrong. Please try again." }; }
};
const textOk = (s: string, what: string) => { const r = moderate(s); if (!r.ok) throw new ChatError(`${what}: ${r.reason}`); };

function ruleFrom(fd: FormData): AutoRule {
  const kind = clean(fd.get("rule"), 20);
  if (kind === "staff") return { kind: "staff" };
  if (kind === "staff_parents") return { kind: "staff_parents" };
  if (kind === "class") { const c = id(fd.get("classId")); if (!c) throw new ChatError("Choose the class."); return { kind: "class", classId: c }; }
  if (kind === "roles") { const roles = fd.getAll("roles").map((r) => clean(r, 40)).filter(Boolean); if (!roles.length) throw new ChatError("Tick at least one role."); return { kind: "roles", roles }; }
  return { kind: "manual" };
}

export const createGroup = wrap(async (fd) => {
  const me = await admin();
  const name = clean(fd.get("name"), 80), description = clean(fd.get("description"), 400);
  if (!name) throw new ChatError("Enter the group name.");
  textOk(name, "Name"); if (description) textOk(description, "Description");
  const rule = ruleFrom(fd);
  const [g] = await sql`INSERT INTO chat_conversations (school_id, kind, name, description, rule, admins_only_post, created_by)
                        VALUES (${me.schoolId}, 'group', ${name}, ${description}, ${sql.json(rule as never)}, ${fd.get("adminsOnly") === "on"}, ${me.id}) RETURNING id`;
  await sql`INSERT INTO chat_members (conversation_id, user_id, role, source) VALUES (${g.id}, ${me.id}, 'admin', 'manual') ON CONFLICT DO NOTHING`;
  const r = await syncMembership(me.schoolId, undefined, g.id);
  await systemNote(g.id, `${me.name} created this group.`);
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.group_create", entity: "chat_conversation", entityId: g.id, meta: { name, rule } });
  return `Group created with ${r.added + 1} member${r.added ? "s" : ""}.`;
});

export const updateGroup = wrap(async (fd) => {
  const { me, group, chatAdmin } = await groupManager(id(fd.get("id")));
  const description = clean(fd.get("description"), 400);
  if (description) textOk(description, "Description");
  const adminsOnly = fd.get("adminsOnly") === "on";
  let name = group.name as string;
  let rule = group.rule as AutoRule;
  if (chatAdmin) {
    name = clean(fd.get("name"), 80) || name; textOk(name, "Name");
    if (fd.get("rule")) rule = ruleFrom(fd);
  }
  await sql`UPDATE chat_conversations SET name = ${name}, description = ${description}, admins_only_post = ${adminsOnly}, rule = ${sql.json(rule as never)} WHERE id = ${group.id}`;
  if (name !== group.name) await systemNote(group.id, `${me.name} renamed the group to "${name}".`);
  if (JSON.stringify(rule) !== JSON.stringify(group.rule)) await syncMembership(me.schoolId, undefined, group.id);
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.group_update", entity: "chat_conversation", entityId: group.id, meta: { name, adminsOnly, rule } });
  return "Group updated.";
});

export const setGroupIcon = wrap(async (fd) => {
  const { me, group, chatAdmin } = await groupManager(id(fd.get("id")));
  if (!chatAdmin) throw new ChatError("Only chat administrators can change the group icon.", 403);
  const f = fd.get("icon");
  if (!(f instanceof File) || !f.size) throw new ChatError("Choose an image.");
  if (!/\.(png|jpe?g|webp)$/i.test(f.name)) throw new ChatError("The icon must be a PNG, JPEG or WebP image.");
  const p = await prepareAttachment(f.name, Buffer.from(await f.arrayBuffer()));
  if (!p.ok) throw new ChatError(p.error);
  const [file] = await sql`INSERT INTO chat_files (school_id, name, mime, kind, size, original_size, method, sha256, data, uploaded_by)
    VALUES (${me.schoolId}, ${p.name}, ${p.mime}, ${p.kind}, ${p.finalSize}, ${p.originalSize}, ${p.method}, ${createHash("sha256").update(p.data).digest("hex")}, ${p.data}, ${me.id}) RETURNING id`;
  await sql`UPDATE chat_conversations SET icon_file = ${file.id} WHERE id = ${group.id}`;
  return "Icon updated.";
});

export const archiveGroup = wrap(async (fd) => {
  const me = await admin();
  const gid = id(fd.get("id")); const on = fd.get("on") === "1";
  const [g] = await sql`UPDATE chat_conversations SET archived = ${on} WHERE id = ${gid} AND school_id = ${me.schoolId} AND kind = 'group' RETURNING id`;
  if (!g) throw new ChatError("Group not found.");
  await systemNote(g.id, on ? `${me.name} archived this group. It is now read-only.` : `${me.name} restored this group.`);
  await audit({ schoolId: me.schoolId, actorId: me.id, action: on ? "chat.group_archive" : "chat.group_restore", entity: "chat_conversation", entityId: g.id });
  return on ? "Group archived. Its messages are kept and it is read-only." : "Group restored.";
});

export const deleteGroup = wrap(async (fd) => {
  const me = await developer();
  const gid = id(fd.get("id"));
  if (clean(fd.get("confirm"), 20) !== "DELETE") throw new ChatError('Type DELETE to confirm. Consider archiving instead: it keeps the messages.');
  const [g] = await sql`SELECT id, key, name FROM chat_conversations WHERE id = ${gid} AND school_id = ${me.schoolId} AND kind = 'group'`;
  if (!g) throw new ChatError("Group not found.");
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM chat_messages WHERE conversation_id = ${g.id}`;
  await retireKey(g.key);
  await sql`DELETE FROM chat_conversations WHERE id = ${g.id}`;
  await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.group_delete", entity: "chat_conversation", entityId: g.id, meta: { name: g.name, messages: n } });
  return `Group "${g.name}" and its ${n} message${n === 1 ? "" : "s"} were deleted.`;
});

export const syncGroups = wrap(async () => {
  const me = await admin();
  const r = await syncMembership(me.schoolId);
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.sync", entity: "chat", meta: r });
  return `Membership updated: ${r.added} added, ${r.removed} removed.`;
});

export const addMember = wrap(async (fd) => {
  const { me, group } = await groupManager(id(fd.get("id")));
  const q = clean(fd.get("who"), 120).toLowerCase();
  if (!q) throw new ChatError("Enter the person's e-mail address.");
  const [u] = await sql`SELECT id, first_name, last_name, role FROM users WHERE school_id = ${me.schoolId} AND status = 'active' AND lower(email) = ${q}`;
  if (!u) throw new ChatError("No active user has that e-mail address.");
  if (u.role === "student" && !String(group.key ?? "").startsWith("class:")) throw new ChatError("Students can only be in their class groups.");
  await sql`INSERT INTO chat_members (conversation_id, user_id, role, source, removed) VALUES (${group.id}, ${u.id}, 'member', 'manual', false)
            ON CONFLICT (conversation_id, user_id) DO UPDATE SET removed = false, source = 'manual'`;
  await systemNote(group.id, `${me.name} added ${u.first_name} ${u.last_name}.`);
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.member_add", entity: "chat_conversation", entityId: group.id, meta: { user: u.id } });
  return `${u.first_name} ${u.last_name} added.`;
});

export const removeMember = wrap(async (fd) => {
  const { me, group } = await groupManager(id(fd.get("id")));
  const uid = id(fd.get("user"));
  const [u] = await sql`SELECT u.first_name, u.last_name, u.role FROM users u WHERE u.id = ${uid}`;
  if (!u) throw new ChatError("Person not found.");
  if (u.role === "developer" && me.role !== "developer") throw new ChatError("The Developer cannot be removed by others.", 403);
  // Kept as a removed row so automatic rules do not add the person back.
  await sql`UPDATE chat_members SET removed = true, role = 'member' WHERE conversation_id = ${group.id} AND user_id = ${uid}`;
  await systemNote(group.id, `${me.name} removed ${u.first_name} ${u.last_name}.`);
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.member_remove", entity: "chat_conversation", entityId: group.id, meta: { user: uid } });
  return `${u.first_name} ${u.last_name} removed. Automatic rules will not add them back unless you restore them.`;
});

export const restoreMember = wrap(async (fd) => {
  const { me, group } = await groupManager(id(fd.get("id")));
  const uid = id(fd.get("user"));
  await sql`UPDATE chat_members SET removed = false WHERE conversation_id = ${group.id} AND user_id = ${uid}`;
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.member_restore", entity: "chat_conversation", entityId: group.id, meta: { user: uid } });
  return "Member restored.";
});

export const setGroupAdmin = wrap(async (fd) => {
  const { me, group, chatAdmin } = await groupManager(id(fd.get("id")));
  if (!chatAdmin) throw new ChatError("Only the Developer or a chat moderator assigns group administrators.", 403);
  const uid = id(fd.get("user")); const on = fd.get("on") === "1";
  const [m] = await sql`UPDATE chat_members m SET role = ${on ? "admin" : "member"} FROM users u WHERE u.id = m.user_id AND m.conversation_id = ${group.id} AND m.user_id = ${uid} AND NOT m.removed AND u.role <> 'student' RETURNING u.first_name, u.last_name`;
  if (!m) throw new ChatError("That person is not a member of this group (students cannot be group administrators).");
  await systemNote(group.id, on ? `${m.first_name} ${m.last_name} is now a group administrator.` : `${m.first_name} ${m.last_name} is no longer a group administrator.`);
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.group_admin", entity: "chat_conversation", entityId: group.id, meta: { user: uid, on } });
  return "Updated.";
});

export const addModerator = wrap(async (fd) => {
  const me = await developer();
  const email = clean(fd.get("email"), 120).toLowerCase();
  const [u] = await sql`SELECT id, role, first_name, last_name FROM users WHERE school_id = ${me.schoolId} AND status = 'active' AND lower(email) = ${email}`;
  if (!u) throw new ChatError("No active user has that e-mail address.");
  if (u.role === "student" || u.role === "parent") throw new ChatError("Moderators must be members of staff.");
  await sql`INSERT INTO chat_moderators (school_id, user_id, assigned_by) VALUES (${me.schoolId}, ${u.id}, ${me.id}) ON CONFLICT DO NOTHING`;
  await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.moderator_add", entity: "user", entityId: u.id });
  return `${u.first_name} ${u.last_name} can now moderate Messages.`;
});

export const removeModerator = wrap(async (fd) => {
  const me = await developer();
  const uid = id(fd.get("user"));
  await sql`DELETE FROM chat_moderators WHERE school_id = ${me.schoolId} AND user_id = ${uid}`;
  await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.moderator_remove", entity: "user", entityId: uid });
  return "Moderator removed.";
});

export const handleReport = wrap(async (fd) => {
  const me = await admin();
  const rid = id(fd.get("id")); const what = clean(fd.get("what"), 20);
  const [r] = await sql`SELECT * FROM chat_reports WHERE id = ${rid} AND school_id = ${me.schoolId}`;
  if (!r) throw new ChatError("Report not found.");
  if (what === "delete" && r.message_id) await sql`UPDATE chat_messages SET deleted_at = clock_timestamp(), deleted_by = ${me.id}, pinned_at = NULL WHERE id = ${r.message_id} AND deleted_at IS NULL`;
  await sql`UPDATE chat_reports SET status = ${what === "dismiss" ? "dismissed" : "actioned"}, handled_by = ${me.id}, handled_at = now() WHERE id = ${r.id}`;
  await audit({ schoolId: me.schoolId, actorId: me.id, action: `chat.report_${what}`, entity: "chat_report", entityId: r.id });
  return what === "dismiss" ? "Report dismissed." : "Message removed and report closed.";
});

export const restrictUser = wrap(async (fd) => {
  const me = await admin();
  const email = clean(fd.get("email"), 120).toLowerCase();
  const uid = id(fd.get("user"));
  const [u] = uid ? await sql`SELECT id, role, first_name, last_name FROM users WHERE id = ${uid} AND school_id = ${me.schoolId}`
    : await sql`SELECT id, role, first_name, last_name FROM users WHERE lower(email) = ${email} AND school_id = ${me.schoolId}`;
  if (!u) throw new ChatError("Person not found.");
  if (u.role === "developer") throw new ChatError("The Developer cannot be restricted.", 403);
  const hours = Math.max(0, Math.min(24 * 365, Math.round(Number(fd.get("hours")) || 0)));
  const reason = clean(fd.get("reason"), 200) || "Paused by a moderator.";
  await sql`INSERT INTO chat_restrictions (school_id, user_id, until, reason, by_user) VALUES (${me.schoolId}, ${u.id}, ${hours ? sql`now() + make_interval(hours => ${hours})` : null}, ${reason}, ${me.id})
            ON CONFLICT (school_id, user_id) DO UPDATE SET until = EXCLUDED.until, reason = EXCLUDED.reason, by_user = EXCLUDED.by_user, created_at = now()`;
  await sql`INSERT INTO notifications (user_id, title, body, link) VALUES (${u.id}, 'Your messaging has been paused', ${reason}, '/portal/chat')`;
  await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.restrict", entity: "user", entityId: u.id, meta: { hours, reason } });
  return `${u.first_name} ${u.last_name} can read but not send messages${hours ? ` for ${hours} hour${hours === 1 ? "" : "s"}` : " until lifted"}.`;
});

export const liftRestriction = wrap(async (fd) => {
  const me = await admin();
  const uid = id(fd.get("user"));
  await sql`DELETE FROM chat_restrictions WHERE school_id = ${me.schoolId} AND user_id = ${uid}`;
  await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.unrestrict", entity: "user", entityId: uid });
  return "Restriction lifted.";
});

export const saveChatSettings = wrap(async (fd) => {
  const me = await developer();
  const cur = await chatSettings();
  const ss = fd.get("studentStaff");
  const next = normaliseChatSettings({
    dm: { staffStaff: fd.get("staffStaff") === "on", parentStaff: fd.get("parentStaff") === "on", parentParent: fd.get("parentParent") === "on", studentStudent: fd.get("studentStudent") === "on", studentStaff: ss },
    editWindowMin: fd.get("editWindowMin"), deleteWindowMin: fd.get("deleteWindowMin"), retentionDays: fd.get("retentionDays"),
    showLastSeen: fd.get("showLastSeen") === "on", voiceNotes: fd.get("voiceNotes") === "on", attachments: fd.get("attachments") === "on",
    studentsCanPostInClassGroups: fd.get("studentsCanPostInClassGroups") === "on",
    extraBlocked: String(fd.get("extraBlocked") ?? ""), allowedWords: String(fd.get("allowedWords") ?? ""), allowedDomains: String(fd.get("allowedDomains") ?? ""),
  });
  await setSetting("chat", next);
  await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.settings", entity: "settings", entityId: "chat", meta: { before: cur, after: next } });
  return "Messages settings saved.";
});

export const purgeNow = wrap(async () => {
  const me = await developer();
  const n = await purgeExpired(me.schoolId);
  await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.purge", entity: "chat", meta: { purged: n } });
  return `${n} expired deleted message${n === 1 ? "" : "s"} erased.`;
});
