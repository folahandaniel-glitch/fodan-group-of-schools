// Messages module: data access and every permission check. Pages and API routes call only these functions,
// so group isolation, moderation and the Developer's policy are enforced in one place, on the server.
import { createHash } from "node:crypto";
import { sql } from "./db";
import type { Me } from "./auth";
import { getSetting, setSetting, classLabel } from "./settings";
import { audit } from "./security";
import { getPlatform } from "./platform-server";
import { moderate, type ModerationResult } from "./logic/moderation";
import {
  DEFAULT_GROUPS, MAX_TEXT, REACTIONS, canDirect, isStaffRole, normaliseChatSettings, parseMentions, plainText, qualifies, withinWindow,
  type AutoRule, type ChatSettings, type Person,
} from "./logic/chat-policy";

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export class ChatError extends Error { constructor(message: string, public status = 400) { super(message); } }

export async function chatSettings(): Promise<ChatSettings> {
  return normaliseChatSettings(await getSetting("chat"));
}

export async function chatEnabled(): Promise<boolean> {
  return (await getPlatform()).modules.chat !== false;
}

/** The Developer controls chat; so does anyone the Developer assigns as a chat moderator. Nobody else, Super Admins included. */
export async function isChatAdmin(me: Pick<Me, "id" | "role" | "schoolId">): Promise<boolean> {
  if (me.role === "developer") return true;
  const [r] = await sql`SELECT 1 FROM chat_moderators WHERE school_id = ${me.schoolId} AND user_id = ${me.id}`;
  return !!r;
}

export async function restriction(me: Pick<Me, "id" | "schoolId">): Promise<{ until: string | null; reason: string } | null> {
  const [r] = await sql`SELECT until, reason FROM chat_restrictions WHERE school_id = ${me.schoolId} AND user_id = ${me.id} AND (until IS NULL OR until > now())`;
  return r ? { until: r.until ? new Date(r.until).toISOString() : null, reason: r.reason } : null;
}

// ---------------------------------------------------------------------------------------------- people and groups

/** Everything the automatic group rules need about every active user, in four queries. */
async function people(schoolId: string, only?: string[]): Promise<Map<string, Person>> {
  const users = only
    ? await sql`SELECT id, role FROM users WHERE school_id = ${schoolId} AND status = 'active' AND id = ANY(${only})`
    : await sql`SELECT id, role FROM users WHERE school_id = ${schoolId} AND status = 'active'`;
  const ids = users.map((u) => u.id as string);
  const map = new Map<string, Person>(users.map((u) => [u.id as string, { id: u.id, role: u.role, roles: [u.role], classIds: [] }]));
  if (!ids.length) return map;
  for (const r of await sql`SELECT user_id, role FROM user_roles WHERE user_id = ANY(${ids})`) map.get(r.user_id)?.roles.push(r.role);
  for (const c of await sql`SELECT id, class_teacher_id FROM classes WHERE school_id = ${schoolId} AND NOT archived AND class_teacher_id = ANY(${ids})`) {
    const p = map.get(c.class_teacher_id); if (p) { p.roles.push("class_teacher"); p.classIds.push(c.id); }
  }
  for (const c of await sql`SELECT cs.class_id, cs.teacher_id FROM class_subjects cs JOIN classes k ON k.id = cs.class_id AND NOT k.archived WHERE cs.teacher_id = ANY(${ids})`) {
    const p = map.get(c.teacher_id); if (p) { p.roles.push("teacher"); if (!p.classIds.includes(c.class_id)) p.classIds.push(c.class_id); }
  }
  for (const s of await sql`SELECT user_id, class_id FROM students WHERE user_id = ANY(${ids}) AND class_id IS NOT NULL`) map.get(s.user_id)?.classIds.push(s.class_id);
  return map;
}

const g = globalThis as unknown as { __chatSeeded?: Record<string, number> };

/** Creates the default groups and one group per class the first time (and picks up new classes every 10 minutes). Deleted groups are never recreated. */
export async function ensureDefaults(schoolId: string): Promise<void> {
  g.__chatSeeded ??= {};
  if ((g.__chatSeeded[schoolId] ?? 0) > Date.now() - 600_000) return;
  g.__chatSeeded[schoolId] = Date.now();
  const retired = new Set(((await getSetting<string[]>("chat_retired_keys")) ?? []) as string[]);
  for (const d of DEFAULT_GROUPS) {
    if (retired.has(d.key)) continue;
    await sql`INSERT INTO chat_conversations (school_id, kind, key, name, description, rule, admins_only_post)
              VALUES (${schoolId}, 'group', ${d.key}, ${d.name}, ${d.description}, ${sql.json(d.rule as never)}, ${!!d.adminsOnlyPost})
              ON CONFLICT (school_id, key) WHERE key IS NOT NULL DO NOTHING`;
  }
  const classes = await sql`SELECT c.id, c.name, c.arm, d.name AS department FROM classes c LEFT JOIN departments d ON d.id = c.department_id WHERE c.school_id = ${schoolId} AND NOT c.archived`;
  for (const c of classes) {
    const key = `class:${c.id}`;
    if (retired.has(key)) continue;
    await sql`INSERT INTO chat_conversations (school_id, kind, key, name, description, rule)
              VALUES (${schoolId}, 'group', ${key}, ${`Class: ${classLabel(c as never)}`}, ${"Students of this class with their class teacher and subject teachers."}, ${sql.json({ kind: "class", classId: c.id } as never)})
              ON CONFLICT (school_id, key) WHERE key IS NOT NULL DO NOTHING`;
  }
  // Class groups of archived classes are archived with them (messages kept).
  await sql`UPDATE chat_conversations SET archived = true WHERE school_id = ${schoolId} AND key LIKE 'class:%' AND NOT archived
            AND NOT EXISTS (SELECT 1 FROM classes c WHERE 'class:' || c.id::text = chat_conversations.key AND NOT c.archived)`;
  await purgeExpired(schoolId);
}

