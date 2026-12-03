// DEV ONLY: end-to-end checks for the Messages module against the LOCAL database and a local server on :3200.
// Group isolation, automatic PTA membership, content rules, private-chat policy, uploads, receipts and Developer oversight.
import postgres from "postgres";
import { createHash, randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { zipSync, strToU8 } from "fflate";
import sharp from "sharp";

const env = Object.fromEntries(readFileSync(".env.local", "utf8").split(/\r?\n/).filter(Boolean).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]));
if (!/127\.0\.0\.1|localhost/.test(env.DATABASE_URL)) throw new Error("local only");
const sql = postgres(env.DATABASE_URL, { max: 1, prepare: false, onnotice: () => {} });
const BASE = "http://localhost:3200";
let fail = 0;
const check = (n, ok, i = "") => { console.log(`${ok ? "PASS" : "FAIL"}  ${n}${i ? " (" + i + ")" : ""}`); if (!ok) fail++; };

const [school] = await sql`SELECT id FROM schools LIMIT 1`;
const sid = school.id;
const [{ password_hash: ph }] = await sql`SELECT password_hash FROM users WHERE email = 'teacher1@demo.fodan'`;
const user = async (email, role, first, last) => (await sql`INSERT INTO users (school_id, email, password_hash, role, first_name, last_name) VALUES (${sid}, ${email}, ${ph}, ${role}, ${first}, ${last})
  ON CONFLICT (lower(email)) DO UPDATE SET role = EXCLUDED.role, status = 'active' RETURNING id`)[0].id;
const ids = {
  dev: await user("dev@demo.fodan", "developer", "Dev", "Owner"),
  bursar: await user("bursar@demo.fodan", "bursar", "Bola", "Bursar"),
  support: await user("support@demo.fodan", "support_staff", "Sola", "Support"),
  parent: await user("parent.eze@demo.fodan", "parent", "Ngozi", "Eze"),
  parent2: await user("parent.obi@demo.fodan", "parent", "Emeka", "Obi"),
  student2: await user("tola.ajayi@student.test", "student", "Tola", "Ajayi"),
};
for (const e of ["teacher1", "teacher2", "hod", "principal", "proprietor"]) ids[e] = (await sql`SELECT id FROM users WHERE email = ${e + "@demo.fodan"}`)[0].id;
ids.student = (await sql`SELECT id FROM users WHERE email = 'chidi.eze@student.test'`)[0].id;
const [adm1] = await sql`SELECT id FROM students WHERE admission_no = 'ADM-001'`;
await sql`INSERT INTO parent_links (parent_id, student_id) VALUES (${ids.parent}, ${adm1.id}) ON CONFLICT DO NOTHING`;
const [jss3] = await sql`SELECT id FROM classes WHERE name = 'JSS 3' AND arm = 'A'`;
await sql`UPDATE students SET user_id = ${ids.student2}, class_id = ${jss3.id}, status = 'active' WHERE admission_no = 'ADM-003'`;
await sql`UPDATE users SET mfa_enabled = true, mfa_secret = 'JBSWY3DPEHPK3PXP', must_change_password = false WHERE role IN ('super_admin','developer')`;
await sql`DELETE FROM settings WHERE key IN ('chat','chat_retired_keys')`;
// Local only: start every run from an empty Messages module.
await sql`DELETE FROM chat_conversations`; await sql`DELETE FROM chat_files`; await sql`DELETE FROM chat_flags`; await sql`DELETE FROM chat_restrictions`; await sql`DELETE FROM chat_reports`; await sql`DELETE FROM chat_moderators`;

