// Messages module rules: default groups, who belongs where automatically, who may start a private chat,
// and the Developer's settings. Pure helpers only (no database), so they are unit-tested.

export type AutoRule =
  | { kind: "roles"; roles: string[] }
  | { kind: "staff" }
  | { kind: "staff_parents" }
  | { kind: "class"; classId: string }
  | { kind: "manual" };

export type DefaultGroup = { key: string; name: string; description: string; rule: AutoRule; adminsOnlyPost?: boolean };

const LEADERS = ["proprietor", "director", "premium_admin", "super_admin", "principal", "headteacher", "vp_admin", "vp_academics", "asst_headteacher", "hr_manager"];
const TEACHING = ["teacher", "class_teacher", "hod", "senior_staff", "vp_academics", "asst_headteacher", "principal", "headteacher", "academic_admin"];

/** Created on first use. The Developer can rename, archive, delete or add more groups afterwards. */
export const DEFAULT_GROUPS: DefaultGroup[] = [
  { key: "management", name: "Management", description: "School leadership announcements and coordination.", rule: { kind: "roles", roles: [...LEADERS] } },
  { key: "teaching", name: "Teaching Staff", description: "Teachers, heads of department and academic leaders.", rule: { kind: "roles", roles: TEACHING } },
  { key: "academics", name: "Academics & Examinations", description: "Assessments, CBT, results and examination matters.", rule: { kind: "roles", roles: ["exam_officer", "exam_admin", "academic_admin", "vp_academics", "asst_headteacher", "hod", "principal", "headteacher"] } },
  { key: "bursary", name: "Bursary & Finance", description: "Fees, payments and approved finance discussions.", rule: { kind: "roles", roles: ["accountant", "bursar", "finance_admin", "proprietor", "director", "principal", "headteacher", "auditor"] } },
  { key: "admissions", name: "Admissions & Student Affairs", description: "Enquiries, enrolment, welfare and student records.", rule: { kind: "roles", roles: ["reception", "student_affairs_admin", "vp_admin", "principal", "headteacher", "counsellor", "nurse"] } },
  { key: "hr", name: "HR & Administration", description: "Staff matters and administrative coordination.", rule: { kind: "roles", roles: ["hr_admin", "hr_manager", "vp_admin", "principal", "headteacher", "proprietor", "director"] } },
  { key: "ict", name: "ICT & Systems", description: "Portal, CBT systems, devices and technical support.", rule: { kind: "roles", roles: ["ict_officer", "content_admin", "exam_officer"] } },
  { key: "nonteaching", name: "Non-Teaching Staff", description: "Administrative and support staff coordination.", rule: { kind: "roles", roles: ["support_staff", "librarian", "nurse", "counsellor", "transport", "reception", "bursar", "accountant", "ict_officer", "auditor"] } },
  { key: "general", name: "General Staff", description: "School-wide internal communication for all staff.", rule: { kind: "staff" } },
  { key: "pta", name: "PTA", description: "Parent-Teacher Association: every member of staff and every parent belongs automatically.", rule: { kind: "staff_parents" } },
];

export type Person = { id: string; role: string; roles: string[]; classIds: string[] };

export const isLearner = (role: string) => role === "student" || role === "parent";
export const isStaffRole = (role: string) => !isLearner(role);

/** Does this person belong to a group with this automatic rule? The Developer always may join, but is not auto-added to class groups. */
export function qualifies(p: Person, rule: AutoRule): boolean {
  switch (rule.kind) {
    case "manual": return false;
    case "staff": return isStaffRole(p.role);
    case "staff_parents": return isStaffRole(p.role) || p.role === "parent";
    case "roles": return isStaffRole(p.role) && (p.roles.some((r) => rule.roles.includes(r)) || p.role === "developer");
    case "class": return p.classIds.includes(rule.classId);
  }
}

export type DmPolicy = { staffStaff: boolean; parentStaff: boolean; parentParent: boolean; studentStaff: "off" | "own_teachers" | "all_staff"; studentStudent: boolean };
export type ChatSettings = {
  dm: DmPolicy;
  editWindowMin: number; // a sender may edit for this long
  deleteWindowMin: number; // a sender may delete for everyone for this long
  retentionDays: number; // deleted messages are kept (hidden) this long for audit, then purged by moderators
  showLastSeen: boolean;
  voiceNotes: boolean;
  attachments: boolean;
  studentsCanPostInClassGroups: boolean;
  extraBlocked: string[];
  allowedWords: string[];
  allowedDomains: string[];
};

export const DEFAULT_CHAT_SETTINGS: ChatSettings = {
  dm: { staffStaff: true, parentStaff: true, parentParent: false, studentStaff: "own_teachers", studentStudent: false },
  editWindowMin: 15,
  deleteWindowMin: 60,
  retentionDays: 365,
  showLastSeen: true,
  voiceNotes: true,
  attachments: true,
  studentsCanPostInClassGroups: true,
  extraBlocked: [],
  allowedWords: [],
  allowedDomains: ["youtube.com", "youtu.be", "drive.google.com", "docs.google.com"],
};

