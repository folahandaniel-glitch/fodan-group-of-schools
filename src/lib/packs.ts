import catalog from "@/content/packs/catalog.json";
import { LOADERS } from "@/content/packs/loaders";
import type { ClassCode, PackTopic, Q, SubjectPack } from "@/content/packs/types";

/** FODAN content packs: a full lesson, worked examples and questions for every week of every subject and class. */
type Entry = { dir: string; exp: string; code: string; name: string; classes: string[]; topics: number; qs: number };
const CATALOG = catalog as Entry[];
const CODES: ClassCode[] = ["BASIC1", "BASIC2", "BASIC3", "BASIC4", "BASIC5", "BASIC6", "JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];
export const classCodeOf = (level: number): ClassCode | null => CODES[level - 1] ?? null;

const norm = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const ALIAS: Record<string, string[]> = {
  "english studies": ["english language", "primary english studies"], "english language": ["english language", "primary english studies"],
  "mathematics": ["mathematics", "primary mathematics"], "intermediate science": ["basic science"], "basic science": ["basic science"],
  "basic science and technology": ["basic science and technology", "basic science"], "social and citizenship studies": ["social studies", "social and citizenship studies"],
  "social studies": ["social studies", "social and citizenship studies"], "nigerian history": ["history"], "history": ["history"],
  "digital technologies": ["digital technologies", "computer studies", "basic digital literacy"], "computer studies": ["computer studies", "digital technologies"],
  "christian religious studies": ["christian religious studies", "primary christian religious studies"], "cultural and creative arts": ["cultural and creative arts", "primary cultural and creative arts"],
  "physical and health education": ["physical and health education", "primary physical and health education"], "pre vocational studies": ["pre vocational studies"],
  "french": ["french", "primary french"], "agricultural science": ["agricultural science"], "citizenship and heritage studies": ["citizenship and heritage studies", "civic education"],
  "civic education": ["civic education"], "literature in english": ["literature in english"], "fashion design and garment making": ["fashion design and garment making"],
  "computer hardware and gsm repairs": ["computer hardware and gsm repairs"], "yoruba": ["yoruba", "primary yoruba"], "hausa": ["hausa", "primary hausa"], "igbo": ["igbo", "primary igbo"],
  "islamic religious studies": ["islamic religious studies", "primary islamic religious studies"], "visual arts": ["visual arts"], "technical drawing": ["technical drawing"],
};

/** Packs that teach a subject to a class, best name match first. */
export function packsFor(subject: string, code: ClassCode): Entry[] {
  const n = norm(subject), want = ALIAS[n] ?? [n];
  const out: Entry[] = [];
  for (const w of want) for (const e of CATALOG) if (norm(e.name) === w && e.classes.includes(code) && !out.includes(e)) out.push(e);
  if (out.length === 0) for (const e of CATALOG) if (e.classes.includes(code) && (norm(e.name).includes(n) || n.includes(norm(e.name)))) out.push(e);
  return out;
}

const cache = new Map<string, Promise<SubjectPack>>();
export function loadPack(e: Entry): Promise<SubjectPack> {
  const key = `${e.dir}:${e.exp}`;
  if (!cache.has(key)) { const l = LOADERS[key]; if (!l) return Promise.reject(new Error("pack missing")); cache.set(key, l()); }
  return cache.get(key)!;
}

const STOP = new Set(["and", "the", "of", "in", "to", "for", "with", "on", "an", "a", "i", "ii", "iii", "introduction"]);
const words = (s: string) => new Set(norm(s).split(" ").filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/(ing|es|s|ed)$/, "")));