const tok = async (id) => { const raw = randomBytes(32).toString("base64url"); await sql`INSERT INTO sessions (id, user_id, mfa_passed, expires_at) VALUES (${createHash("sha256").update(raw).digest("hex")}, ${id}, true, now() + interval '1 hour')`; return raw; };
const T = {}; for (const [k, v] of Object.entries(ids)) T[k] = await tok(v);
const get = async (p, t) => { const r = await fetch(BASE + p, { redirect: "manual", headers: { cookie: `fgs_session=${t}` } }); let body = null; try { body = await r.clone().json(); } catch { body = await r.text(); } return { status: r.status, body, location: r.headers.get("location") ?? "" }; };
const post = async (p, t, data, origin = BASE) => { const r = await fetch(BASE + p, { method: "POST", headers: { cookie: `fgs_session=${t}`, "content-type": "application/json", ...(origin ? { origin } : {}) }, body: JSON.stringify(data) }); return { status: r.status, body: await r.json().catch(() => ({})) }; };
const upload = async (conv, t, name, buf, extra = {}) => { const fd = new FormData(); fd.set("file", new Blob([buf]), name); for (const [k, v] of Object.entries(extra)) fd.set(k, v); const r = await fetch(`${BASE}/api/chat/c/${conv}/upload`, { method: "POST", headers: { cookie: `fgs_session=${t}`, origin: BASE }, body: fd }); return { status: r.status, body: await r.json().catch(() => ({})) }; };
const names = async (t) => (await get("/api/chat/inbox", t)).body.conversations.map((c) => c.name);
const conv = async (name) => (await sql`SELECT id FROM chat_conversations WHERE name = ${name} AND kind = 'group'`)[0]?.id;

// 1. Default groups and automatic membership
const tn = await names(T.teacher1);
check("default groups created on first use", !!(await conv("PTA")) && !!(await conv("Management")) && !!(await conv("Class: JSS 2A")));
check("class teacher is in General Staff, Teaching Staff, PTA and her class group", ["General Staff", "Teaching Staff", "PTA", "Class: JSS 2A"].every((n) => tn.includes(n)), tn.join(", "));
check("class teacher is not in Bursary or Management", !tn.includes("Bursary & Finance") && !tn.includes("Management"));
const pn = await names(T.parent);
check("parent belongs to PTA automatically", pn.includes("PTA"), pn.join(", "));
check("parent is in no staff or class group", pn.length === 1, pn.join(", "));
const sn = await names(T.student);
check("student is only in own class group", sn.length === 1 && sn[0] === "Class: JSS 2A", sn.join(", "));
const bn = await names(T.bursar);
check("bursar: Bursary, Non-Teaching, General, PTA", ["Bursary & Finance", "Non-Teaching Staff", "General Staff", "PTA"].every((n) => bn.includes(n)), bn.join(", "));
const supn = await names(T.support);
check("non-teaching staff are in PTA automatically", supn.includes("PTA") && supn.includes("Non-Teaching Staff"));
const dn = await names(T.dev);
check("developer sits in every staff group", ["Management", "Bursary & Finance", "ICT & Systems", "PTA"].every((n) => dn.includes(n)));

const PTA = await conv("PTA"), BURSARY = await conv("Bursary & Finance"), MGMT = await conv("Management"), CLASS = await conv("Class: JSS 2A"), CLASS3 = await conv("Class: JSS 3A");

// 2. Isolation
check("parent cannot open Bursary group", (await get(`/api/chat/c/${BURSARY}`, T.parent)).status === 404);
check("student cannot open PTA", (await get(`/api/chat/c/${PTA}`, T.student)).status === 404);
check("teacher cannot open Bursary group", (await get(`/api/chat/c/${BURSARY}`, T.teacher1)).status === 404);
check("student cannot open another class's group", (await get(`/api/chat/c/${CLASS3}`, T.student)).status === 404);
check("parent cannot post into Management", (await post(`/api/chat/c/${MGMT}`, T.parent, { op: "send", text: "hello" })).status === 404);
check("cross-site write refused", (await post(`/api/chat/c/${PTA}`, T.teacher1, { op: "send", text: "hi" }, "https://evil.test")).status === 403);
check("write without Origin refused", (await post(`/api/chat/c/${PTA}`, T.teacher1, { op: "send", text: "hi" }, null)).status === 403);