/** Retention: content of messages deleted longer ago than the retention period is erased, then unused files are removed. */
export async function purgeExpired(schoolId: string): Promise<number> {
  const s = await chatSettings();
  const r = await sql`UPDATE chat_messages m SET body = '', file_id = NULL FROM chat_conversations c
                      WHERE c.id = m.conversation_id AND c.school_id = ${schoolId} AND m.deleted_at IS NOT NULL
                        AND m.deleted_at < now() - make_interval(days => ${s.retentionDays}) AND (m.body <> '' OR m.file_id IS NOT NULL)`;
  await sql`DELETE FROM chat_files f WHERE f.school_id = ${schoolId} AND f.created_at < now() - interval '1 day'
            AND NOT EXISTS (SELECT 1 FROM chat_messages m WHERE m.file_id = f.id) AND NOT EXISTS (SELECT 1 FROM chat_conversations c WHERE c.icon_file = f.id)`;
  return r.count;
}

/** Applies automatic membership for some users (default: everyone) across every rule-based group. Manual removals are respected. */
export async function syncMembership(schoolId: string, userIds?: string[], conversationId?: string): Promise<{ added: number; removed: number }> {
  const groups = conversationId
    ? await sql`SELECT id, rule FROM chat_conversations WHERE id = ${conversationId} AND school_id = ${schoolId} AND kind = 'group'`
    : await sql`SELECT id, rule FROM chat_conversations WHERE school_id = ${schoolId} AND kind = 'group' AND NOT archived AND rule->>'kind' <> 'manual'`;
  if (!groups.length) return { added: 0, removed: 0 };
  const ppl = await people(schoolId, userIds);
  const gids = groups.map((x) => x.id as string);
  const uids = [...ppl.keys()];
  const existing = uids.length ? await sql`SELECT conversation_id, user_id, source, removed FROM chat_members WHERE conversation_id = ANY(${gids}) AND user_id = ANY(${uids})` : [];
  const have = new Map(existing.map((e) => [`${e.conversation_id}:${e.user_id}`, e]));
  const add: { conversation_id: string; user_id: string; source: string }[] = [];
  const drop: [string, string][] = [];
  for (const grp of groups) {
    const rule = grp.rule as AutoRule;
    if (rule.kind === "manual") continue;
    for (const p of ppl.values()) {
      const e = have.get(`${grp.id}:${p.id}`);
      const q = qualifies(p, rule);
      if (q && !e) add.push({ conversation_id: grp.id, user_id: p.id, source: "auto" });
      if (!q && e && e.source === "auto" && !e.removed) drop.push([grp.id, p.id]);
    }
  }
  for (let i = 0; i < add.length; i += 500) await sql`INSERT INTO chat_members ${sql(add.slice(i, i + 500), "conversation_id", "user_id", "source")} ON CONFLICT DO NOTHING`;
  for (const [c, u] of drop) await sql`DELETE FROM chat_members WHERE conversation_id = ${c} AND user_id = ${u} AND source = 'auto'`;
  // People who left the school (no longer active) leave every group automatically.
  if (!userIds) await sql`DELETE FROM chat_members m USING users u WHERE u.id = m.user_id AND u.status <> 'active' AND m.conversation_id = ANY(${gids})`;
  return { added: add.length, removed: drop.length };
}

/** Called on every inbox load: default groups exist and this user's automatic memberships are current. */
export async function prepareFor(me: Me): Promise<void> {
  await ensureDefaults(me.schoolId);
  await syncMembership(me.schoolId, [me.id]);
  await sql`INSERT INTO chat_presence (user_id, last_seen) VALUES (${me.id}, now()) ON CONFLICT (user_id) DO UPDATE SET last_seen = now()`;
}

// ---------------------------------------------------------------------------------------------- access

export type Access = { conv: Record<string, any>; member: Record<string, any> | null; oversight: boolean; admin: boolean; groupAdmin: boolean };

/** Membership is the only way in. The Developer may open any conversation in read-only oversight mode (audited). */
export async function access(me: Me, conversationId: string): Promise<Access> {
  if (!UUID.test(conversationId)) throw new ChatError("Not found", 404);
  const [conv] = await sql`SELECT * FROM chat_conversations WHERE id = ${conversationId} AND school_id = ${me.schoolId}`;
  if (!conv) throw new ChatError("Not found", 404);
  const [member] = await sql`SELECT * FROM chat_members WHERE conversation_id = ${conversationId} AND user_id = ${me.id} AND NOT removed`;
  const admin = await isChatAdmin(me);
  if (!member && me.role !== "developer") throw new ChatError("Not found", 404);
  if (conv.archived && !admin) throw new ChatError("This group has been archived.", 404);
  return { conv, member: member ?? null, oversight: !member, admin, groupAdmin: admin || member?.role === "admin" };
}

async function teachersOf(studentUserId: string): Promise<string[]> {
  const rows = await sql`SELECT c.class_teacher_id AS t FROM students s JOIN classes c ON c.id = s.class_id WHERE s.user_id = ${studentUserId} AND c.class_teacher_id IS NOT NULL
                         UNION SELECT cs.teacher_id FROM students s JOIN class_subjects cs ON cs.class_id = s.class_id WHERE s.user_id = ${studentUserId} AND cs.teacher_id IS NOT NULL`;
  return rows.map((r) => r.t as string);
}

