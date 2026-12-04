// Content rules for chat and the discussion forum. Pure functions: no database, so they are unit-tested.
// The platform exists for school work. Messages that carry foul language, insults, romantic or sexual
// advances, or try to move people off the platform (phone numbers, e-mail, links, other apps) are refused
// before they are stored, and the attempt is logged for the Developer and assigned moderators.

export type ModerationCategory = "profanity" | "insult" | "inappropriate" | "contact" | "link";
export type ModerationResult = { ok: true } | { ok: false; category: ModerationCategory; reason: string; match: string };
export type ModerationConfig = { extraBlocked?: string[]; allowed?: string[]; allowedDomains?: string[] };

const PROFANITY = [
  "fuck", "fucking", "fucker", "fucked", "motherfucker", "fck", "fuk", "shit", "shitty", "bullshit", "bitch", "bitches", "bastard", "asshole", "arsehole",
  "dick", "dickhead", "pussy", "cunt", "whore", "slut", "wanker", "twat", "bollocks", "nigga", "nigger", "retard", "jackass", "dumbass", "goddamn",
  // Nigerian Pidgin and Yoruba insults and slurs commonly used online.
  "ashawo", "werey", "oloshi", "olodo", "mumu", "didirin", "omo ale", "oponu", "agbaya", "olosho",
];
const INSULTS = ["idiot", "idiots", "moron", "imbecile", "stupid", "fool", "fools", "dullard", "shut up", "get lost", "go to hell", "your papa", "your mama", "shege"];
// Words that are also ordinary Yoruba/English words in context are only matched as whole words (see wordRe).
const INAPPROPRIATE = [
  "i love you", "love you", "luv u", "love u", "my love", "babe", "baby girl", "sweetheart", "sweetie", "darling", "my baby",
  "sexy", "have sex", "nude", "nudes", "nude picture", "boobs", "kiss me", "kiss you", "hug me", "date me", "go out with me", "be my girlfriend",
  "be my boyfriend", "my girlfriend", "my boyfriend", "i miss you", "you are beautiful", "you look beautiful", "you are pretty",
  "you look pretty", "you are handsome", "you look handsome", "you are cute", "hot girl", "hot boy", "your body", "send pic", "send your pic", "send me your picture",
  "come to my house", "come to my place", "meet me alone", "visit me alone", "our secret", "keep it secret", "don't tell anyone", "dont tell anyone", "do not tell anyone",
  "between us alone", "turn me on", "horny", "crush on you", "marry me", "wanna smash",
];
const CONTACT_PHRASES = [
  "whatsapp", "whats app", "watsapp", "wassap", "telegram", "signal app", "snapchat", "snap me", "instagram", "tiktok", "facebook", "messenger", "twitter",
  "my number", "my line", "my digits", "call me on", "call me at", "text me", "sms me", "dm me", "chat me", "chat me up", "add me on", "reach me on", "find me on",
  "my handle", "my ig", "my email", "my mail", "inbox me", "phone number", "send your number", "send me your number", "give me your number", "drop your number",
];
const DIGIT_WORDS: Record<string, string> = { zero: "0", oh: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9" };

/** Lower-case, undo common disguises (l33t, spacing, repeated letters) for detection only; the stored text is never altered. */
export function normalise(text: string): string {
  const leet: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i" };
  return text
    .toLowerCase()
    .normalize("NFKD").replace(/[̀-ͯ]/g, "")
    // Symbols only count as letters inside a word ("sh1t", "b!tch", "$hit"), so "stupid!" stays "stupid".
    .replace(/(?<=[a-z])[013457@$!](?=[a-z])|(?<![a-z0-9])[@$](?=[a-z])/g, (c) => leet[c] ?? c)
    .replace(/([a-z])\1{2,}/g, "$1")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Letters only, so "f.u.c.k" and "f u c k" become "fuck". */
const squash = (s: string) => s.replace(/[^a-z]/g, "");

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordRe = (w: string) => new RegExp(`(?:^|[^a-z])${esc(w).replace(/ /g, "\\s+")}(?:$|[^a-z])`);

function findWord(norm: string, words: string[], allowed: Set<string>): string | null {
  for (const w of words) {
    const lw = w.toLowerCase();
    if (allowed.has(lw)) continue;
    if (wordRe(lw).test(norm)) return w;
  }
  return null;
}

/** Spaced-out obfuscation ("f u c k", "s.h.i.t"): only single letters separated by spaces/punctuation are joined, never ordinary words. */
function findSpelledOut(raw: string, words: string[], allowed: Set<string>): string | null {
  const runs = raw.toLowerCase().match(/(?:\b[a-z]\b[\s._\-*]*){3,}/g) ?? [];
  for (const run of runs) {
    const joined = squash(run);
    for (const w of words) {
      const sw = squash(w.toLowerCase());
      if (sw.length >= 4 && !allowed.has(w) && joined.includes(sw)) return w;
    }
  }
  return null;
}

/** Phone numbers in digits, with separators, with +234, or spelled out ("zero eight zero ..."). Seven or more digits in a row count. */
export function findPhone(text: string): string | null {
  // Dates, times and money are not phone numbers: remove them before looking.
  const t = text.toLowerCase()
    .replace(/\b\d{4}[-/.]\d{1,2}[-/.]\d{1,2}\b|\b\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}\b/g, " ")
    .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, " ")
    // The naira "N" only counts on its own ("N5,000"), never as the last letter of a word ("call me on 080...").
    .replace(/(?:₦|(?<![a-z])ngn|(?<![a-z])n|\$|£)\s?\d[\d,]*(?:\.\d+)?/g, " ")
    .replace(/\b\d{1,3}(?:,\d{3})+(?:\.\d+)?\b/g, " ");
  const nigerian = t.match(/(?:\+?\s?234[\s\-.]*|\b0)[789][01](?:[\s\-.]*\d){8}\b/);
  if (nigerian) return nigerian[0].trim();
  const digitRun = t.match(/\+?\d(?:[\s\-().]?\d){9,}/);
  if (digitRun) return digitRun[0].trim();
  const words = t.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  let run = 0;
  let start = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (DIGIT_WORDS[w] !== undefined || /^\d+$/.test(w)) {
      if (run === 0) start = i;
      run += /^\d+$/.test(w) ? w.length : 1;
      if (run >= 7) return words.slice(start, i + 1).join(" ");
    } else run = 0;
  }
  return null;
}

