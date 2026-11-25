import Link from "next/link";
import { notFound } from "next/navigation";
import { requireMe } from "@/lib/auth";
import { loadPack, packsFor, classCodeOf } from "@/lib/packs";
import { visibleLevels } from "@/lib/curriculum";
import { Card, PageHeader } from "@/components/ui";
import { PackLesson } from "@/components/pack-lesson";

export const dynamic = "force-dynamic";

/** A weekly lesson straight from the FODAN content pack for a subject, class and term. */
export default async function PackPage({ searchParams }: { searchParams: Promise<{ s?: string; l?: string; t?: string; w?: string }> }) {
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
      <PageHeader eyebrow={`${pack.name} · ${code} · Term ${term}`} title={topic.title} actions={<Link href="/portal/study" className="btn btn-ghost btn-sm">← Study centre</Link>} />
      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav className="card card-pad h-fit text-sm" aria-label="Weeks"><p className="mb-2 font-bold">Weeks</p>
          <ol className="space-y-1">{plan.topics.map((x) => <li key={x.week}><Link href={q(x.week)} className={`block rounded-lg px-2 py-1 ${x.week === topic.week ? "bg-strong font-bold text-white" : "hover:bg-paper-2"}`}>Week {x.week}: {x.title}</Link></li>)}</ol></nav>
        <Card><PackLesson topic={topic} label={`Full lesson · Week ${topic.week} · ${pack.name}`} /></Card>
      </div>
    </>
  );
}