/** Is a private chat between these two people allowed by the Developer's policy right now? */
export async function directAllowed(me: Me, other: { id: string; role: string }, s?: ChatSettings): Promise<boolean> {
  const set = s ?? (await chatSettings());
  const mods = new Set((await sql`SELECT user_id FROM chat_moderators WHERE school_id = ${me.schoolId}`).map((r) => r.user_id as string));
  return canDirect({ id: me.id, role: me.role }, other, set.dm, {
    aIsModerator: mods.has(me.id), bIsModerator: mods.has(other.id),
    teachesA: me.role === "student" ? await teachersOf(me.id) : [], teachesB: other.role === "student" ? await teachersOf(other.id) : [],
  });
}

/** Why this user may not post here, or null if they may. */
export async function postBlock(me: Me, a: Access, s: ChatSettings): Promise<string | null> {
  if (a.oversight) return "You are viewing this conversation as the Developer. Join it to post.";
  if (a.conv.archived) return "This group has been archived. It is read-only.";
  const r = await restriction(me);
  if (r) return `Your messaging is paused${r.until ? ` until ${new Date(r.until).toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}` : ""}. ${r.reason}`.trim();
  if (a.conv.kind === "group" && a.conv.admins_only_post && !a.groupAdmin) return "Only group administrators can post in this group.";
  if (a.conv.kind === "group" && me.role === "student" && String(a.conv.key ?? "").startsWith("class:") && !s.studentsCanPostInClassGroups) return "Students can read this class group but cannot post at the moment.";
  if (a.conv.kind === "direct") {
    const [o] = await sql`SELECT u.id, u.role, u.status FROM chat_members m JOIN users u ON u.id = m.user_id WHERE m.conversation_id = ${a.conv.id} AND m.user_id <> ${me.id}`;
    if (!o || o.status !== "active") return "This person is no longer active.";
    if (!(await directAllowed(me, { id: o.id, role: o.role }, s))) return "Private messages between you and this person are not allowed by the school's policy.";
  }
  return null;
}

// ---------------------------------------------------------------------------------------------- moderation

/** Checks text against the rules; a refusal is logged, and repeated refusals pause the sender's messaging for 24 hours. */
export async function check(me: Me, text: string, where: string, conversationId: string | null): Promise<ModerationResult> {
  const s = await chatSettings();
  const r = moderate(plainText(text), { extraBlocked: s.extraBlocked, allowed: s.allowedWords, allowedDomains: [...s.allowedDomains, ...siteDomains()] });
  if (r.ok) return r;
  await sql`INSERT INTO chat_flags (school_id, user_id, conversation_id, where_text, category, matched, excerpt)
            VALUES (${me.schoolId}, ${me.id}, ${conversationId}, ${where}, ${r.category}, ${r.match.slice(0, 80)}, ${plainText(text).slice(0, 300)})`;
  const [{ n }] = await sql`SELECT count(*)::int AS n FROM chat_flags WHERE user_id = ${me.id} AND created_at > now() - interval '24 hours'`;
  if (n >= 5 && me.role !== "developer") {
    const [already] = await sql`SELECT 1 FROM chat_restrictions WHERE school_id = ${me.schoolId} AND user_id = ${me.id} AND (until IS NULL OR until > now())`;
    if (!already) {
      await sql`INSERT INTO chat_restrictions (school_id, user_id, until, reason) VALUES (${me.schoolId}, ${me.id}, now() + interval '24 hours', 'Paused automatically after repeated messages that broke the platform rules.')
                ON CONFLICT (school_id, user_id) DO UPDATE SET until = EXCLUDED.until, reason = EXCLUDED.reason, by_user = NULL, created_at = now()`;
      await notifyAdmins(me.schoolId, `Messaging paused for ${me.name}`, "Five messages were refused in 24 hours. Review in Messages → Moderation.", "/portal/chat/admin?tab=flags");
      await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.auto_restrict", entity: "user", entityId: me.id });
    }
  }
  return r;
}

function siteDomains(): string[] {
  const out: string[] = [];
  for (const v of [process.env.APP_BASE_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]) {
    if (!v) continue;
    try { out.push(new URL(v.startsWith("http") ? v : `https://${v}`).hostname); } catch { /* ignore */ }
  }
  return out;
}

async function notifyAdmins(schoolId: string, title: string, body: string, link: string) {
  await sql`INSERT INTO notifications (user_id, title, body, link)
            SELECT u.id, ${title}, ${body}, ${link} FROM users u WHERE u.school_id = ${schoolId} AND u.status = 'active'
              AND (u.role = 'developer' OR u.id IN (SELECT user_id FROM chat_moderators WHERE school_id = ${schoolId}))`;
}

// ---------------------------------------------------------------------------------------------- reading

const nameOf = (r: { first_name?: string; last_name?: string; email?: string }) => `${r.first_name ?? ""} ${r.last_name ?? ""}`.trim() || "User";
const ONLINE_SEC = 40;