// 3. Messaging, unread, mentions, receipts
const s1 = await post(`/api/chat/c/${PTA}`, T.teacher1, { op: "send", text: `Welcome to the PTA, @[Ngozi Eze](${ids.parent}). Meeting on 2026-12-12 at 10:00.` });
check("teacher posts in PTA", s1.status === 200, JSON.stringify(s1.body));
const pin = (await get("/api/chat/inbox", T.parent)).body.conversations.find((c) => c.id === PTA);
check("parent sees unread count and mention", pin.unread >= 1 && pin.mentions >= 1, `${pin.unread}/${pin.mentions}`);
const [notif] = await sql`SELECT title FROM notifications WHERE user_id = ${ids.parent} AND link LIKE ${"/portal/chat?c=" + PTA + "%"}`;
check("mention creates a notification", !!notif);
const pm = await get(`/api/chat/c/${PTA}?info=1`, T.parent);
check("parent reads PTA messages", pm.status === 200 && pm.body.messages.some((m) => m.id === s1.body.id));
check("parent can see members for @mentions", pm.body.info.members.length >= 5);
const bursMsg = await post(`/api/chat/c/${BURSARY}`, T.bursar, { op: "send", text: "Confidential: Q1 fee reconciliation draft attached later." });
check("parent's search never returns other groups' messages", (await get("/api/chat/search?q=reconciliation", T.parent)).body.results.length === 0);
check("bursar finds own group's message", (await get("/api/chat/search?q=reconciliation", T.bursar)).body.results.length === 1);

// 4. Content rules
for (const [label, text, code] of [["phone number", "call me on 0803 123 4567", 422], ["e-mail", "my mail is ade@gmail.com", 422], ["flirting", "I love you", 422], ["foul language", "this is shit", 422], ["WhatsApp", "chat me on whatsapp", 422]]) {
  const r = await post(`/api/chat/c/${PTA}`, T.parent, { op: "send", text });
  check(`blocks ${label}`, r.status === code, `${r.status} ${r.body.error ?? ""}`);
}
const [{ n: flags }] = await sql`SELECT count(*)::int AS n FROM chat_flags WHERE user_id = ${ids.parent}`;
check("refusals are logged for moderators", flags === 5, String(flags));
const after = await post(`/api/chat/c/${PTA}`, T.parent, { op: "send", text: "Thank you, I will attend." });
check("five refusals pause the sender automatically", after.status === 403, after.body.error);
const [devNote] = await sql`SELECT 1 FROM notifications WHERE user_id = ${ids.dev} AND title LIKE 'Messaging paused%'`;
check("developer is notified of the pause", !!devNote);
await sql`DELETE FROM chat_restrictions WHERE user_id = ${ids.parent}`;
check("after the pause is lifted the parent can post", (await post(`/api/chat/c/${PTA}`, T.parent, { op: "send", text: "Thank you, I will attend." })).status === 200);

// 5. Private chat policy
const dmPT = await post("/api/chat/dm", T.parent, { userId: ids.teacher1 });
check("parent can message a teacher", dmPT.status === 200);
check("parent cannot message another parent (default)", (await post("/api/chat/dm", T.parent, { userId: ids.parent2 })).status === 403);
check("parent cannot message a student", (await post("/api/chat/dm", T.parent, { userId: ids.student2 })).status === 403);
check("student can message own class teacher", (await post("/api/chat/dm", T.student, { userId: ids.teacher1 })).status === 200);
check("student can message own subject teacher", (await post("/api/chat/dm", T.student, { userId: ids.teacher2 })).status === 200);
check("student cannot message a teacher who does not teach them", (await post("/api/chat/dm", T.student, { userId: ids.hod })).status === 403);
check("student cannot message another student", (await post("/api/chat/dm", T.student, { userId: ids.student2 })).status === 403);
check("student can always reach the Developer", (await post("/api/chat/dm", T.student, { userId: ids.dev })).status === 200);
const people = (await get("/api/chat/people", T.student)).body.people.map((p) => p.id);
check("student's people list shows only allowed contacts", people.includes(ids.teacher1) && !people.includes(ids.hod) && !people.includes(ids.student2) && !people.includes(ids.parent));
const DM = dmPT.body.id;
const m1 = await post(`/api/chat/c/${DM}`, T.teacher1, { op: "send", text: "Chidi did well in the Mathematics test." });
let mine = (await get(`/api/chat/c/${DM}`, T.teacher1)).body.messages.find((m) => m.id === m1.body.id);
check("receipt: sent before the parent opens it", mine.status === "sent" || mine.status === "delivered", mine.status);
await get(`/api/chat/c/${DM}`, T.parent);
mine = (await get(`/api/chat/c/${DM}`, T.teacher1)).body.messages.find((m) => m.id === m1.body.id);
check("receipt: read after the parent opens it", mine.status === "read", mine.status);
check("other teacher cannot open this private chat", (await get(`/api/chat/c/${DM}`, T.teacher2)).status === 404);