const int = (v: unknown, d: number, lo: number, hi: number) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const list = (v: unknown) => (Array.isArray(v) ? v : typeof v === "string" ? v.split(/[\n,]/) : []).map((x) => String(x).trim().toLowerCase()).filter((x) => x && x.length <= 60).slice(0, 300);

export function normaliseChatSettings(raw: unknown): ChatSettings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<ChatSettings> & { dm?: Partial<DmPolicy> };
  const d = DEFAULT_CHAT_SETTINGS;
  const dm: Partial<DmPolicy> = r.dm ?? {};
  const b = (v: unknown, def: boolean) => (typeof v === "boolean" ? v : def);
  return {
    dm: {
      staffStaff: b(dm.staffStaff, d.dm.staffStaff), parentStaff: b(dm.parentStaff, d.dm.parentStaff), parentParent: b(dm.parentParent, d.dm.parentParent),
      studentStaff: dm.studentStaff === "off" || dm.studentStaff === "all_staff" || dm.studentStaff === "own_teachers" ? dm.studentStaff : d.dm.studentStaff,
      studentStudent: b(dm.studentStudent, d.dm.studentStudent),
    },
    editWindowMin: int(r.editWindowMin, d.editWindowMin, 0, 1440),
    deleteWindowMin: int(r.deleteWindowMin, d.deleteWindowMin, 0, 10080),
    retentionDays: int(r.retentionDays, d.retentionDays, 30, 3650),
    showLastSeen: b(r.showLastSeen, d.showLastSeen),
    voiceNotes: b(r.voiceNotes, d.voiceNotes),
    attachments: b(r.attachments, d.attachments),
    studentsCanPostInClassGroups: b(r.studentsCanPostInClassGroups, d.studentsCanPostInClassGroups),
    extraBlocked: list(r.extraBlocked),
    allowedWords: list(r.allowedWords),
    allowedDomains: r.allowedDomains === undefined ? d.allowedDomains : list(r.allowedDomains),
  };
}

/**
 * May `a` open a private chat with `b`? `teachesA` holds the staff who teach student `a` (class teacher and subject teachers).
 * The Developer and chat moderators can always reach anyone, and anyone can always reach them (to report a problem).
 */
export function canDirect(a: { id: string; role: string }, b: { id: string; role: string }, policy: DmPolicy, opts: { aIsModerator?: boolean; bIsModerator?: boolean; teachesA?: string[]; teachesB?: string[] } = {}): boolean {
  if (a.id === b.id) return false;
  if (a.role === "developer" || b.role === "developer" || opts.aIsModerator || opts.bIsModerator) return true;
  const sa = isStaffRole(a.role), sb = isStaffRole(b.role);
  if (sa && sb) return policy.staffStaff;
  const pair = (x: string, y: string) => (a.role === x && b.role === y) || (a.role === y && b.role === x);
  if (pair("parent", "parent")) return policy.parentParent;
  if (pair("student", "student")) return policy.studentStudent;
  if (pair("student", "parent")) return false; // parents reach the school, not other people's children
  if ((a.role === "parent" && sb) || (b.role === "parent" && sa)) return policy.parentStaff;
  // student and staff
  if (policy.studentStaff === "off") return false;
  if (policy.studentStaff === "all_staff") return true;
  const student = a.role === "student" ? a : b, staffer = student === a ? b : a;
  const teachers = student === a ? opts.teachesA ?? [] : opts.teachesB ?? [];
  return teachers.includes(staffer.id);
}

export const MAX_ATTACHMENT = 2 * 1024 * 1024;
export const MAX_TEXT = 4000;

/** Mentions are written as @[Display Name](uuid) by the composer; only real members are kept. */
export function parseMentions(text: string, memberIds: Set<string>): string[] {
  const out = new Set<string>();
  for (const m of text.matchAll(/@\[[^\]]{1,80}\]\(([0-9a-f-]{36})\)/gi)) if (memberIds.has(m[1].toLowerCase())) out.add(m[1].toLowerCase());
  return [...out];
}

/** Plain text for moderation, search and notifications: mention markup becomes "@Name". */
export const plainText = (text: string) => text.replace(/@\[([^\]]{1,80})\]\([0-9a-f-]{36}\)/gi, "@$1");

export const REACTIONS = ["👍", "❤️", "😂", "😮", "🙏", "👏", "✅"];

/** Editing and deleting for everyone are limited to a window after sending; moderators are not limited. */
export function withinWindow(createdAt: Date | string, minutes: number, now = Date.now()): boolean {
  return now - new Date(createdAt).getTime() <= minutes * 60_000;
}