export async function inbox(me: Me) {
  const s = await chatSettings();
  const admin = await isChatAdmin(me);
  const rows = await sql`
    SELECT c.id, c.kind, c.key, c.name, c.description, c.icon_file, c.archived, c.admins_only_post, c.last_message_at, m.muted, m.role AS my_role,
      (SELECT count(*)::int FROM chat_members x WHERE x.conversation_id = c.id AND NOT x.removed) AS members,
      (SELECT count(*)::int FROM chat_messages z WHERE z.conversation_id = c.id AND z.created_at > m.last_read_at AND z.sender_id IS DISTINCT FROM ${me.id} AND z.deleted_at IS NULL AND z.kind <> 'system') AS unread,
      (SELECT count(*)::int FROM chat_messages z WHERE z.conversation_id = c.id AND z.created_at > m.last_read_at AND ${me.id} = ANY(z.mentions) AND z.deleted_at IS NULL) AS mentions,
      lm.body AS last_body, lm.kind AS last_kind, lm.deleted_at AS last_deleted, lm.created_at AS last_at, lu.first_name AS last_first,
      ou.id AS other_id, ou.first_name AS other_first, ou.last_name AS other_last, ou.role AS other_role, op.last_seen AS other_seen
    FROM chat_members m JOIN chat_conversations c ON c.id = m.conversation_id
    LEFT JOIN LATERAL (SELECT body, kind, deleted_at, created_at, sender_id FROM chat_messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) lm ON true
    LEFT JOIN users lu ON lu.id = lm.sender_id
    LEFT JOIN LATERAL (SELECT user_id FROM chat_members WHERE conversation_id = c.id AND user_id <> ${me.id} AND c.kind = 'direct' LIMIT 1) om ON true
    LEFT JOIN users ou ON ou.id = om.user_id
    LEFT JOIN chat_presence op ON op.user_id = ou.id
    WHERE m.user_id = ${me.id} AND NOT m.removed AND c.school_id = ${me.schoolId} AND (NOT c.archived OR ${admin})
      AND (c.kind = 'group' OR lm.created_at IS NOT NULL OR c.created_by = ${me.id})
    ORDER BY COALESCE(lm.created_at, c.created_at) DESC`;
  // Mark everything up to now as delivered to this user (drives the double tick for senders).
  await sql`UPDATE chat_members SET last_delivered_at = now() WHERE user_id = ${me.id} AND NOT removed`;
  const rs = await restriction(me);
  return {
    me: { id: me.id, name: me.name, role: me.role, admin },
    settings: { voiceNotes: s.voiceNotes, attachments: s.attachments, editWindowMin: s.editWindowMin, deleteWindowMin: s.deleteWindowMin, reactions: REACTIONS },
    restriction: rs,
    conversations: rows.map((r) => ({
      id: r.id, kind: r.kind, archived: r.archived, adminsOnly: r.admins_only_post, muted: r.muted, myRole: r.my_role, members: r.members,
      name: r.kind === "direct" ? `${r.other_first ?? ""} ${r.other_last ?? ""}`.trim() || "Private chat" : r.name,
      description: r.description, icon: r.icon_file, isClass: String(r.key ?? "").startsWith("class:"), isPta: r.key === "pta",
      otherId: r.other_id ?? null, otherRole: r.other_role ?? null,
      online: s.showLastSeen && r.other_seen ? Date.now() - new Date(r.other_seen).getTime() < ONLINE_SEC * 1000 : false,
      lastSeen: s.showLastSeen && r.other_seen ? new Date(r.other_seen).toISOString() : null,
      unread: r.unread, mentions: r.mentions,
      preview: r.last_at ? { at: new Date(r.last_at).toISOString(), who: r.last_first ?? "", text: r.last_deleted ? "Message deleted" : r.last_kind === "voice" ? "🎤 Voice note" : r.last_kind === "file" ? `📎 ${plainText(r.last_body || "Attachment")}` : plainText(r.last_body).slice(0, 90) } : null,
    })),
  };
}

export async function unreadTotal(me: Pick<Me, "id">): Promise<number> {
  const [r] = await sql`SELECT count(*)::int AS n FROM chat_members m JOIN chat_messages z ON z.conversation_id = m.conversation_id
                        JOIN chat_conversations c ON c.id = m.conversation_id AND NOT c.archived
                        WHERE m.user_id = ${me.id} AND NOT m.removed AND NOT m.muted AND z.created_at > m.last_read_at AND z.sender_id IS DISTINCT FROM ${me.id} AND z.deleted_at IS NULL AND z.kind <> 'system'`;
  return r?.n ?? 0;
}

type Opts = { after?: string | null; before?: string | null; limit?: number };