export function findEmail(text: string): string | null {
  const m = text.match(/[a-z0-9._%+-]+\s*(?:@|\(at\)|\[at\]|\sat\s)\s*[a-z0-9.-]+\s*(?:\.|\(dot\)|\[dot\]|\sdot\s)\s*[a-z]{2,}/i);
  return m ? m[0] : null;
}

/** Links of any kind (http, www., bare domains, wa.me, t.me). Domains in the allow-list (and their subdomains) pass. */
export function findLink(text: string, allowedDomains: string[] = []): string | null {
  const re = /\b((?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|ng|edu|gov|io|me|ly|co|uk|info|biz|app|link|xyz|online|site|gl|gle|be|to|us|tv|cc)(?:\/[^\s]*)?)/gi;
  for (const m of text.matchAll(re)) {
    const raw = m[1];
    if (/^\d+(\.\d+)+$/.test(raw)) continue;
    let host = raw.replace(/^https?:\/\//i, "").split(/[/?#]/)[0].toLowerCase().replace(/^www\./, "");
    host = host.replace(/\.$/, "");
    const ok = allowedDomains.some((d) => { const dd = d.toLowerCase().replace(/^www\./, ""); return host === dd || host.endsWith("." + dd); });
    if (!ok) return raw;
  }
  return null;
}

/** Checks one message. The first rule that matches wins; the reason is shown to the sender. */
export function moderate(text: string, cfg: ModerationConfig = {}): ModerationResult {
  const allowed = new Set((cfg.allowed ?? []).map((w) => w.toLowerCase().trim()).filter(Boolean));
  const extra = (cfg.extraBlocked ?? []).map((w) => w.toLowerCase().trim()).filter(Boolean);
  const norm = normalise(text);

  const prof = findWord(norm, [...PROFANITY, ...extra], allowed) ?? findSpelledOut(text, PROFANITY.filter((w) => w.length >= 4), allowed);
  if (prof) return { ok: false, category: "profanity", match: prof, reason: "Foul or abusive language is not allowed on this platform." };
  const ins = findWord(norm, INSULTS, allowed);
  if (ins) return { ok: false, category: "insult", match: ins, reason: "Insulting or disrespectful language is not allowed. Please rephrase politely." };
  const inap = findWord(norm, INAPPROPRIATE, allowed);
  if (inap) return { ok: false, category: "inappropriate", match: inap, reason: "Romantic, flirtatious or personal advances are not allowed. This platform is for school matters only." };
  const phone = findPhone(text);
  if (phone) return { ok: false, category: "contact", match: phone, reason: "Sharing phone numbers is not allowed. Keep school conversations on this platform." };
  const email = findEmail(text);
  if (email) return { ok: false, category: "contact", match: email, reason: "Sharing e-mail addresses is not allowed. Keep school conversations on this platform." };
  const phrase = findWord(norm, CONTACT_PHRASES, allowed);
  if (phrase) return { ok: false, category: "contact", match: phrase, reason: "Moving conversations to other apps or swapping contact details is not allowed." };
  const link = findLink(text, cfg.allowedDomains ?? []);
  if (link) return { ok: false, category: "link", match: link, reason: "Links to outside websites are not allowed here. Ask an administrator if a website should be approved." };
  return { ok: true };
}

/** File names are text too: a document called "call me 0803..." is refused the same way. */
export function moderateFileName(name: string, cfg: ModerationConfig = {}): ModerationResult {
  return moderate(name.replace(/\.[a-z0-9]{1,5}$/i, "").replace(/[_-]+/g, " "), cfg);
}
