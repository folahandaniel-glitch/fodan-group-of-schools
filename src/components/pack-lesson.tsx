import { RichText } from "./rich-text";
import type { PackTopic } from "@/content/packs/types";

/** One full weekly lesson from the FODAN content packs: aims, notes with diagrams, and worked examples. */
export function PackLesson({ topic, label }: { topic: PackTopic; label: string }) {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
      <h2 className="mt-1 text-2xl">{topic.lesson.title}</h2><p className="mt-1 text-sm text-muted">{topic.lesson.summary}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-paper-2 p-3"><p className="text-xs font-bold uppercase tracking-wider text-muted">By the end you can</p><ul className="mt-1 list-disc pl-5 text-sm">{topic.objectives.map((o, i) => <li key={i}>{o}</li>)}</ul></div>
        <div className="rounded-xl bg-paper-2 p-3"><p className="text-xs font-bold uppercase tracking-wider text-muted">In this lesson</p><ul className="mt-1 list-disc pl-5 text-sm">{topic.subtopics.map((o, i) => <li key={i}>{o}</li>)}</ul></div></div>
      <div className="mt-4"><RichText text={topic.lesson.notes} /></div>
      {topic.lesson.examples && <><h3 className="mt-5 text-lg">Worked examples</h3><div className="mt-2"><RichText text={topic.lesson.examples} /></div></>}
    </>
  );
}