/** Messages, typing, receipts. Opening a conversation as a member marks it read. */
export async function messages(me: Me, a: Access, o: Opts = {}) {
  const s = await chatSettings();
  const limit = Math.min(Math.max(o.limit ?? 50, 1), 100);
  const after = o.after && !Number.isNaN(Date.parse(o.after)) ? new Date(o.after) : null;
  const before = o.before && !Number.isNaN(Date.parse(o.before)) ? new Date(o.before) : null;
  const rows = await sql`
    SELECT * FROM (
      SELECT m.*, u.first_name, u.last_name, u.role AS sender_role,
        f.name AS file_name, f.mime AS file_mime, f.kind AS file_kind, f.size AS file_size, f.original_size AS file_original, f.duration_sec,
        r.body AS reply_body, r.kind AS reply_kind, r.deleted_at AS reply_deleted, ru.first_name AS reply_first, ru.last_name AS reply_last
      FROM chat_messages m
      LEFT JOIN users u ON u.id = m.sender_id
      LEFT JOIN chat_files f ON f.id = m.file_id
      LEFT JOIN chat_messages r ON r.id = m.reply_to
      LEFT JOIN users ru ON ru.id = r.sender_id
      WHERE m.conversation_id = ${a.conv.id}
        ${after ? sql`AND (m.created_at > ${after} OR m.edited_at > ${after} OR m.deleted_at > ${after} OR m.pinned_at > ${after})` : sql``}
        ${before ? sql`AND m.created_at < ${before}` : sql``}
      ORDER BY m.created_at DESC LIMIT ${limit}
    ) t ORDER BY created_at ASC`;
  const ids = rows.map((r) => r.id as string);
  const reacts = ids.length ? await sql`SELECT r.message_id, r.emoji, r.user_id, u.first_name FROM chat_reactions r JOIN users u ON u.id = r.user_id WHERE r.message_id = ANY(${ids})` : [];
  // Reactions changed since `after` on older messages are returned as a separate list so the client can refresh them.
  const reactChanged = after ? await sql`SELECT DISTINCT message_id FROM chat_reactions r JOIN chat_messages m ON m.id = r.message_id WHERE m.conversation_id = ${a.conv.id} AND r.created_at > ${after}` : [];
  const others = await sql`SELECT m.user_id, m.last_read_at, m.last_delivered_at FROM chat_members m WHERE m.conversation_id = ${a.conv.id} AND NOT m.removed AND m.user_id <> ${me.id}`;
  const canSeeDeleted = a.admin;
  const out = rows.map((r) => {
    const mine = r.sender_id === me.id;
    const created = new Date(r.created_at);
    const del = !!r.deleted_at;
    const rs = reacts.filter((x) => x.message_id === r.id);
    const tally: Record<string, { n: number; who: string[]; mine: boolean }> = {};
    for (const x of rs) { const t = (tally[x.emoji] ??= { n: 0, who: [], mine: false }); t.n++; t.who.push(x.first_name); if (x.user_id === me.id) t.mine = true; }
    const readBy = mine ? others.filter((x) => new Date(x.last_read_at) >= created).length : 0;
    const deliveredTo = mine ? others.filter((x) => new Date(x.last_delivered_at) >= created || new Date(x.last_read_at) >= created).length : 0;
    return {
      id: r.id, kind: r.kind, at: created.toISOString(), mine, senderId: r.sender_id, sender: r.sender_id ? nameOf(r) : "System", senderRole: r.sender_role,
      body: del && !canSeeDeleted ? "" : r.body, deleted: del, deletedVisibleToModerator: del && canSeeDeleted,
      edited: !!r.edited_at, forwarded: r.forwarded, pinned: !!r.pinned_at,
      file: r.file_id && (!del || canSeeDeleted) ? { id: r.file_id, name: r.file_name, mime: r.file_mime, kind: r.file_kind, size: r.file_size, original: r.file_original, duration: r.duration_sec } : null,
      reply: r.reply_to ? { id: r.reply_to, who: `${r.reply_first ?? ""} ${r.reply_last ?? ""}`.trim(), text: r.reply_deleted ? "Message deleted" : r.reply_kind === "voice" ? "🎤 Voice note" : plainText(r.reply_body ?? "").slice(0, 120) } : null,
      reactions: Object.entries(tally).map(([emoji, t]) => ({ emoji, ...t })),
      status: mine ? (others.length === 0 ? "sent" : readBy === others.length ? "read" : deliveredTo === others.length ? "delivered" : "sent") : null,
      readBy: mine && a.conv.kind === "group" ? readBy : undefined,
      canEdit: mine && !del && r.kind === "text" && withinWindow(created, s.editWindowMin),
      canDelete: !del && ((mine && withinWindow(created, s.deleteWindowMin)) || a.groupAdmin),
    };
  });
  const typing = await sql`SELECT u.first_name FROM chat_presence p JOIN users u ON u.id = p.user_id JOIN chat_members m ON m.user_id = p.user_id AND m.conversation_id = ${a.conv.id} AND NOT m.removed
                           WHERE p.typing_in = ${a.conv.id} AND p.typing_until > now() AND p.user_id <> ${me.id}`;
  if (a.member) {
    await sql`UPDATE chat_members SET last_read_at = now(), last_delivered_at = now() WHERE conversation_id = ${a.conv.id} AND user_id = ${me.id}`;
    await sql`INSERT INTO chat_presence (user_id, last_seen) VALUES (${me.id}, now()) ON CONFLICT (user_id) DO UPDATE SET last_seen = now()`;
  }
  return { messages: out, typing: typing.map((t) => t.first_name as string), reactionsChanged: reactChanged.map((x) => x.message_id as string), now: new Date().toISOString() };
}

/** Header details: members (for @mentions and group info), pinned messages, what this user may do here. */
export async function details(me: Me, a: Access) {
  const s = await chatSettings();
  const members = await sql`SELECT u.id, u.first_name, u.last_name, u.role, m.role AS group_role, m.source, p.last_seen
                            FROM chat_members m JOIN users u ON u.id = m.user_id LEFT JOIN chat_presence p ON p.user_id = u.id
                            WHERE m.conversation_id = ${a.conv.id} AND NOT m.removed AND u.status = 'active' ORDER BY m.role, u.first_name LIMIT 2000`;
  const pinned = await sql`SELECT m.id, m.body, m.kind, u.first_name FROM chat_messages m LEFT JOIN users u ON u.id = m.sender_id
                           WHERE m.conversation_id = ${a.conv.id} AND m.pinned_at IS NOT NULL AND m.deleted_at IS NULL ORDER BY m.pinned_at DESC LIMIT 10`;
  const block = await postBlock(me, a, s);
  let name = a.conv.name as string;
  if (a.conv.kind === "direct") { const o = members.find((x) => x.id !== me.id); name = o ? nameOf(o) : "Private chat"; }
  if (a.oversight) await audit({ schoolId: me.schoolId, actorId: me.id, category: "security", action: "chat.oversight_view", entity: "chat_conversation", entityId: a.conv.id });
  return {
    id: a.conv.id, kind: a.conv.kind, name, description: a.conv.description, icon: a.conv.icon_file, archived: a.conv.archived, adminsOnly: a.conv.admins_only_post,
    isPta: a.conv.key === "pta", isClass: String(a.conv.key ?? "").startsWith("class:"), rule: a.conv.rule,
    oversight: a.oversight, groupAdmin: a.groupAdmin, chatAdmin: a.admin, postBlock: block, muted: !!a.member?.muted,
    members: members.map((m) => ({
      id: m.id, name: nameOf(m), role: m.role, groupRole: m.group_role, auto: m.source === "auto",
      online: s.showLastSeen && m.last_seen ? Date.now() - new Date(m.last_seen).getTime() < ONLINE_SEC * 1000 : false,
      lastSeen: s.showLastSeen && m.last_seen ? new Date(m.last_seen).toISOString() : null,
    })),
    pinned: pinned.map((p) => ({ id: p.id, who: p.first_name ?? "", text: p.kind === "voice" ? "🎤 Voice note" : plainText(p.body).slice(0, 140) })),
  };
}

