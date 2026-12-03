import Link from "next/link";
import { notFound } from "next/navigation";
import { isStaff, requireMe } from "@/lib/auth";
import { StudyPrint } from "@/components/study-print";
import { loadPack, packsFor, classCodeOf } from "@/lib/packs";
import { visibleLevels } from "@/lib/curriculum";
import { Card, PageHeader } from "@/components/ui";
import { PackLesson } from "@/components/pack-lesson";
import { startPackWork } from "../actions";

export const dynamic = "force-dynamic";

/** A weekly lesson straight from the FODAN content pack for a subject, class and term. */
export default async function PackPage({ searchParams }: { searchParams: Promise<{ s?: string; l?: string; t?: string; w?: string; error?: string }> }) {
  const me = await requireMe();
  const sp = await searchParams, level = Number(sp.l), term = Number(sp.t) || 1, week = Number(sp.w) || 1;
  const code = classCodeOf(level);
  if (!code || !sp.s) notFound();
  const levels = await visibleLevels(me);
  if (!levels.some((x) => x.level === level)) notFound();
  const entry = packsFor(sp.s, code)[0];
  if (!entry) notFound();
  const pack = await loadPack(entry);
  const plan = pack.terms.find((p) => p.classCode === code && p.term === term);
  if (!plan) notFound();
  const topic = plan.topics.find((x) => x.week === week) ?? plan.topics[0];
  const q = (w: number) => `/portal/study/pack?s=${encodeURIComponent(sp.s!)}&l=${level}&t=${term}&w=${w}`;
  return (
    <>
      <PageHeader eyebrow={`${pack.name} · ${code} · Term ${term}`} title={topic.title} actions={<div className="no-print flex gap-2">{!isStaff(me) && <StudyPrint item={`pack:${sp.s}:${level}:${term}:${week}`} locked />}<Link href="/portal/study" className="btn btn-ghost btn-sm">← Study centre</Link></div>} />
      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav className="card card-pad h-fit text-sm" aria-label="Weeks"><div className="mb-2 flex gap-1">{[1, 2, 3].map((n) => <Link key={n} href={`/portal/study/pack?s=${encodeURIComponent(sp.s!)}&l=${level}&t=${n}&w=1`} className={`badge ${n === term ? "badge-info" : ""}`}>Term {n}</Link>)}</div><p className="mb-2 font-bold">Weeks</p>
          <ol className="space-y-1">{plan.topics.map((x) => <li key={x.week}><Link href={q(x.week)} className={`block rounded-lg px-2 py-1 ${x.week === topic.week ? "bg-strong font-bold text-white" : "hover:bg-paper-2"}`}>Week {x.week}: {x.title}</Link></li>)}</ol></nav>
        <Card><PackLesson topic={topic} label={`Full lesson · Week ${topic.week} · ${pack.name}`} />
          {sp.error && <p role="alert" className="mt-3 text-sm font-semibold text-bad">{sp.error}</p>}
          {me.role === "student" && (
            <div className="mt-5 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">{([["classwork", "Classwork"], ["assignment", "Assignment"]] as const).map(([w, label]) => (
              <form key={w} action={startPackWork} className="rounded-xl border border-line p-3"><input type="hidden" name="s" value={sp.s} /><input type="hidden" name="l" value={level} /><input type="hidden" name="t" value={term} /><input type="hidden" name="w" value={topic.week} /><input type="hidden" name="work" value={w} />
                <p className="font-bold">{label} <span className="text-xs font-normal text-muted">10 minutes · 5 questions on this lesson · marked for you</span></p><button className="btn btn-primary btn-sm mt-2">Start {label.toLowerCase()}</button></form>))}</div>)}
        </Card>
      </div>
    </>
  );
}
