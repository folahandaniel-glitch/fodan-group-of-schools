import Link from "next/link";
import { redirect } from "next/navigation";
import { requireMe } from "@/lib/auth";
import { sql } from "@/lib/db";
import { Badge, Card, Empty, Field, PageHeader, TextArea } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { chatSettings, ensureDefaults, isChatAdmin } from "@/lib/chat";
import { ROLE_LABEL, STAFF_ROLES } from "@/lib/logic/permissions";
import type { AutoRule } from "@/lib/logic/chat-policy";
import { classLabel } from "@/lib/settings";
import {
  addMember, addModerator, archiveGroup, createGroup, deleteGroup, handleReport, liftRestriction, purgeNow, removeMember, removeModerator,
  restoreMember, restrictUser, saveChatSettings, setGroupAdmin, setGroupIcon, syncGroups, updateGroup,
} from "./actions";

export const metadata = { title: "Messages control centre" };
export const dynamic = "force-dynamic";

const TABS = [["groups", "Groups"], ["reports", "Reports"], ["flags", "Blocked messages"], ["restrictions", "Restrictions"], ["moderators", "Moderators"], ["settings", "Rules & settings"]] as const;
const when = (d: unknown) => new Date(String(d)).toLocaleString("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function ruleText(r: AutoRule, classes: Map<string, string>): string {
  switch (r.kind) {
    case "staff": return "All staff (automatic)";
    case "staff_parents": return "All staff and all parents (automatic)";
    case "roles": return `Automatic: ${r.roles.map((x) => ROLE_LABEL[x] ?? x).join(", ")}`;
    case "class": return `Automatic: ${classes.get(r.classId) ?? "class"} students and teachers`;
    default: return "Manual membership";
  }
}