// ---------------------------------------------------------------------------------------------- writing

async function memberIds(convId: string): Promise<Set<string>> {
  return new Set((await sql`SELECT user_id FROM chat_members WHERE conversation_id = ${convId} AND NOT removed`).map((r) => String(r.user_id).toLowerCase()));
}

async function guardPost(me: Me, a: Access, s: ChatSettings) {
  const why = await postBlock(me, a, s);
  if (why) throw new ChatError(why, 403);
}

async function rateOk(me: Me) {
  const [r] = await sql`SELECT count(*)::int AS n FROM chat_messages WHERE sender_id = ${me.id} AND created_at > now() - interval '1 minute'`;
  if (r.n >= 30) throw new ChatError("You are sending messages too quickly. Please wait a moment.", 429);
}

async function replyTarget(a: Access, id: unknown): Promise<string | null> {
  if (typeof id !== "string" || !UUID.test(id)) return null;
  const [r] = await sql`SELECT id FROM chat_messages WHERE id = ${id} AND conversation_id = ${a.conv.id}`;
  return r ? r.id : null;
}

async function afterSend(me: Me, a: Access, msgId: string, text: string, mentions: string[]) {
  await sql`UPDATE chat_conversations SET last_message_at = now() WHERE id = ${a.conv.id}`;
  await sql`UPDATE chat_members SET last_read_at = now(), last_delivered_at = now() WHERE conversation_id = ${a.conv.id} AND user_id = ${me.id}`;
  await sql`UPDATE chat_presence SET typing_in = NULL, typing_until = NULL WHERE user_id = ${me.id}`;
  const targets = mentions.filter((m) => m !== me.id.toLowerCase());
  if (targets.length) {
    const where = a.conv.kind === "group" ? ` in ${a.conv.name}` : "";
    await sql`INSERT INTO notifications (user_id, title, body, link) SELECT id, ${`${me.name} mentioned you${where}`}, ${plainText(text).slice(0, 200)}, ${`/portal/chat?c=${a.conv.id}&m=${msgId}`} FROM users WHERE id = ANY(${targets})`;
  }
}

export async function sendText(me: Me, a: Access, input: { text: unknown; replyTo?: unknown }) {
  const s = await chatSettings();
  await guardPost(me, a, s);
  await rateOk(me);
  const text = String(input.text ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/\r\n/g, "\n").trim();
  if (!text) throw new ChatError("Type a message first.");
  if (text.length > MAX_TEXT) throw new ChatError(`Messages are limited to ${MAX_TEXT} characters.`);
  const mod = await check(me, text, "chat", a.conv.id);
  if (!mod.ok) throw new ChatError(mod.reason, 422);
  const mentions = parseMentions(text, await memberIds(a.conv.id));
  const reply = await replyTarget(a, input.replyTo);
  const [m] = await sql`INSERT INTO chat_messages (conversation_id, sender_id, body, kind, reply_to, mentions) VALUES (${a.conv.id}, ${me.id}, ${text}, 'text', ${reply}, ${mentions}) RETURNING id`;
  await afterSend(me, a, m.id, text, mentions);
  return { id: m.id as string };
}

/** Attachment already through the pipeline (see attachments.ts). The caption is moderated like any message. */
export async function sendFile(me: Me, a: Access, f: { data: Buffer; name: string; mime: string; kind: string; size: number; originalSize: number; method: string; voice: boolean; duration: number | null }, caption: string, replyTo: unknown) {
  const s = await chatSettings();
  await guardPost(me, a, s);
  await rateOk(me);
  if (f.voice ? !s.voiceNotes : !s.attachments) throw new ChatError(f.voice ? "Voice notes are switched off." : "Attachments are switched off.", 403);
  const cap = caption.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, 1000);
  if (cap) { const mod = await check(me, cap, "chat", a.conv.id); if (!mod.ok) throw new ChatError(mod.reason, 422); }
  if (!f.voice) { const mod = await check(me, f.name.replace(/\.[a-z0-9]{1,5}$/i, "").replace(/[_-]+/g, " "), "file name", a.conv.id); if (!mod.ok) throw new ChatError(`File name: ${mod.reason}`, 422); }
  const sha = createHash("sha256").update(f.data).digest("hex");
  const [file] = await sql`INSERT INTO chat_files (school_id, name, mime, kind, size, original_size, method, sha256, data, duration_sec, uploaded_by)
                           VALUES (${me.schoolId}, ${f.name}, ${f.mime}, ${f.kind}, ${f.size}, ${f.originalSize}, ${f.method}, ${sha}, ${f.data}, ${f.duration}, ${me.id}) RETURNING id`;
  const mentions = parseMentions(cap, await memberIds(a.conv.id));
  const reply = await replyTarget(a, replyTo);
  const [m] = await sql`INSERT INTO chat_messages (conversation_id, sender_id, body, kind, file_id, reply_to, mentions)
                        VALUES (${a.conv.id}, ${me.id}, ${cap}, ${f.voice ? "voice" : "file"}, ${file.id}, ${reply}, ${mentions}) RETURNING id`;
  await afterSend(me, a, m.id, cap || f.name, mentions);
  return { id: m.id as string };
}

async function ownMessage(a: Access, id: unknown) {
  if (typeof id !== "string" || !UUID.test(id)) throw new ChatError("Not found", 404);
  const [m] = await sql`SELECT * FROM chat_messages WHERE id = ${id} AND conversation_id = ${a.conv.id}`;
  if (!m) throw new ChatError("Not found", 404);
  return m;
}