// 6. Reply, react, edit, delete, pin, forward, report, typing
const r1 = await post(`/api/chat/c/${DM}`, T.parent, { op: "send", text: "Thank you, ma.", replyTo: m1.body.id });
check("reply", r1.status === 200);
check("react", (await post(`/api/chat/c/${DM}`, T.parent, { op: "react", id: m1.body.id, emoji: "🙏" })).status === 200);
check("only listed reactions", (await post(`/api/chat/c/${DM}`, T.parent, { op: "react", id: m1.body.id, emoji: "💋" })).status === 400);
check("edit own message", (await post(`/api/chat/c/${DM}`, T.teacher1, { op: "edit", id: m1.body.id, text: "Chidi did very well in the Mathematics test." })).status === 200);
check("edit is moderated too", (await post(`/api/chat/c/${DM}`, T.teacher1, { op: "edit", id: m1.body.id, text: "call 08031234567" })).status === 422);
check("cannot edit someone else's message", (await post(`/api/chat/c/${DM}`, T.parent, { op: "edit", id: m1.body.id, text: "x" })).status === 403);
check("cannot delete someone else's message in a group (not admin)", (await post(`/api/chat/c/${PTA}`, T.parent, { op: "delete", id: s1.body.id })).status === 403);
check("typing indicator", (await post(`/api/chat/c/${DM}`, T.parent, { op: "typing" })).status === 200 && (await get(`/api/chat/c/${DM}`, T.teacher1)).body.typing.includes("Ngozi"));
check("pin in a private chat", (await post(`/api/chat/c/${DM}`, T.teacher1, { op: "pin", id: m1.body.id })).status === 200);
check("pin refused for ordinary group members", (await post(`/api/chat/c/${PTA}`, T.parent, { op: "pin", id: s1.body.id })).status === 403);
check("forward into a group the user belongs to", (await post(`/api/chat/c/${DM}`, T.teacher1, { op: "forward", id: m1.body.id, to: [await conv("Teaching Staff")] })).status === 200);
check("forward refused into a group the user is not in", (await post(`/api/chat/c/${DM}`, T.teacher1, { op: "forward", id: m1.body.id, to: [BURSARY] })).status === 404);
check("report", (await post(`/api/chat/c/${PTA}`, T.parent, { op: "report", id: s1.body.id, reason: "test" })).status === 200);
const del = await post(`/api/chat/c/${DM}`, T.parent, { op: "delete", id: r1.body.id });
const seen = (await get(`/api/chat/c/${DM}`, T.teacher1)).body.messages.find((m) => m.id === r1.body.id);
check("delete for everyone hides the text from members", del.status === 200 && seen.deleted && seen.body === "");
const devSees = (await get(`/api/chat/c/${DM}`, T.dev)).body.messages.find((m) => m.id === r1.body.id);
check("deleted content stays visible to the Developer for the retention period", devSees.body === "Thank you, ma.");

// 7. Developer oversight
const ov = await get(`/api/chat/c/${DM}?info=1`, T.dev);
check("developer can read any conversation (oversight)", ov.status === 200 && ov.body.info.oversight === true);
check("developer cannot post where not a member", (await post(`/api/chat/c/${DM}`, T.dev, { op: "send", text: "hello" })).status === 403);
const [ovAudit] = await sql`SELECT 1 FROM audit_logs WHERE action = 'chat.oversight_view' AND entity_id = ${DM}`;
check("oversight is audit-logged", !!ovAudit);
check("principal (not a moderator) cannot read others' private chats", (await get(`/api/chat/c/${DM}`, T.principal)).status === 404);

