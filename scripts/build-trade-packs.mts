import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { primaryRows } from "../src/data/nerdc-primary";
import scheme from "../src/data/nerdc-scheme.json" with { type: "json" };
import { PRE_VOC, FASHION, GSM, SOLAR, GENERIC, type Entry } from "./trade-data.mts";

const CODES = ["BASIC1", "BASIC2", "BASIC3", "BASIC4", "BASIC5", "BASIC6", "JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];
const SUBJECTS = [
  { subject: "Pre-Vocational Studies", match: "Pre-Vocational Studies", code: "PVS", dir: "trade-pre-vocational", exp: "tradePreVocational", entries: PRE_VOC },
  { subject: "Fashion Design And Garment Making", match: "Fashion Design And Garment Making", code: "FDG", dir: "trade-fashion", exp: "tradeFashion", entries: FASHION },
  { subject: "Computer Hardware And Gsm Repairs", match: "Computer Hardware And Gsm Repairs", code: "CHG", dir: "trade-gsm", exp: "tradeGsm", entries: GSM },
  { subject: "Solar Photovoltaic Installation And Maintenance", match: "Solar Photovoltaic Installation And Maintenance", code: "SPV", dir: "trade-solar", exp: "tradeSolar", entries: SOLAR },
];
const rows = [...primaryRows(), ...(scheme as unknown as any[])] as [number, string, number, string, string, string, number][];
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const GENERIC_RE = /midterm|revision|exam|closing|mock|bece|ssce|final|break|project|prep|coaching|graduation|review|^[–-]$/i;
type Q = ["E" | "M" | "H", string, string, string, string, string, string];

const dir = "src/content/packs/trade";
mkdirSync(dir, { recursive: true });
const catalog = JSON.parse(readFileSync("src/content/packs/catalog.json", "utf8")) as any[];
let loaders = readFileSync("src/content/packs/loaders.ts", "utf8");

for (const S of SUBJECTS) {
  const mine = rows.filter((r) => r[1].toLowerCase() === S.match.toLowerCase());
  const allFacts = S.entries.flatMap((e) => e.facts.map(([t, f]) => ({ t, f })));
  const pickOthers = (not: string, n: number, seed: string, from: string[]) => { const pool = [...new Set(from)].filter((x) => x !== not); const out: string[] = []; let h = hash(seed); while (out.length < n && pool.length) { const i = h % pool.length; out.push(pool.splice(i, 1)[0]); h = Math.imul(h ^ 0x9e3779b9, 16777619) >>> 0; } return out; };
  const questionsFor = (title: string, facts: { t: string; f: string }[], extra: number): Q[] => {
    const qs: Q[] = [];
    facts.forEach((x, i) => {
      const wrong = pickOthers(x.f, 3, title + x.t, allFacts.map((a) => a.f));
      qs.push([i < 2 ? "E" : i < facts.length - 1 ? "M" : "H", `Which of these correctly completes the sentence? "${x.t} …"`, x.f, wrong[0], wrong[1], wrong[2], `${x.t} ${x.f}.`]);
    });
    facts.slice(0, extra).forEach((x, i) => {
      const wrong = pickOthers(x.t, 3, "r" + title + x.t, allFacts.map((a) => a.t));
      qs.push([i === 0 ? "E" : "M", `Which of these ${x.f.startsWith("is ") || x.f.startsWith("are ") ? "is described" : "does the following"}: "… ${x.f}"?`, x.t, wrong[0], wrong[1], wrong[2], `${x.t} ${x.f}.`]);
    });
    return qs;
  };
  const byClass = new Map<string, Map<number, typeof mine>>();
  for (const r of mine) { const code = CODES[r[0] - 1]; if (!byClass.has(code)) byClass.set(code, new Map()); const m = byClass.get(code)!; (m.get(r[2]) ?? m.set(r[2], []).get(r[2])!).push(r); }
  const terms: any[] = [];
  for (const [classCode, m] of byClass) for (const [term, list] of [...m].sort((a, b) => a[0] - b[0])) {
    const seen = new Set<string>(), topics: any[] = [];
    for (const r of list.sort((a, b) => (parseInt(a[3], 10) || 0) - (parseInt(b[3], 10) || 0))) {
      const week = parseInt(r[3], 10) || topics.length + 1;
      if (seen.has(String(week))) continue; seen.add(String(week));
      const title = r[4], subs = String(r[5] ?? "").split(/;|,/).map((x) => x.trim()).filter(Boolean).slice(0, 6);
      const entry: Entry | undefined = GENERIC_RE.test(title) && !S.entries.some((e) => e.re.test(title) && !/revision|mock|exam|final|bece|ssce/i.test(title)) ? undefined : S.entries.find((e) => e.re.test(title)) ?? (GENERIC_RE.test(title) ? undefined : S.entries[hash(title) % S.entries.length]);
      let notes: string, examples: string, facts: { t: string; f: string }[], summary: string;
      if (!entry) {
        const start = hash(classCode + term + week) % allFacts.length; facts = [];
        for (let i = 0; i < 6; i++) facts.push(allFacts[(start + i * 7) % allFacts.length]);
        summary = `${GENERIC.title}: ${title}.`;
        notes = `## ${title}\n${GENERIC.note}\n\n## Key facts to remember\n${facts.map((x) => `- **${x.t}** ${x.f}.`).join("\n")}\n\n## How to revise\n1. Read the key facts aloud.\n2. Cover the answers and say them from memory.\n3. Practise the skills you have learnt, tool by tool, with care and safety.\n4. Ask your teacher about anything you do not understand.`;
        examples = `Choose one fact above and explain it to a classmate in your own words, then show a real example.`;
      } else {
        facts = entry.facts.map(([t, f]) => ({ t, f })); summary = entry.summary;
        notes = `## About this lesson\n${entry.intro}\n\n## Key facts\n${facts.map((x) => `- **${x.t}** ${x.f}.`).join("\n")}${entry.steps ? `\n\n## Steps to follow\n${entry.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}` : ""}\n\n## Remember\n- Work carefully and safely.\n- Keep your tools and your place neat.\n- Practise what you have learnt, then answer the questions.`;
        examples = entry.example;
      }
      topics.push({ week, title, subtopics: subs.length ? subs : [title], objectives: facts.slice(0, 3).map((x) => `Describe ${x.t.toLowerCase()}`).concat([`Apply what you learn in ${title.toLowerCase()}`]),
        lesson: { title, summary, notes, examples }, questions: questionsFor(title, facts, entry ? 4 : 4) });
    }
    terms.push({ classCode, term, topics });
  }
  const classes = [...byClass.keys()].sort((a, b) => CODES.indexOf(a) - CODES.indexOf(b));
  const pack = { code: S.code, name: S.subject.replace("Pre-Vocational", "Pre Vocational"), version: "1.0", classes, terms };
  // keep the readable name (with hyphen) for display; matching uses a normalised form
  pack.name = S.subject;
  writeFileSync(`${dir}/${S.dir}.ts`, `import type { SubjectPack } from "../types";\nexport const ${S.exp} = ${JSON.stringify(pack)} as unknown as SubjectPack;\n`);
  const nTopics = terms.reduce((n, t) => n + t.topics.length, 0), nQ = terms.reduce((n, t) => n + t.topics.reduce((m: number, x: any) => m + x.questions.length, 0), 0);
  const i = catalog.findIndex((c) => c.dir === `trade/${S.dir}`); const ent = { dir: `trade/${S.dir}`, exp: S.exp, code: S.code, name: S.subject, classes, topics: nTopics, qs: nQ };
  if (i >= 0) catalog[i] = ent; else catalog.push(ent);
  const line = `  "trade/${S.dir}:${S.exp}": () => import("./trade/${S.dir}").then((m) => m.${S.exp} as SubjectPack),\n`;
  if (!loaders.includes(`"trade/${S.dir}:${S.exp}"`)) loaders = loaders.replace(/\n};\s*$/, "\n" + line + "};\n");
  console.log(S.subject, classes.join(","), nTopics, "topics", nQ, "questions");
}
writeFileSync("src/content/packs/catalog.json", JSON.stringify(catalog));
writeFileSync("src/content/packs/loaders.ts", loaders);