function RuleFields({ rule, classes }: { rule?: AutoRule; classes: { id: string; label: string }[] }) {
  const roles = rule?.kind === "roles" ? rule.roles : [];
  return (
    <fieldset className="rounded-2xl border border-line p-3">
      <legend className="px-2 text-sm font-bold">Who belongs</legend>
      <div className="grid gap-1 text-sm">
        {[["manual", "Only people added by hand"], ["staff", "All staff, automatically"], ["staff_parents", "All staff and all parents, automatically"], ["roles", "Staff with these roles, automatically"], ["class", "One class (students and their teachers), automatically"]].map(([v, l]) => (
          <label key={v} className="flex items-center gap-2"><input type="radio" name="rule" value={v} defaultChecked={(rule?.kind ?? "manual") === v} /> {l}</label>
        ))}
      </div>
      <details className="mt-2"><summary className="cursor-pointer text-sm text-royal">Roles</summary>
        <div className="mt-1 grid grid-cols-2 gap-1 text-xs">{["developer", "super_admin", ...STAFF_ROLES].map((r) => <label key={r} className="flex items-center gap-1"><input type="checkbox" name="roles" value={r} defaultChecked={roles.includes(r)} /> {ROLE_LABEL[r] ?? r}</label>)}</div>
      </details>
      <label className="mt-2 block text-sm">Class <select name="classId" className="select mt-1" defaultValue={rule?.kind === "class" ? rule.classId : ""}><option value="">—</option>{classes.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select></label>
    </fieldset>
  );
}

export default async function ChatAdmin({ searchParams }: { searchParams: Promise<{ tab?: string; group?: string }> }) {
  const me = await requireMe();
  const sp = await searchParams;
  const chatAdmin = await isChatAdmin(me);
  const groupId = sp.group && /^[0-9a-f-]{36}$/i.test(sp.group) ? sp.group : null;
  // Group administrators may open only their own group's page.
  if (!chatAdmin) {
    if (!groupId) redirect("/forbidden");
    const [m] = await sql`SELECT role FROM chat_members WHERE conversation_id = ${groupId} AND user_id = ${me.id} AND NOT removed`;
    if (m?.role !== "admin") redirect("/forbidden");
  }
  await ensureDefaults(me.schoolId);
  const isDev = me.role === "developer";
  const tab = groupId ? "group" : (TABS.find(([k]) => k === sp.tab)?.[0] ?? "groups");
  const classRows = await sql`SELECT c.id, c.name, c.arm, d.name AS department FROM classes c LEFT JOIN departments d ON d.id = c.department_id WHERE c.school_id = ${me.schoolId} AND NOT c.archived ORDER BY c.level, c.name, c.arm`;
  const classes = classRows.map((c) => ({ id: c.id as string, label: classLabel(c as never) }));
  const classMap = new Map(classes.map((c) => [c.id, c.label]));
  const [counts] = await sql`SELECT (SELECT count(*)::int FROM chat_reports WHERE school_id = ${me.schoolId} AND status = 'open') AS reports,
                                    (SELECT count(*)::int FROM chat_flags WHERE school_id = ${me.schoolId} AND created_at > now() - interval '7 days') AS flags,
                                    (SELECT count(*)::int FROM chat_restrictions WHERE school_id = ${me.schoolId} AND (until IS NULL OR until > now())) AS restricted`;

  return (
    <>
      <PageHeader eyebrow="Community" title="Messages control centre" sub="Groups, membership, moderation and rules for internal messaging. The Developer controls everything here; moderators are assigned only by the Developer." actions={<Link className="btn btn-ghost" href="/portal/chat">Open Messages</Link>} />
      {chatAdmin && (
        <nav className="no-print mb-5 flex flex-wrap gap-2" aria-label="Sections">
          {TABS.filter(([k]) => isDev || !["moderators", "settings"].includes(k)).map(([k, l]) => (
            <Link key={k} href={`?tab=${k}`} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${tab === k ? "bg-royal text-white" : "bg-paper-2 text-ink-2"}`}>
              {l}{k === "reports" && counts.reports > 0 && <span className="ml-1 rounded-full bg-bad px-1.5 text-xs text-white">{counts.reports}</span>}
              {k === "flags" && counts.flags > 0 && <span className="ml-1 text-xs">({counts.flags})</span>}
              {k === "restrictions" && counts.restricted > 0 && <span className="ml-1 text-xs">({counts.restricted})</span>}
            </Link>))}
        </nav>
      )}
      {tab === "group" && groupId && <GroupPage id={groupId} me={me} chatAdmin={chatAdmin} isDev={isDev} classes={classes} classMap={classMap} />}
      {tab === "groups" && <Groups schoolId={me.schoolId} classes={classes} classMap={classMap} />}
      {tab === "reports" && <Reports schoolId={me.schoolId} />}
      {tab === "flags" && <Flags schoolId={me.schoolId} />}
      {tab === "restrictions" && <Restrictions schoolId={me.schoolId} />}
      {tab === "moderators" && isDev && <Moderators schoolId={me.schoolId} />}
      {tab === "settings" && isDev && <Settings />}
    </>
  );
}

async function Groups({ schoolId, classes, classMap }: { schoolId: string; classes: { id: string; label: string }[]; classMap: Map<string, string> }) {
  const groups = await sql`SELECT c.*, (SELECT count(*)::int FROM chat_members m WHERE m.conversation_id = c.id AND NOT m.removed) AS members,
                             (SELECT count(*)::int FROM chat_messages z WHERE z.conversation_id = c.id) AS msgs
                           FROM chat_conversations c WHERE c.school_id = ${schoolId} AND c.kind = 'group' ORDER BY c.archived, (c.key LIKE 'class:%'), c.name`;
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl">Groups ({groups.length})</h2>
          <ActionForm action={syncGroups} submit="Update automatic membership now" small className="flex items-center gap-2"><span /></ActionForm></div>
        <p className="mt-1 text-sm text-muted">Automatic groups follow roles, classes and parent accounts. New staff and parents join their groups (PTA included) the first time they open Messages; the button above updates everyone at once.</p>
        <ul className="mt-3 divide-y divide-line">
          {groups.map((g) => (
            <li key={g.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <div className="min-w-0"><Link href={`?group=${g.id}`} className="font-semibold text-royal">{g.name}</Link>{g.archived && <> <Badge tone="warn">Archived</Badge></>}{g.admins_only_post && <> <Badge tone="info">Admins post</Badge></>}
                <p className="text-xs text-muted">{ruleText(g.rule as AutoRule, classMap)} · {g.members} members · {g.msgs} messages</p></div>
              <Link href={`?group=${g.id}`} className="btn btn-ghost btn-sm">Manage</Link>
            </li>))}
        </ul>
      </Card>
      <Card>
        <h2 className="text-xl">Create a group</h2>
        <ActionForm action={createGroup} submit="Create group" className="mt-3 grid gap-3">
          <Field label="Name" name="name" required />
          <TextArea label="Purpose" name="description" rows={2} />
          <RuleFields classes={classes} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="adminsOnly" /> Only group administrators can post (announcement group)</label>
        </ActionForm>
      </Card>
    </div>
  );
}

async function GroupPage({ id, me, chatAdmin, isDev, classes, classMap }: { id: string; me: { schoolId: string; id: string }; chatAdmin: boolean; isDev: boolean; classes: { id: string; label: string }[]; classMap: Map<string, string> }) {
  const [g] = await sql`SELECT * FROM chat_conversations WHERE id = ${id} AND school_id = ${me.schoolId} AND kind = 'group'`;
  if (!g) return <Empty title="Group not found" />;
  const members = await sql`SELECT u.id, u.first_name, u.last_name, u.email, u.role, m.role AS group_role, m.source, m.removed FROM chat_members m JOIN users u ON u.id = m.user_id
                            WHERE m.conversation_id = ${id} ORDER BY m.removed, m.role, u.first_name LIMIT 3000`;
  const active = members.filter((m) => !m.removed), removed = members.filter((m) => m.removed);
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl">{g.name} {g.archived && <Badge tone="warn">Archived</Badge>}</h2>
          {chatAdmin && <Link href="?tab=groups" className="btn btn-ghost btn-sm">← All groups</Link>}
        </div>
        <p className="text-sm text-muted">{ruleText(g.rule as AutoRule, classMap)} · {active.length} members</p>
        <ul className="mt-3 divide-y divide-line text-sm">
          {active.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span>{m.first_name} {m.last_name} <span className="text-xs text-muted">{ROLE_LABEL[m.role] ?? m.role} · {m.source === "auto" ? "automatic" : "added"}</span> {m.group_role === "admin" && <Badge tone="info">Group admin</Badge>}</span>
              <span className="flex gap-1">
                {chatAdmin && m.role !== "student" && <form action={async (fd) => { "use server"; await setGroupAdmin({}, fd); }}><input type="hidden" name="id" value={id} /><input type="hidden" name="user" value={m.id} /><input type="hidden" name="on" value={m.group_role === "admin" ? "0" : "1"} /><button className="btn btn-ghost btn-sm">{m.group_role === "admin" ? "Remove admin" : "Make admin"}</button></form>}
                {(m.role !== "developer" || isDev) && m.id !== me.id && <form action={async (fd) => { "use server"; await removeMember({}, fd); }}><input type="hidden" name="id" value={id} /><input type="hidden" name="user" value={m.id} /><button className="btn btn-ghost btn-sm text-bad">Remove</button></form>}
              </span>
            </li>))}
        </ul>
        {removed.length > 0 && <>
          <p className="mt-4 text-sm font-bold">Removed (automatic rules will not re-add them)</p>
          <ul className="mt-1 divide-y divide-line text-sm">{removed.map((m) => <li key={m.id} className="flex items-center justify-between py-1.5"><span>{m.first_name} {m.last_name}</span>
            <form action={async (fd) => { "use server"; await restoreMember({}, fd); }}><input type="hidden" name="id" value={id} /><input type="hidden" name="user" value={m.id} /><button className="btn btn-ghost btn-sm">Restore</button></form></li>)}</ul>
        </>}
      </Card>
      <div className="grid content-start gap-5">
        <Card>
          <h3 className="text-lg">Group details</h3>
          <ActionForm action={updateGroup} submit="Save" className="mt-3 grid gap-3">
            <input type="hidden" name="id" value={id} />
            {chatAdmin && <Field label="Name" name="name" defaultValue={g.name} required />}
            <TextArea label="Purpose" name="description" defaultValue={g.description} rows={2} />
            {chatAdmin && <RuleFields rule={g.rule as AutoRule} classes={classes} />}
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="adminsOnly" defaultChecked={g.admins_only_post} /> Only group administrators can post</label>
          </ActionForm>
        </Card>
        <Card>
          <h3 className="text-lg">Add a member</h3>
          <ActionForm action={addMember} submit="Add" small className="mt-2 grid gap-2"><input type="hidden" name="id" value={id} /><Field label="E-mail address" name="who" type="email" required /></ActionForm>
        </Card>
        {chatAdmin && <Card>
          <h3 className="text-lg">Icon</h3>
          <ActionForm action={setGroupIcon} submit="Upload icon" small encType="multipart/form-data" className="mt-2 grid gap-2"><input type="hidden" name="id" value={id} /><input type="file" name="icon" accept=".png,.jpg,.jpeg,.webp" className="input" /></ActionForm>
        </Card>}
        {chatAdmin && <Card>
          <h3 className="text-lg">{g.archived ? "Restore" : "Archive"}</h3>
          <p className="text-sm text-muted">{g.archived ? "Members can post again." : "Archiving keeps every message and makes the group read-only."}</p>
          <ActionForm action={archiveGroup} submit={g.archived ? "Restore group" : "Archive group"} small className="mt-2"><input type="hidden" name="id" value={id} /><input type="hidden" name="on" value={g.archived ? "0" : "1"} /></ActionForm>
        </Card>}
        {isDev && <Card>
          <h3 className="text-lg text-bad">Delete group</h3>
          <p className="text-sm text-muted">Permanently deletes the group and all its messages. A deleted default group is not recreated.</p>
          <ActionForm action={deleteGroup} submit="Delete permanently" danger small className="mt-2 grid gap-2"><input type="hidden" name="id" value={id} /><Field label='Type DELETE to confirm' name="confirm" /></ActionForm>
        </Card>}
      </div>
    </div>
  );
}

async function Reports({ schoolId }: { schoolId: string }) {
  const rows = await sql`SELECT r.*, u.first_name, u.last_name, c.name AS conv, c.kind, m.sender_id, s.first_name AS s_first, s.last_name AS s_last, m.deleted_at
                         FROM chat_reports r LEFT JOIN users u ON u.id = r.reporter_id LEFT JOIN chat_conversations c ON c.id = r.conversation_id
                         LEFT JOIN chat_messages m ON m.id = r.message_id LEFT JOIN users s ON s.id = m.sender_id
                         WHERE r.school_id = ${schoolId} ORDER BY (r.status = 'open') DESC, r.created_at DESC LIMIT 200`;
  if (!rows.length) return <Empty title="No reports">Messages reported by members appear here.</Empty>;
  return (
    <Card><ul className="divide-y divide-line">{rows.map((r) => (
      <li key={r.id} className="py-3">
        <p className="text-xs text-muted">{when(r.created_at)} · reported by {r.first_name} {r.last_name} · in {r.kind === "direct" ? "a private chat" : r.conv} · <Badge tone={r.status === "open" ? "bad" : "ok"}>{r.status}</Badge></p>
        <p className="mt-1 text-sm"><b>{r.s_first} {r.s_last}:</b> {r.snapshot || "(attachment)"} {r.deleted_at && <Badge tone="warn">deleted</Badge>}</p>
        <p className="text-sm text-muted">Reason: {r.reason}</p>
        {r.status === "open" && <div className="mt-2 flex flex-wrap gap-2">
          <ActionForm action={handleReport} submit="Remove message" danger small className="contents"><input type="hidden" name="id" value={r.id} /><input type="hidden" name="what" value="delete" /></ActionForm>
          <ActionForm action={handleReport} submit="Dismiss" small className="contents"><input type="hidden" name="id" value={r.id} /><input type="hidden" name="what" value="dismiss" /></ActionForm>
          {r.sender_id && <ActionForm action={restrictUser} submit="Pause sender for 24 h" small className="contents"><input type="hidden" name="user" value={r.sender_id} /><input type="hidden" name="hours" value="24" /><input type="hidden" name="reason" value="Paused after a reported message." /></ActionForm>}
          {r.conversation_id && <Link className="btn btn-ghost btn-sm" href={`/portal/chat?c=${r.conversation_id}&m=${r.message_id ?? ""}`}>Open conversation</Link>}
        </div>}
      </li>))}</ul></Card>
  );
}

async function Flags({ schoolId }: { schoolId: string }) {
  const rows = await sql`SELECT f.*, u.first_name, u.last_name, u.role FROM chat_flags f LEFT JOIN users u ON u.id = f.user_id WHERE f.school_id = ${schoolId} ORDER BY f.created_at DESC LIMIT 300`;
  if (!rows.length) return <Empty title="Nothing blocked yet">Messages refused by the rules (foul language, insults, flirting, phone numbers, e-mails, links) are listed here. They were never delivered.</Empty>;
  return (
    <Card>
      <p className="text-sm text-muted">These messages were refused before delivery. Five refusals in 24 hours pause the sender automatically for 24 hours.</p>
      <div className="mt-3 overflow-x-auto"><table className="tbl w-full text-sm"><thead><tr><th>When</th><th>Who</th><th>Where</th><th>Rule</th><th>Matched</th><th>Text</th></tr></thead>
        <tbody>{rows.map((f) => <tr key={f.id}><td className="whitespace-nowrap">{when(f.created_at)}</td><td>{f.first_name} {f.last_name}<span className="block text-xs text-muted">{ROLE_LABEL[f.role] ?? f.role}</span></td><td>{f.where_text}</td><td><Badge tone="bad">{f.category}</Badge></td><td>{f.matched}</td><td className="max-w-md">{f.excerpt}</td></tr>)}</tbody></table></div>
    </Card>
  );
}

async function Restrictions({ schoolId }: { schoolId: string }) {
  const rows = await sql`SELECT r.*, u.first_name, u.last_name, u.role, b.first_name AS b_first FROM chat_restrictions r JOIN users u ON u.id = r.user_id LEFT JOIN users b ON b.id = r.by_user
                         WHERE r.school_id = ${schoolId} AND (r.until IS NULL OR r.until > now()) ORDER BY r.created_at DESC`;
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <Card><h2 className="text-xl">Paused accounts</h2>
        {rows.length === 0 ? <p className="mt-2 text-sm text-muted">Nobody is paused.</p> : <ul className="mt-2 divide-y divide-line text-sm">{rows.map((r) => (
          <li key={r.user_id} className="flex flex-wrap items-center justify-between gap-2 py-2"><span><b>{r.first_name} {r.last_name}</b> <span className="text-xs text-muted">{ROLE_LABEL[r.role] ?? r.role}</span><span className="block text-xs text-muted">{r.until ? `until ${when(r.until)}` : "until lifted"} · {r.reason} · by {r.b_first ?? "the system"}</span></span>
            <form action={async (fd) => { "use server"; await liftRestriction({}, fd); }}><input type="hidden" name="user" value={r.user_id} /><button className="btn btn-ghost btn-sm">Lift</button></form></li>))}</ul>}
      </Card>
      <Card><h2 className="text-xl">Pause someone</h2><p className="text-sm text-muted">They can still read; they cannot send, react or start chats.</p>
        <ActionForm action={restrictUser} submit="Pause messaging" danger small className="mt-3 grid gap-3"><Field label="E-mail address" name="email" type="email" required /><Field label="Hours (0 = until lifted)" name="hours" type="number" defaultValue={24} min={0} /><Field label="Reason (shown to them)" name="reason" /></ActionForm>
      </Card>
    </div>
  );
}

async function Moderators({ schoolId }: { schoolId: string }) {
  const rows = await sql`SELECT u.id, u.first_name, u.last_name, u.role, u.email FROM chat_moderators m JOIN users u ON u.id = m.user_id WHERE m.school_id = ${schoolId} ORDER BY u.first_name`;
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <Card><h2 className="text-xl">Chat moderators</h2>
        <p className="text-sm text-muted">Moderators manage groups, reports, blocked messages and pauses. They cannot change these rules, assign moderators or delete groups. Super Admins are not moderators unless you add them.</p>
        {rows.length === 0 ? <p className="mt-2 text-sm text-muted">Only you control Messages at the moment.</p> : <ul className="mt-2 divide-y divide-line text-sm">{rows.map((u) => (
          <li key={u.id} className="flex items-center justify-between py-2"><span>{u.first_name} {u.last_name} <span className="text-xs text-muted">{ROLE_LABEL[u.role] ?? u.role} · {u.email}</span></span>
            <form action={async (fd) => { "use server"; await removeModerator({}, fd); }}><input type="hidden" name="user" value={u.id} /><button className="btn btn-ghost btn-sm text-bad">Remove</button></form></li>))}</ul>}
      </Card>
      <Card><h2 className="text-xl">Assign a moderator</h2>
        <ActionForm action={addModerator} submit="Assign" small className="mt-3 grid gap-3"><Field label="Staff e-mail address" name="email" type="email" required /></ActionForm></Card>
    </div>
  );
}

async function Settings() {
  const s = await chatSettings();
  const cb = (name: string, label: string, on: boolean, hint?: string) => <label className="flex items-start gap-2 text-sm"><input type="checkbox" name={name} defaultChecked={on} className="mt-1" /><span>{label}{hint && <span className="block text-xs text-muted">{hint}</span>}</span></label>;
  return (
    <>
    <ActionForm action={saveChatSettings} submit="Save rules" className="grid gap-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><h2 className="text-xl">Private chats</h2>
          <div className="mt-3 grid gap-2">
            {cb("staffStaff", "Staff can message staff", s.dm.staffStaff)}
            {cb("parentStaff", "Parents can message staff", s.dm.parentStaff)}
            {cb("parentParent", "Parents can message other parents", s.dm.parentParent, "Off by default: parents meet in the PTA group.")}
            {cb("studentStudent", "Students can message other students", s.dm.studentStudent, "Off by default for safeguarding.")}
            <label className="text-sm">Students can message staff
              <select name="studentStaff" className="select mt-1" defaultValue={s.dm.studentStaff}><option value="own_teachers">Only their own class teacher and subject teachers</option><option value="all_staff">Any member of staff</option><option value="off">No private messages with staff</option></select></label>
            <p className="text-xs text-muted">Anyone can always message you and the moderators, so problems can be reported. Students and parents never get private chats with each other.</p>
          </div></Card>
        <Card><h2 className="text-xl">Features and retention</h2>
          <div className="mt-3 grid gap-2">
            {cb("attachments", "Allow attachments (PDF, Office, images; 2 MB limit after lossless optimisation)", s.attachments)}
            {cb("voiceNotes", "Allow voice notes (up to 3 minutes, 2 MB)", s.voiceNotes)}
            {cb("showLastSeen", "Show online status and last seen", s.showLastSeen)}
            {cb("studentsCanPostInClassGroups", "Students can post in their class group", s.studentsCanPostInClassGroups, "Off makes class groups read-only for students.")}
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Edit window (minutes)" name="editWindowMin" type="number" defaultValue={s.editWindowMin} min={0} />
              <Field label="Delete window (minutes)" name="deleteWindowMin" type="number" defaultValue={s.deleteWindowMin} min={0} />
              <Field label="Keep deleted messages (days)" name="retentionDays" type="number" defaultValue={s.retentionDays} min={30} />
            </div>
            <p className="text-xs text-muted">Deleted messages disappear for members at once; moderators can still see them until the retention period ends, then the content is erased.</p>
          </div></Card>
      </div>
      <Card><h2 className="text-xl">Content rules</h2>
        <p className="text-sm text-muted">Always blocked: foul language and insults (English, Pidgin and Yoruba), romantic or sexual advances, phone numbers, e-mail addresses, other messaging apps and outside links. Add your own words or exceptions below (one per line).</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <TextArea label="Extra blocked words" name="extraBlocked" defaultValue={s.extraBlocked.join("\n")} rows={6} />
          <TextArea label="Allowed exceptions" name="allowedWords" defaultValue={s.allowedWords.join("\n")} rows={6} hint="Words wrongly blocked in your school's context." />
          <TextArea label="Approved websites" name="allowedDomains" defaultValue={s.allowedDomains.join("\n")} rows={6} hint="Links to these domains are allowed. The school's own site is always allowed." />
        </div></Card>
      <Card><h2 className="text-xl">Attachment safety</h2>
        <p className="text-sm text-muted">Every file is checked by type and content signature; Office files with macros, ActiveX, embedded programs or remote templates, and PDFs with scripts, launch actions or embedded files are refused. Files above 2 MB are optimised losslessly and verified; if still above 2 MB they are refused with an explanation. A commercial antivirus engine is not connected: add one if the school requires signature-based virus scanning.</p>
      </Card>
    </ActionForm>
    <div className="mt-5"><PurgeCard /></div>
    </>
  );
}

function PurgeCard() {
  return <Card><h2 className="text-xl">Erase expired deleted messages</h2><p className="text-sm text-muted">Runs automatically; use this to run it now.</p>
    <form action={async () => { "use server"; await purgeNow({}, new FormData()); }}><button className="btn btn-ghost btn-sm mt-2">Run now</button></form></Card>;
}
