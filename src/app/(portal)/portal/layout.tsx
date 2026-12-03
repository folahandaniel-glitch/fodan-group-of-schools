import Link from "next/link";
import { redirect } from "next/navigation";
import { requireMe, can } from "@/lib/auth";
import { sql } from "@/lib/db";
import { Logo } from "@/components/ui";
import { PortalNav, type NavItem } from "@/components/portal-nav";
import { completion } from "@/lib/details";
import { ROLE_LABEL, isRoot } from "@/lib/logic/permissions";
import { currentTerm, getSetting } from "@/lib/settings";
import { canView, loadModules } from "@/lib/modules";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { logout } from "@/app/(auth)/actions";
import { ThemePicker } from "@/components/theme-picker";
import { ClockPopup } from "@/components/clock-popup";
import { headers } from "next/headers";
import { getPlatform } from "@/lib/platform-server";
import { pathOn } from "@/lib/platform";
import { resolveTheme } from "@/lib/theme-server";
import { isChatAdmin, unreadTotal } from "@/lib/chat";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const me = await requireMe();
  if (me.mustChange) redirect("/account/password?forced=1");
  if (isRoot(me.role) && !me.mfaEnabled) redirect("/account/security?setup=1");

  const [{ n }] = await sql`SELECT count(*)::int AS n FROM notifications WHERE user_id = ${me.id} AND read = false`;
  const term = await currentTerm();
  const learner = me.role === "student" || me.role === "parent";
  const mods = await loadModules();
  const labels = ((await getSetting<Record<string, string>>("labels")) ?? {}) as Record<string, string>;
  const audience = me.role === "parent" ? "parents" : me.role === "student" ? "students" : "staff";
  const banner = await sql`SELECT id, title FROM content_items WHERE school_id = ${me.schoolId} AND published = true AND kind = 'announcement'
                           AND audience IN ('public','all', ${audience}) ORDER BY created_at DESC LIMIT 5`;

  const dc = await completion(me.id, me.role).catch(() => null);
  const th = await resolveTheme();
  const showClock = !learner && can(me, "clock:create");
  const today = new Date(Date.now() + 3600_000).toISOString().slice(0, 10);
  const [ce] = showClock ? await sql`SELECT clock_in, clock_out FROM clock_entries WHERE user_id = ${me.id} AND day = ${today}` : [];
  const [cn] = showClock ? await sql`SELECT kind, reason, status FROM clock_notices WHERE user_id = ${me.id} AND day = ${today}` : [];
  const [cb] = showClock ? await sql`SELECT b.name, b.radius_m FROM staff_profiles p LEFT JOIN branches b ON b.id = p.branch_id WHERE p.user_id = ${me.id}` : [];
  const hm = (d: unknown) => (d ? new Date(String(d)).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" }) : null);
  const items: NavItem[] = [{ href: "/portal", label: "Dashboard", group: "Overview" }];
  const add = (cond: boolean, href: string, label: string, group: string) => cond && items.push({ href, label, group });
  add(true, "/portal/details", learner ? "My Details" : "HRM Details", "Overview");
  add(me.role === "parent", "/portal/children", "My children", "Overview");
  add(me.role === "student", "/portal/work", "Assignments & tests", "Learn");
  add(me.role === "student" && can(me, "assessments:view"), "/portal/mocks", "Mock centre", "Learn");
  add(learner || can(me, "resources:view"), "/portal/study", "Study centre", "Learn");
  add(learner || can(me, "results:view"), "/portal/results", "Results", "Learn");
  add(true, "/portal/knowledge", "Knowledge Hub", "Learn");
  add(true, "/portal/rewards", "Rewards", "Learn");
  add(true, "/portal/games", "Games", "Learn");
  add(!learner && can(me, "students:view"), "/portal/students", "Students", "School");
  add(!learner && (can(me, "access_codes:view") || can(me, "access_codes:manage")), "/portal/access-codes", "Access codes", "School");
  add(!learner && can(me, "staff:view"), "/portal/staff", "Staff", "School");
  add(!learner && can(me, "classes:view"), "/portal/classes", "Classes & subjects", "School");
  add(!learner && (can(me, "promotion:view") || can(me, "promotion:create")), "/portal/promotion", "Promotion", "School");
  add(!learner && can(me, "clock:view"), "/portal/clock", "Clock in / out", "School");
  add(!learner && can(me, "branches:view"), "/portal/branches", "Branches & fines", "School");
  add(true, "/portal/bible", "Holy Bible", "Faith");
  add(true, "/portal/hymns", "Hymn books", "Faith");
  add(!learner && can(me, "hrm:view"), "/portal/hrm", "HRM", "School");
  add(can(me, "crm:view"), "/portal/crm", "CRM", "School");
  add(can(me, "holiday:view"), "/portal/holiday", "Holiday hub", "Learn");
  add(!learner && can(me, "performance:view"), "/portal/performance", "Staff performance", "School");
  add(!learner && me.role !== "student", "/portal/payslips", "My payslips", "School");
  add(can(me, "payroll:view"), "/portal/payroll", "Payroll", "Finance");
  add(can(me, "ledger:view"), "/portal/ledger", "Ledger", "Finance");
  add(can(me, "expenses:view") || can(me, "expenses:manage") || can(me, "ledger:view"), "/portal/expenses", "Expense register", "Finance");
  add(!learner, "/portal/exports", "Downloads", "Records");
  add(can(me, "timetable:view"), "/portal/timetable", "Timetable", "School");
  add(can(me, "attendance:view"), "/portal/attendance", "Attendance", "School");
  add(!learner, "/portal/roster", "Duty roster", "School");
  add(can(me, "calendar:view"), "/portal/calendar", "Academic calendar", "School");
  add(!learner && can(me, "lessons:view"), "/portal/lessons", "Lesson notes", "Teaching");
  add(!learner && can(me, "questions:view"), "/portal/questions", "Question bank", "Teaching");
  add(!learner && can(me, "assessments:view"), "/portal/assessments", "Assessments", "Teaching");
  add(!learner && can(me, "resources:create"), "/portal/resources", "Resources", "Teaching");
  add(!learner && can(me, "results:view"), "/portal/mark-sheet", "Mark sheet", "Teaching");
  add(me.role === "parent" || can(me, "certificates:view"), "/portal/certificates", "Certificates", "Records");
  add(!learner && can(me, "analytics:view"), "/portal/analytics", "Analytics", "Records");
  add(can(me, "announcements:view"), "/portal/announcements", "Announcements", "Communicate");
  add(can(me, "comments:view"), "/portal/comments", "Website messages", "Communicate");
  const cbtUrl = (await getSetting<Record<string, string>>("social"))?.cbt;
  add(!!cbtUrl, cbtUrl ?? "", "Fodan CBT Academy", "Learn");
  // Messages sits with the Discussion forum and Knowledge base in Community.
  const chatUnread = await unreadTotal(me).catch(() => 0);
  add(true, "/portal/chat", chatUnread ? `Messages (${chatUnread > 99 ? "99+" : chatUnread})` : "Messages", "Community");
  add(await isChatAdmin(me).catch(() => false), "/portal/chat/admin", "Messages control centre", "Community");
  for (const m of mods) add(canView(me, m), `/portal/m/${m.key}`, m.label, m.key === "forum" || m.key === "kb" ? "Community" : "Workspace");
  add(can(me, "audit:view"), "/portal/audit", "Audit & security", "Administration");
  add(can(me, "settings:view") || can(me, "*"), "/portal/backend", "BackEnd console", "Administration");
  add(can(me, "users:view") || can(me, "*"), "/portal/users", "Users & access", "Administration");
  add(can(me, "settings:view") || can(me, "cms:view") || can(me, "settings:edit") || can(me, "cms:edit") || can(me, "*"), "/portal/settings", "Settings & content", "Administration");

  const isDev = me.role === "developer";
  add(learner ? me.role === "parent" || me.role === "student" : can(me, "fees:view") || can(me, "fees:manage"), "/portal/fees", "School fees", "Finance");
  add(can(me, "library:view") || can(me, "library:manage"), "/portal/library", "Library", "Learn");
  add(can(me, "hostel:view") || can(me, "hostel:manage"), "/portal/hostel", "Hostel", "School");
  add(learner || can(me, "exams:view") || can(me, "exams:manage"), "/portal/exams", "Exam timetable", "Academics");
  add(can(me, "exams:manage"), "/portal/exams/integrity", "Exam integrity", "Academics");
  add(!learner && can(me, "sms:manage"), "/portal/sms", "SMS", "Communicate");
  add(can(me, "studio:manage") || can(me, "cms:view") || can(me, "*"), "/portal/studio", "Website Studio", "Administration");
  add(isDev, "/portal/developer", "Developer console", "Administration");
  const plat = await getPlatform();
  const reqPath = (await headers()).get("x-pathname") ?? "";
  for (let i = items.length - 1; i >= 0; i--) {
    const href = items[i].href;
    if (/^https?:/.test(href) || pathOn(plat, href)) continue;
    if (isDev) items[i].label += " (off)"; else items.splice(i, 1);
  }
  const blocked = !isDev && reqPath !== "" && !pathOn(plat, reqPath);
  if (me.role !== "parent") {
    // One tidy home for every page: the categories follow the modules the Developer switches on and off.
    const CAT: Record<string, string> = {
      "/portal/details": "Overview", "/portal/knowledge": "Learning", "/portal/study": "Learning", "/portal/work": "Learning", "/portal/mocks": "Learning", "/portal/rewards": "Learning", "/portal/games": "Learning", "/portal/holiday": "Learning", "/portal/library": "Learning",
      "/portal/results": "Academics", "/portal/exams": "Academics", "/portal/exams/integrity": "Academics", "/portal/timetable": "Academics", "/portal/calendar": "Academics", "/portal/classes": "Academics", "/portal/promotion": "Academics", "/portal/attendance": "Academics", "/portal/mark-sheet": "Academics", "/portal/certificates": "Academics", "/portal/analytics": "Academics",
      "/portal/lessons": "Teaching", "/portal/questions": "Teaching", "/portal/assessments": "Teaching", "/portal/resources": "Teaching",
      "/portal/students": "Students & Admissions", "/portal/access-codes": "Students & Admissions", "/portal/hostel": "Students & Admissions", "/portal/crm": "Students & Admissions",
      "/portal/hrm": "People & HR", "/portal/staff": "People & HR", "/portal/performance": "People & HR", "/portal/clock": "People & HR", "/portal/roster": "People & HR", "/portal/branches": "People & HR", "/portal/payslips": "People & HR",
      "/portal/fees": "Finance", "/portal/payroll": "Finance", "/portal/ledger": "Finance", "/portal/expenses": "Finance",
      "/portal/announcements": "Communication", "/portal/comments": "Communication", "/portal/sms": "Communication", "/portal/notifications": "Communication",
      "/portal/bible": "Faith", "/portal/hymns": "Faith", "/portal/exports": "Records",
    };
    for (const i of items) if (CAT[i.href]) i.group = CAT[i.href];
    const ORDER = ["Overview", "Learning", "Academics", "Teaching", "Students & Admissions", "People & HR", "Finance", "Communication", "Community", "Workspace", "Faith", "Records", "Administration"];
    const rank = (g: string) => { const k = ORDER.indexOf(g); return k < 0 ? 99 : k; };
    items.sort((a, b) => rank(a.group) - rank(b.group));
  }
  if (me.role === "parent") {
    add(true, "/portal/children", "Add a child", "Overview");
    add(true, "/account", "Account & password", "Account");
    const G: Record<string, string> = { "/portal": "Overview", "/portal/details": "Overview", "/portal/children": "Overview", "/portal/study": "Learn", "/portal/knowledge": "Learn", "/portal/holiday": "Learn", "/portal/bible": "Learn", "/portal/hymns": "Learn",
      "/portal/results": "Family", "/portal/exams": "Family", "/portal/timetable": "Family", "/portal/attendance": "Family", "/portal/calendar": "Family", "/portal/announcements": "Family", "/portal/certificates": "Family", "/portal/m/forum": "Family", "/portal/chat": "Family", "/portal/m/tickets": "Family" };
    for (const i of items) i.group = /^https?:/.test(i.href) ? "Learn" : (G[i.href] ?? i.group);
    const order = ["Overview", "Learn", "Family", "Account", "Community", "Workspace"];
    items.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
  }
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="no-print rail hidden lg:block">
        <div className="sticky top-0 flex h-dvh flex-col gap-5 overflow-y-auto p-4">
          <Link href="/portal" className="flex items-center gap-3 rounded-xl p-1">
            <span className="rounded-xl bg-white p-1"><Logo size={40} /></span>
            <span className="leading-tight"><span className="block font-display text-[0.98rem]">Fodan College</span><span className="block text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold">International</span></span>
          </Link>
          <PortalNav items={items.map((i) => ({ ...i, label: labels[i.label] ?? i.label }))} />
        </div>
      </aside>

      <div className="min-w-0">
        <header className="no-print topbar sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <details className="relative lg:hidden">
            <summary className="btn btn-ghost btn-sm list-none">Menu</summary>
            <div className="absolute left-0 top-12 max-h-[75dvh] w-72 overflow-y-auto rail rounded-2xl p-3 shadow-2xl"><PortalNav items={items.map((i) => ({ ...i, label: labels[i.label] ?? i.label }))} /></div>
          </details>
          <form action="/portal/search" role="search" className="hidden flex-1 lg:block"><input name="q" className="input !min-h-9 max-w-xs !py-1" placeholder={term ? `Search · ${term.session_name} ${term.name}` : "Search"} aria-label="Search the portal" /></form>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {th.picker && <ThemePicker themes={th.choices} fallback={th.id} />}
            <Link href="/portal/notifications" className="btn btn-ghost btn-sm" aria-label={`Notifications, ${n} unread`}>
              <span className="hidden sm:inline">Alerts</span><span className="sm:hidden" aria-hidden>🔔</span>{n > 0 && <span className="badge badge-bad">{n}</span>}
            </Link>
            <Link href="/account" className="btn btn-ghost btn-sm !hidden sm:!inline-flex">
              <span className="max-w-[10rem] truncate">{me.name}</span><span className="badge badge-info hidden sm:inline-flex">{ROLE_LABEL[me.role] ?? me.role}</span>
            </Link>
            <Link href="/account" className="btn btn-ghost btn-sm sm:!hidden" aria-label="My account">👤</Link>
            {showClock && <ClockPopup initial={!ce ? "none" : ce.clock_out ? "out" : "in"} notice={cn ? { kind: cn.kind as string, reason: cn.reason as string, status: cn.status as string } : null} branch={(cb?.name as string) ?? null} radius={(cb?.radius_m as number) ?? null} clockedAt={hm(ce?.clock_in)} />}
            <form action={logout}><button className="btn btn-primary btn-sm">Sign out</button></form>
          </div>
        </header>
        {dc && !dc.saved && reqPath !== "/portal/details" && <p className="no-print mx-4 mt-3 rounded-xl border border-gold-2 bg-gold-soft px-4 py-2 text-sm font-semibold sm:mx-6 lg:mx-8">Your details are {dc.pct}% complete. <Link href="/portal/details" className="underline">Complete {learner ? "My Details" : "HRM Details"}</Link>: every field is compulsory.</p>}
        {banner.length > 0 && <AnnouncementBanner items={banner.map((b) => ({ id: b.id as string, title: b.title as string }))} />}
        <main id="main" className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
          {isDev && reqPath !== "" && !pathOn(plat, reqPath) && <p className="mb-4 rounded-xl border border-gold-2 bg-gold-soft px-4 py-2 text-sm font-semibold">This page is switched off for everyone else. Only you can see it. <Link href="/portal/developer" className="underline">Developer console</Link></p>}
          {blocked ? (
            <div className="card card-pad mx-auto mt-10 max-w-xl text-center"><p className="font-display text-2xl">This feature is not switched on</p>
              <p className="mt-2 text-sm text-muted">The school has not activated this part of the portal yet. Please contact the school office.</p>
              <Link href="/portal" className="btn btn-primary mt-4">Back to the dashboard</Link></div>
          ) : children}
        </main>
      </div>
    </div>
  );
}