// 8. Attachments
const png = await sharp({ create: { width: 80, height: 80, channels: 3, background: "#c9a227" } }).png().toBuffer();
const up = await upload(DM, T.teacher1, "badge.png", png);
check("image upload", up.status === 200, JSON.stringify(up.body));
const fileId = (await get(`/api/chat/c/${DM}`, T.parent)).body.messages.find((m) => m.id === up.body.id)?.file?.id;
check("member downloads the file", (await fetch(`${BASE}/api/chat/file/${fileId}`, { headers: { cookie: `fgs_session=${T.parent}` } })).status === 200);
check("non-member cannot download it", (await fetch(`${BASE}/api/chat/file/${fileId}`, { headers: { cookie: `fgs_session=${T.teacher2}` } })).status === 404);
check("generic file route does not serve chat files", (await fetch(`${BASE}/api/files/${fileId}`, { headers: { cookie: `fgs_session=${T.teacher2}` } })).status === 404);
const big = Buffer.from(zipSync({ "[Content_Types].xml": [strToU8("<Types/>"), { level: 0 }], "word/document.xml": [strToU8("<w:t>Lesson note. </w:t>".repeat(150000)), { level: 0 }] }));
const ub = await upload(DM, T.teacher1, "Lesson note.docx", big);
check("3 MB Word file compressed losslessly to 2 MB or less", ub.status === 200 && ub.body.finalSize <= 2097152 && ub.body.compressed, `${big.length} → ${ub.body.finalSize} (${ub.body.method})`);
check("executables refused", (await upload(DM, T.teacher1, "setup.exe", Buffer.from("MZ...."))).status === 422);
check("renamed file refused", (await upload(DM, T.teacher1, "photo.jpg", Buffer.from("%PDF-1.4"))).status === 422);
check("file names are moderated", (await upload(DM, T.teacher1, "call me 08031234567.png", png)).status === 422);
const voice = Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), randomBytes(5000)]);
check("voice note", (await upload(DM, T.parent, "rec.webm", voice, { voice: "1", duration: "4" })).status === 200);

// 9. Control centre and module switch
const page = async (p, t) => { const r = await fetch(BASE + p, { redirect: "manual", headers: { cookie: `fgs_session=${t}` } }); const b = r.status === 200 ? await r.text() : ""; return { status: r.status, forbidden: /forbidden/.test(r.headers.get("location") ?? "") || b.includes("/forbidden") }; };
for (const tab of ["groups", "reports", "flags", "restrictions", "moderators", "settings"]) check(`control centre ${tab} renders for the Developer`, (await page(`/portal/chat/admin?tab=${tab}`, T.dev)).status === 200);
check("control centre refused to a teacher", (await page("/portal/chat/admin", T.teacher1)).forbidden);
check("control centre refused to the principal", (await page("/portal/chat/admin", T.principal)).forbidden);
await sql`INSERT INTO chat_moderators (school_id, user_id) VALUES (${sid}, ${ids.principal}) ON CONFLICT DO NOTHING`;
check("assigned moderator opens the control centre", (await page("/portal/chat/admin?tab=reports", T.principal)).status === 200);
await sql`DELETE FROM chat_moderators WHERE user_id = ${ids.principal}`;
for (const who of ["teacher1", "parent", "student", "bursar", "dev"]) check(`Messages page renders for ${who}`, (await page("/portal/chat", T[who])).status === 200);
const plat = await sql`SELECT value FROM settings WHERE key = 'platform' AND school_id = ${sid}`;
await sql`INSERT INTO settings (school_id, key, value) VALUES (${sid}, 'platform', ${sql.json({ modules: { chat: false } })}) ON CONFLICT (school_id, key) DO UPDATE SET value = EXCLUDED.value`;
check("module switched off: API refuses", (await get("/api/chat/inbox", T.teacher1)).status === 403);
check("module switched off: developer still has access", (await get("/api/chat/inbox", T.dev)).status === 200);
if (plat[0]) await sql`UPDATE settings SET value = ${sql.json(plat[0].value)} WHERE key = 'platform' AND school_id = ${sid}`; else await sql`DELETE FROM settings WHERE key = 'platform' AND school_id = ${sid}`;
check("module back on", (await get("/api/chat/inbox", T.teacher1)).status === 200);

// 10. Removal is respected by automatic rules; deleted default groups are not recreated
check("parent2 is in PTA before removal", (await names(T.parent2)).includes("PTA"));
await sql`UPDATE chat_members SET removed = true WHERE conversation_id = ${PTA} AND user_id = ${ids.parent2}`;
await get("/api/chat/inbox", T.parent2);
check("manually removed member is not re-added automatically", !(await names(T.parent2)).includes("PTA"));
check("removed member can no longer read the group", (await get(`/api/chat/c/${PTA}`, T.parent2)).status === 404);
await sql`UPDATE chat_members SET removed = false WHERE conversation_id = ${PTA} AND user_id = ${ids.parent2}`;

await sql.end();
console.log(fail ? `\n${fail} FAILED` : "\nALL PASSED");
process.exit(fail ? 1 : 0);