export async function editMessage(me: Me, a: Access, id: unknown, text: unknown) {
  const s = await chatSettings();
  const m = await ownMessage(a, id);
  if (m.sender_id !== me.id || m.deleted_at || m.kind !== "text") throw new ChatError("You can only edit your own text messages.", 403);
  if (!withinWindow(m.created_at, s.editWindowMin)) throw new ChatError(`Messages can only be edited within ${s.editWindowMin} minutes of sending.`, 403);
  await guardPost(me, a, s);
  const body = String(text ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
  if (!body || body.length > MAX_TEXT) throw new ChatError("Enter the corrected message.");
  const mod = await check(me, body, "chat (edit)", a.conv.id);
  if (!mod.ok) throw new ChatError(mod.reason, 422);
  await sql`UPDATE chat_messages SET body = ${body}, edited_at = clock_timestamp(), mentions = ${parseMentions(body, await memberIds(a.conv.id))} WHERE id = ${m.id}`;
  // The earlier wording is kept in the audit log so moderators can see what was changed.
  await audit({ schoolId: me.schoolId, actorId: me.id, action: "chat.edit", entity: "chat_message", entityId: m.id, meta: { before: String(m.body).slice(0, 1000) } });
}

export async function deleteMessage(me: Me, a: Access, id: unknown) {
  const s = await chatSettings();
  const m = await ownMessage(a, id);
  if (m.deleted_at) return;
  const own = m.sender_id === me.id && withinWindow(m.created_at, s.deleteWindowMin) && !a.oversight;
  if (!own && !a.groupAdmin) throw new ChatError(m.sender_id === me.id ? `Messages can only be deleted within ${s.deleteWindowMin} minutes of sending.` : "You cannot delete this message.", 403);
  // Soft delete: hidden from members at once; content kept for moderators until the retention period ends.
  await sql`UPDATE chat_messages SET deleted_at = clock_timestamp(), deleted_by = ${me.id}, pinned_at = NULL WHERE id = ${m.id}`;
  await audit({ schoolId: me.schoolId, actorId: me.id, action: own ? "chat.delete_own" : "chat.delete_moderated", entity: "chat_message", entityId: m.id });
}

export async function react(me: Me, a: Access, id: unknown, emoji: unknown) {
  if (a.oversight) throw new ChatError("Join the conversation to react.", 403);
  if ((await restriction(me))) throw new ChatError("Your messaging is paused.", 403);
  const m = await ownMessage(a, id);
  if (m.deleted_at) throw new ChatError("This message was deleted.");
  const e = String(emoji ?? "");
  const [cur] = await sql`SELECT emoji FROM chat_reactions WHERE message_id = ${m.id} AND user_id = ${me.id}`;
  if (!e || cur?.emoji === e) { await sql`DELETE FROM chat_reactions WHERE message_id = ${m.id} AND user_id = ${me.id}`; return; }
  if (!REACTIONS.includes(e)) throw new ChatError("Choose one of the available reactions.");
  await sql`INSERT INTO chat_reactions (message_id, user_id, emoji) VALUES (${m.id}, ${me.id}, ${e}) ON CONFLICT (message_id, user_id) DO UPDATE SET emoji = EXCLUDED.emoji, created_at = now()`;
}

export async function pin(me: Me, a: Access, id: unknown, on: boolean) {
  const m = await ownMessage(a, id);
  if (!(a.groupAdmin || (a.conv.kind === "direct" && a.member))) throw new ChatError("Only group administrators can pin messages.", 403);
  if (m.deleted_at) throw new ChatError("This message was deleted.");
  await sql`UPDATE chat_messages SET pinned_at = ${on ? sql`clock_timestamp()` : null}, pinned_by = ${on ? me.id : null} WHERE id = ${m.id}`;
}

export async function typing(me: Me, a: Access) {
  if (!a.member) return;
  await sql`INSERT INTO chat_presence (user_id, last_seen, typing_in, typing_until) VALUES (${me.id}, now(), ${a.conv.id}, now() + interval '6 seconds')
            ON CONFLICT (user_id) DO UPDATE SET last_seen = now(), typing_in = EXCLUDED.typing_in, typing_until = EXCLUDED.typing_until`;
}

export async function forward(me: Me, from: Access, id: unknown, toIds: unknown) {
  const m = await ownMessage(from, id);
  if (m.deleted_at || m.kind === "system") throw new ChatError("This message cannot be forwarded.");
  const list = (Array.isArray(toIds) ? toIds : []).filter((x): x is string => typeof x === "string" && UUID.test(x)).slice(0, 5);
  if (!list.length) throw new ChatError("Choose where to forward it.");
  const s = await chatSettings();
  const done: string[] = [];
  for (const to of list) {
    const a = await access(me, to);
    await guardPost(me, a, s);
    await rateOk(me);
    const [n] = await sql`INSERT INTO chat_messages (conversation_id, sender_id, body, kind, file_id, forwarded) VALUES (${a.conv.id}, ${me.id}, ${m.body}, ${m.kind}, ${m.file_id}, true) RETURNING id`;
    await afterSend(me, a, n.id, m.body, []);
    done.push(a.conv.id);
  }
  return { forwarded: done.length };
}

export async function report(me: Me, a: Access, id: unknown, reason: unknown) {
  const m = await ownMessage(a, id);
  const why = String(reason ?? "").trim().slice(0, 300) || "No reason given";
  const [dup] = await sql`SELECT 1 FROM chat_reports WHERE message_id = ${m.id} AND reporter_id = ${me.id}`;
  if (dup) return;
  await sql`INSERT INTO chat_reports (school_id, message_id, conversation_id, reporter_id, reason, snapshot) VALUES (${me.schoolId}, ${m.id}, ${a.conv.id}, ${me.id}, ${why}, ${plainText(m.body).slice(0, 2000)})`;
  await notifyAdmins(me.schoolId, "A message was reported", why, "/portal/chat/admin?tab=reports");
}

export async function setMuted(me: Me, a: Access, muted: boolean) {
  if (!a.member) return;
  await sql`UPDATE chat_members SET muted = ${muted} WHERE conversation_id = ${a.conv.id} AND user_id = ${me.id}`;
}

/** Opens (or finds) the private chat with another person, if the Developer's policy allows it. */
export async function openDirect(me: Me, otherId: unknown): Promise<string> {
  if (typeof otherId !== "string" || !UUID.test(otherId) || otherId === me.id) throw new ChatError("Choose a person.");
  const [o] = await sql`SELECT id, role FROM users WHERE id = ${otherId} AND school_id = ${me.schoolId} AND status = 'active'`;
  if (!o) throw new ChatError("Person not found.", 404);
  if (!(await directAllowed(me, { id: o.id, role: o.role }))) throw new ChatError("Private messages between you and this person are not allowed by the school's policy.", 403);
  if (await restriction(me)) throw new ChatError("Your messaging is paused.", 403);
  const key = [me.id, o.id].sort().join(":");
  const [c] = await sql`INSERT INTO chat_conversations (school_id, kind, dm_key, created_by) VALUES (${me.schoolId}, 'direct', ${key}, ${me.id})
                        ON CONFLICT (school_id, dm_key) WHERE dm_key IS NOT NULL DO UPDATE SET dm_key = EXCLUDED.dm_key RETURNING id`;
  await sql`INSERT INTO chat_members (conversation_id, user_id, source) VALUES (${c.id}, ${me.id}, 'manual'), (${c.id}, ${o.id}, 'manual')
            ON CONFLICT (conversation_id, user_id) DO UPDATE SET removed = false`;
  return c.id;
}

/** People this user may start a private chat with (search by name). */
export async function directory(me: Me, q: string) {
  const s = await chatSettings();
  const term = `%${q.replace(/[%_\\]/g, "\\$&").slice(0, 60)}%`;
  const rows = await sql`SELECT id, first_name, last_name, role FROM users WHERE school_id = ${me.schoolId} AND status = 'active' AND id <> ${me.id}
                         AND (${q === ""} OR (first_name || ' ' || last_name) ILIKE ${term} OR last_name ILIKE ${term})
                         ORDER BY first_name, last_name LIMIT 300`;
  const out: { id: string; name: string; role: string }[] = [];
  for (const r of rows) {
    if (out.length >= 40) break;
    if (await directAllowed(me, { id: r.id, role: r.role }, s)) out.push({ id: r.id, name: nameOf(r), role: r.role });
  }
  return out;
}

/** Search across the user's own conversations only. */
export async function search(me: Me, q: string) {
  const t = q.trim();
  if (t.length < 2) return [];
  const term = `%${t.replace(/[%_\\]/g, "\\$&").slice(0, 80)}%`;
  const rows = await sql`SELECT m.id, m.conversation_id, m.body, m.created_at, u.first_name, u.last_name, c.kind, c.name
                         FROM chat_messages m JOIN chat_members cm ON cm.conversation_id = m.conversation_id AND cm.user_id = ${me.id} AND NOT cm.removed
                         JOIN chat_conversations c ON c.id = m.conversation_id LEFT JOIN users u ON u.id = m.sender_id
                         WHERE m.deleted_at IS NULL AND m.body ILIKE ${term} ORDER BY m.created_at DESC LIMIT 50`;
  return rows.map((r) => ({ id: r.id, conversationId: r.conversation_id, where: r.kind === "group" ? r.name : "Private chat", who: nameOf(r), at: new Date(r.created_at).toISOString(), text: plainText(r.body).slice(0, 200) }));
}

/** A file is readable only by members of a conversation that carries it (or uses it as its icon), and by the Developer. */
export async function fileFor(me: Me, id: string) {
  if (!UUID.test(id)) return null;
  const [f] = await sql`SELECT f.* FROM chat_files f WHERE f.id = ${id} AND f.school_id = ${me.schoolId}
    AND (${me.role === "developer"}
      OR EXISTS (SELECT 1 FROM chat_messages m JOIN chat_members cm ON cm.conversation_id = m.conversation_id AND cm.user_id = ${me.id} AND NOT cm.removed WHERE m.file_id = f.id AND m.deleted_at IS NULL)
      OR EXISTS (SELECT 1 FROM chat_conversations c JOIN chat_members cm ON cm.conversation_id = c.id AND cm.user_id = ${me.id} AND NOT cm.removed WHERE c.icon_file = f.id)
      OR EXISTS (SELECT 1 FROM chat_moderators x JOIN chat_messages m ON m.file_id = f.id JOIN chat_reports r ON r.message_id = m.id WHERE x.user_id = ${me.id} AND x.school_id = ${me.schoolId}))`;
  return f ?? null;
}

export const isStaffMe = (me: Me) => isStaffRole(me.role);

// ---------------------------------------------------------------------------------------------- administration

export async function retireKey(key: string | null) {
  if (!key) return;
  const cur = ((await getSetting<string[]>("chat_retired_keys")) ?? []) as string[];
  if (!cur.includes(key)) await setSetting("chat_retired_keys", [...cur, key]);
}

export async function systemNote(conversationId: string, text: string) {
  await sql`INSERT INTO chat_messages (conversation_id, sender_id, body, kind) VALUES (${conversationId}, NULL, ${text}, 'system')`;
}