export type PackHit = { pack: SubjectPack; topic: PackTopic; classCode: ClassCode; term: number; /** true when no pack topic shares words with the scheme topic and the same week was used instead */ loose: boolean };
/** The pack topic for a scheme topic: the same title if one matches, otherwise the same week of the same term. */
export async function findPackTopic(subject: string, level: number, term: number, week: number, title: string): Promise<PackHit | null> {
  const code = classCodeOf(level);
  if (!code) return null;
  for (const e of packsFor(subject, code)) {
    let pack: SubjectPack; try { pack = await loadPack(e); } catch { continue; }
    const tw = words(title);
    let best: { t: PackTopic; term: number } | null = null, score = 0;
    // Look in the same term first, then the rest of the class year, for a topic that shares real words with the scheme topic.
    for (const plan of [...pack.terms.filter((p) => p.classCode === code && p.term === term), ...pack.terms.filter((p) => p.classCode === code && p.term !== term)]) {
      for (const t of plan.topics) { const uw = words(t.title + " " + t.subtopics.join(" ")); let sc = 0; for (const w of tw) if (uw.has(w)) sc++; if (sc > score) { score = sc; best = { t, term: plan.term }; } }
      if (score >= 2) break;
    }
    if (best && score >= 1) return { pack, topic: best.t, classCode: code, term: best.term, loose: false };
    const plan = pack.terms.find((t) => t.classCode === code && t.term === term);
    if (!plan || plan.topics.length === 0) continue;
    const byWeek = plan.topics.find((t) => t.week === week) ?? plan.topics[(Math.max(week, 1) - 1) % plan.topics.length];
    return { pack, topic: byWeek, classCode: code, term, loose: true };
  }
  return null;
}

/** Every question of a subject for one class and term, with a difficulty tag. Optional week limit. */
export async function packQuestions(subject: string, level: number, term: number | null, maxWeek = 99, withJamb = false): Promise<{ q: Q; topic: string }[]> {
  const code = classCodeOf(level);
  if (!code) return [];
  const out: { q: Q; topic: string }[] = [];
  for (const e of packsFor(subject, code).slice(0, 1)) {
    let pack: SubjectPack; try { pack = await loadPack(e); } catch { continue; }
    for (const t of pack.terms) {
      if (t.classCode !== code || (term !== null && t.term !== term)) continue;
      for (const tp of t.topics) if (tp.week <= maxWeek) { for (const q of tp.questions) out.push({ q, topic: tp.title }); if (withJamb) for (const q of tp.jamb ?? []) out.push({ q, topic: tp.title }); }
    }
  }
  return out;
}
/** All senior-secondary questions of a subject (SS1 to SS3, every term), including UTME-style ones. */
export async function seniorQuestions(subject: string): Promise<{ q: Q; topic: string }[]> {
  const out: { q: Q; topic: string }[] = [];
  for (const lv of [10, 11, 12]) out.push(...(await packQuestions(subject, lv, null, 99, true)));
  return out;
}

/** Places the correct answer at a repeatable position and returns options with keys a to d. */
export function arrange(q: Q): { text: string; options: { key: string; text: string }[]; correct: string; explanation: string } {
  const [, stem, right, w1, w2, w3, why] = q;
  let h = 2166136261; for (let i = 0; i < stem.length; i++) h = Math.imul(h ^ stem.charCodeAt(i), 16777619);
  const pos = (h >>> 0) % 4, wrong = [w1, w2, w3], keys = ["a", "b", "c", "d"];
  const texts = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { text: stem, options: texts.map((text, i) => ({ key: keys[i], text })), correct: keys[pos], explanation: why };
}

/** Picks n questions from a pool in a repeatable order, with the given easy/medium/hard share. */
export function pick(pool: { q: Q; topic: string }[], n: number, seed: string, mix: { E: number; M: number; H: number } = { E: 0.3, M: 0.5, H: 0.2 }): Q[] {
  let h = 2166136261; for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rnd = () => { h = (h + 0x6d2b79f5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const by = { E: [] as Q[], M: [] as Q[], H: [] as Q[] };
  for (const p of pool) by[p.q[0]].push(p.q);
  const shuf = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const chosen: Q[] = [], used = new Set<string>();
  for (const k of ["M", "E", "H"] as const) {
    const take = Math.round(n * mix[k]);
    for (const q of shuf(by[k])) if (chosen.length < n && take > 0 && !used.has(q[1]) && chosen.filter((c) => c[0] === k).length < take) { used.add(q[1]); chosen.push(q); }
  }
  for (const q of shuf(pool.map((p) => p.q))) { if (chosen.length >= n) break; if (!used.has(q[1])) { used.add(q[1]); chosen.push(q); } }
  return chosen;
}
