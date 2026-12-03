// Chat attachment pipeline: validate type and content, scan for active content, then make the file fit the 2 MB limit
// without losing anything. Order: (1) files of 2 MB or less go straight through after checks; (2) larger files are
// optimised losslessly first; (3) images may be re-encoded only if the result is measured to be visually identical
// (PSNR ≥ 40 dB, no resizing); (4) every output is re-opened and compared with the original; (5) anything still above
// 2 MB is refused with a clear reason. Nothing is ever cut, resized or silently degraded.
import { unzipSync, zipSync, type Zippable } from "fflate";
import { MAX_ATTACHMENT } from "./logic/chat-policy";

export type Kind = "image" | "pdf" | "word" | "excel" | "powerpoint" | "audio" | "text";
type TypeDef = { mime: string; kind: Kind; family: "image" | "pdf" | "ooxml" | "ole" | "audio" | "text" };

export const CHAT_TYPES: Record<string, TypeDef> = {
  jpg: { mime: "image/jpeg", kind: "image", family: "image" }, jpeg: { mime: "image/jpeg", kind: "image", family: "image" },
  png: { mime: "image/png", kind: "image", family: "image" }, webp: { mime: "image/webp", kind: "image", family: "image" },
  pdf: { mime: "application/pdf", kind: "pdf", family: "pdf" },
  docx: { mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", kind: "word", family: "ooxml" },
  xlsx: { mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", kind: "excel", family: "ooxml" },
  pptx: { mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation", kind: "powerpoint", family: "ooxml" },
  doc: { mime: "application/msword", kind: "word", family: "ole" }, xls: { mime: "application/vnd.ms-excel", kind: "excel", family: "ole" },
  ppt: { mime: "application/vnd.ms-powerpoint", kind: "powerpoint", family: "ole" },
  txt: { mime: "text/plain; charset=utf-8", kind: "text", family: "text" }, csv: { mime: "text/csv; charset=utf-8", kind: "text", family: "text" },
  webm: { mime: "audio/webm", kind: "audio", family: "audio" }, ogg: { mime: "audio/ogg", kind: "audio", family: "audio" },
  m4a: { mime: "audio/mp4", kind: "audio", family: "audio" }, mp3: { mime: "audio/mpeg", kind: "audio", family: "audio" },
};
export const ACCEPT = Object.keys(CHAT_TYPES).map((e) => "." + e).join(",");

export type Prepared =
  | { ok: true; data: Buffer; ext: string; mime: string; kind: Kind; originalSize: number; finalSize: number; method: string; name: string }
  | { ok: false; error: string; stage: "type" | "scan" | "size" | "integrity" };

const starts = (b: Buffer, sig: number[], at = 0) => sig.every((x, i) => b[at + i] === x);

function magicOk(b: Buffer, ext: string): boolean {
  switch (ext) {
    case "jpg": case "jpeg": return starts(b, [0xff, 0xd8, 0xff]);
    case "png": return starts(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    case "webp": return starts(b, [0x52, 0x49, 0x46, 0x46]) && b.subarray(8, 12).toString("latin1") === "WEBP";
    case "pdf": return b.subarray(0, 1024).toString("latin1").includes("%PDF-");
    case "docx": case "xlsx": case "pptx": return starts(b, [0x50, 0x4b, 0x03, 0x04]);
    case "doc": case "xls": case "ppt": return starts(b, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
    case "webm": return starts(b, [0x1a, 0x45, 0xdf, 0xa3]);
    case "ogg": return starts(b, [0x4f, 0x67, 0x67, 0x53]);
    case "m4a": return b.subarray(4, 8).toString("latin1") === "ftyp";
    case "mp3": return starts(b, [0x49, 0x44, 0x33]) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0);
    case "txt": case "csv": return true;
    default: return false;
  }
}

export function safeName(name: string, ext: string): string {
  const base = name.replace(/\.[^.]*$/, "").normalize("NFKC").replace(/[^\p{L}\p{N} ._()-]/gu, "_").replace(/\s+/g, " ").trim().slice(0, 100) || "file";
  return `${base}.${ext}`;
}

/** Office Open XML: refuse macros, embedded executables/OLE objects and remote templates; return the unpacked entries. */
function scanOoxml(b: Buffer): { entries: Record<string, Uint8Array> } | { error: string } {
  let entries: Record<string, Uint8Array>;
  try { entries = unzipSync(new Uint8Array(b)); } catch { return { error: "The document could not be opened. It may be damaged." }; }
  const names = Object.keys(entries);
  if (!names.includes("[Content_Types].xml")) return { error: "This is not a valid Office document." };
  if (names.some((n) => /vbaProject\.bin$|vbaData\.xml$|\/activeX\//i.test(n))) return { error: "Documents with macros or ActiveX controls are not allowed. Save it as a normal .docx, .xlsx or .pptx without macros." };
  if (names.some((n) => /\/embeddings\/.*\.(exe|dll|bat|cmd|js|vbs|ps1|scr|jar|msi|bin)$/i.test(n) || /oleObject\d*\.bin$/i.test(n))) return { error: "Documents with embedded programs or objects are not allowed." };
  const dec = new TextDecoder();
  for (const n of names) {
    if (!n.endsWith(".rels")) continue;
    const xml = dec.decode(entries[n]);
    if (/TargetMode="External"/i.test(xml) && /(attachedTemplate|oleObject|frame|subDocument)/i.test(xml)) return { error: "Documents that load content from the internet are not allowed." };
  }
  return { entries };
}

/** Legacy binary Office files: refuse macros. */
function scanOle(b: Buffer): string | null {
  const s = b.toString("latin1");
  const u16 = (w: string) => Buffer.from(w, "utf16le").toString("latin1");
  if (s.includes("_VBA_PROJECT") || s.includes(u16("_VBA_PROJECT")) || s.includes(u16("Macros")) || s.includes(u16("VBA"))) {
    return "Documents with macros are not allowed. Save it without macros, preferably as .docx, .xlsx or .pptx.";
  }
  return null;
}

const PDF_ACTIVE = ["JavaScript", "JS", "Launch", "EmbeddedFile", "EmbeddedFiles", "RichMedia", "XFA", "SubmitForm", "ImportData", "GoToE"];

/** PDF: parse every object (including those inside compressed object streams) and refuse active content. */
async function scanPdf(b: Buffer): Promise<{ pages: number } | { error: string }> {
  const { PDFDocument, PDFDict, PDFName } = await import("pdf-lib");
  let doc;
  try { doc = await PDFDocument.load(new Uint8Array(b), { ignoreEncryption: false, updateMetadata: false, throwOnInvalidObject: false }); }
  catch (e) { return { error: /encrypt/i.test(String(e)) ? "Password-protected PDFs cannot be checked and are not allowed." : "The PDF could not be opened. It may be damaged." }; }
  const keys = new Set(PDF_ACTIVE.map((k) => PDFName.of(k).toString()));
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    const inner = (obj as unknown as { dict?: unknown }).dict;
    const dict = obj instanceof PDFDict ? obj : inner instanceof PDFDict ? inner : null;
    if (!dict) continue;
    for (const k of dict.keys()) if (keys.has(k.toString())) return { error: "PDFs with scripts, attachments, launch actions or interactive forms that submit data are not allowed." };
    const s = dict.get(PDFName.of("S"));
    if (s && keys.has(s.toString())) return { error: "PDFs with scripts or launch actions are not allowed." };
  }
  return { pages: doc.getPageCount() };
}

function textOk(b: Buffer): boolean {
  if (b.includes(0)) return false;
  try { new TextDecoder("utf-8", { fatal: true }).decode(b); return true; } catch { return false; }
}

/** Peak signal-to-noise ratio between two decoded RGBA rasters of identical size. Infinity means pixel-identical. */
export function psnr(a: Uint8Array, b: Uint8Array): number {
  if (a.length !== b.length) return 0;
  let se = 0;
  for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; se += d * d; }
  if (se === 0) return Infinity;
  const mse = se / a.length;
  return 10 * Math.log10((255 * 255) / mse);
}

async function raw(buf: Buffer) {
  const sharp = (await import("sharp")).default;
  const { data, info } = await sharp(buf, { failOn: "error" }).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: new Uint8Array(data), w: info.width, h: info.height };
}

/** Images: lossless first, then visually lossless (measured), never resized. Metadata such as GPS location is removed. */
async function optimiseImage(buf: Buffer, ext: string): Promise<{ data: Buffer; ext: string; method: string } | { error: string }> {
  const sharp = (await import("sharp")).default;
  let ref;
  try { ref = await raw(buf); } catch { return { error: "The image could not be opened. It may be damaged." }; }
  if (ref.w * ref.h > 40_000_000) return { error: "The image is too large to process (over 40 megapixels)." };
  const tries: { label: string; ext: string; make: () => Promise<Buffer>; min: number }[] = [];
  if (ext === "png") {
    tries.push({ label: "lossless PNG recompression", ext: "png", min: Infinity, make: () => sharp(buf).rotate().png({ compressionLevel: 9, effort: 10, palette: false, adaptiveFiltering: true }).toBuffer() });
    tries.push({ label: "lossless WebP conversion", ext: "webp", min: Infinity, make: () => sharp(buf).rotate().webp({ lossless: true, effort: 6 }).toBuffer() });
  }
  if (ext === "jpg" || ext === "jpeg") {
    tries.push({ label: "visually lossless JPEG (quality 95)", ext: "jpg", min: 40, make: () => sharp(buf).rotate().jpeg({ quality: 95, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer() });
    tries.push({ label: "visually lossless JPEG (quality 90)", ext: "jpg", min: 40, make: () => sharp(buf).rotate().jpeg({ quality: 90, mozjpeg: true }).toBuffer() });
  }
  if (ext === "webp") {
    tries.push({ label: "lossless WebP recompression", ext: "webp", min: Infinity, make: () => sharp(buf).rotate().webp({ lossless: true, effort: 6 }).toBuffer() });
    tries.push({ label: "visually lossless WebP (quality 92)", ext: "webp", min: 40, make: () => sharp(buf).rotate().webp({ quality: 92, effort: 6 }).toBuffer() });
  }
  for (const t of tries) {
    let out: Buffer;
    try { out = await t.make(); } catch { continue; }
    if (out.length > MAX_ATTACHMENT) continue;
    // Verify: same size in pixels and measured quality at or above the threshold.
    const got = await raw(out).catch(() => null);
    if (!got || got.w !== ref.w || got.h !== ref.h) continue;
    const q = psnr(ref.data, got.data);
    if (q < t.min) continue;
    return { data: out, ext: t.ext, method: `${t.label}${q === Infinity ? ", pixel-identical" : `, PSNR ${q.toFixed(1)} dB`}` };
  }
  return { error: "This image is still larger than 2 MB after optimisation that keeps its full size and quality. Crop it or export it at a lower resolution, then try again." };
}

function sameEntries(a: Record<string, Uint8Array>, b: Record<string, Uint8Array>): boolean {
  const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
  if (ka.length !== kb.length || ka.some((k, i) => k !== kb[i])) return false;
  return ka.every((k) => a[k].length === b[k].length && Buffer.compare(Buffer.from(a[k]), Buffer.from(b[k])) === 0);
}

/** Office Open XML: repack every part at maximum Deflate. Each part is byte-for-byte identical after unpacking. */
function optimiseOoxml(entries: Record<string, Uint8Array>): { data: Buffer; method: string } | { error: string } {
  const z: Zippable = {};
  // [Content_Types].xml first, as Office expects.
  for (const k of ["[Content_Types].xml", ...Object.keys(entries).filter((n) => n !== "[Content_Types].xml")]) z[k] = [entries[k], { level: 9, mem: 12 }];
  const out = Buffer.from(zipSync(z));
  let back: Record<string, Uint8Array>;
  try { back = unzipSync(new Uint8Array(out)); } catch { return { error: "Optimisation could not be verified, so the file was not changed." }; }
  if (!sameEntries(entries, back)) return { error: "Optimisation could not be verified, so the file was not changed." };
  return { data: out, method: "lossless repacking (every part verified identical)" };
}

/** PDF: rewrite with compressed object streams. Page content is copied unchanged; page count is verified. */
async function optimisePdf(b: Buffer, pages: number): Promise<{ data: Buffer; method: string } | { error: string }> {
  const { PDFDocument } = await import("pdf-lib");
  try {
    const doc = await PDFDocument.load(new Uint8Array(b), { updateMetadata: false });
    const out = Buffer.from(await doc.save({ useObjectStreams: true, addDefaultPage: false, updateFieldAppearances: false }));
    const check = await PDFDocument.load(new Uint8Array(out), { updateMetadata: false });
    if (check.getPageCount() !== pages) return { error: "Optimisation could not be verified, so the file was not changed." };
    return { data: out, method: `lossless PDF restructuring (${pages} page${pages === 1 ? "" : "s"} verified)` };
  } catch {
    return { error: "This PDF could not be optimised safely." };
  }
}

/** Runs the whole pipeline. `name` is the original file name chosen by the user. */
export async function prepareAttachment(name: string, input: Buffer, opts: { voiceNote?: boolean } = {}): Promise<Prepared> {
  const ext = (name.split(".").pop() ?? "").toLowerCase();
  const t = CHAT_TYPES[ext];
  if (!t || (opts.voiceNote ? t.family !== "audio" : false)) return { ok: false, stage: "type", error: "This file type is not allowed. Allowed: PDF, Word, Excel, PowerPoint, JPEG, PNG, WebP, text/CSV and voice notes." };
  if (input.length === 0) return { ok: false, stage: "type", error: "The file is empty." };
  if (!magicOk(input, ext)) return { ok: false, stage: "type", error: "The file's content does not match its type. It may be renamed or damaged." };

  let ooxml: Record<string, Uint8Array> | null = null;
  let pdfPages = 0;
  if (t.family === "ooxml") { const s = scanOoxml(input); if ("error" in s) return { ok: false, stage: "scan", error: s.error }; ooxml = s.entries; }
  if (t.family === "ole") { const e = scanOle(input); if (e) return { ok: false, stage: "scan", error: e }; }
  if (t.family === "pdf") { const s = await scanPdf(input); if ("error" in s) return { ok: false, stage: "scan", error: s.error }; pdfPages = s.pages; }
  if (t.family === "text" && !textOk(input)) return { ok: false, stage: "type", error: "Text files must be plain UTF-8 text." };
  if (t.family === "image") {
    // Decode once even for small images, so a malformed or disguised file is refused.
    try { await raw(input); } catch { return { ok: false, stage: "type", error: "The image could not be opened. It may be damaged." }; }
  }

  const base = { originalSize: input.length, name: safeName(name, ext) };
  if (input.length <= MAX_ATTACHMENT) return { ok: true, data: input, ext, mime: t.mime, kind: t.kind, finalSize: input.length, method: "uploaded directly (2 MB or less)", ...base };

  const tooBig = (why: string): Prepared => ({ ok: false, stage: "size", error: why });
  if (t.family === "audio") return tooBig("Voice notes and audio must be 2 MB or less. Record a shorter message.");
  if (t.family === "text") return tooBig("Text files must be 2 MB or less.");
  if (t.family === "ole") return tooBig("Older Office files (.doc, .xls, .ppt) above 2 MB cannot be compressed without changing them. Save it as .docx, .xlsx or .pptx and try again.");

  if (t.family === "image") {
    const r = await optimiseImage(input, ext);
    if ("error" in r) return tooBig(r.error);
    const tt = CHAT_TYPES[r.ext];
    return { ok: true, data: r.data, ext: r.ext, mime: tt.mime, kind: tt.kind, finalSize: r.data.length, method: r.method, ...base, name: safeName(name, r.ext) };
  }
  if (t.family === "ooxml" && ooxml) {
    const r = optimiseOoxml(ooxml);
    if ("error" in r) return { ok: false, stage: "integrity", error: r.error };
    if (r.data.length > MAX_ATTACHMENT) return tooBig(`This document is ${(r.data.length / 1048576).toFixed(1)} MB even after lossless compression, so it cannot be sent without removing content. Reduce the pictures inside it (for example "Compress Pictures" in Office), or split it, then try again.`);
    return { ok: true, data: r.data, ext, mime: t.mime, kind: t.kind, finalSize: r.data.length, method: r.method, ...base };
  }
  if (t.family === "pdf") {
    const r = await optimisePdf(input, pdfPages);
    if ("error" in r) return { ok: false, stage: "integrity", error: r.error };
    if (r.data.length > MAX_ATTACHMENT) return tooBig(`This PDF is ${(r.data.length / 1048576).toFixed(1)} MB even after lossless optimisation. Scanned pages and large pictures cannot be made smaller without lowering their quality, so the file was not sent. Save a smaller PDF (for example "Reduce file size") or split it, then try again.`);
    return { ok: true, data: r.data, ext, mime: t.mime, kind: t.kind, finalSize: r.data.length, method: r.method, ...base };
  }
  return tooBig("This file is larger than 2 MB.");
}
