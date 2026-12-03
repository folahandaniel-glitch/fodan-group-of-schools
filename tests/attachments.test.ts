import { describe, expect, it } from "vitest";
import sharp from "sharp";
import { zipSync, unzipSync, strToU8 } from "fflate";
import { PDFDocument, PDFName, PDFString } from "pdf-lib";
import { randomBytes } from "node:crypto";
import { prepareAttachment, psnr } from "@/lib/attachments";

const MB = 1024 * 1024;
const CT = '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"></Types>';

/** A real-looking .docx whose parts are stored uncompressed, so it is large but compresses well. */
function docx(extra: Record<string, Uint8Array> = {}, filler = 3 * MB) {
  const text = "<w:p><w:r><w:t>Scheme of work, week 1 to 13. </w:t></w:r></w:p>".repeat(Math.ceil(filler / 60));
  return Buffer.from(zipSync({ "[Content_Types].xml": [strToU8(CT), { level: 0 }], "word/document.xml": [strToU8(text), { level: 0 }], ...Object.fromEntries(Object.entries(extra).map(([k, v]) => [k, [v, { level: 0 }]])) }));
}

describe("2 MB attachment pipeline", () => {
  it("sends small valid files directly", async () => {
    const png = await sharp({ create: { width: 64, height: 64, channels: 3, background: "#1f3fa6" } }).png().toBuffer();
    const r = await prepareAttachment("logo.png", png);
    expect(r.ok && r.method).toMatch(/directly/);
  });

  it("refuses wrong types and disguised files", async () => {
    expect((await prepareAttachment("run.exe", Buffer.from("MZ"))).ok).toBe(false);
    const r = await prepareAttachment("photo.jpg", Buffer.from("%PDF-1.4 not a jpeg"));
    expect(r.ok).toBe(false);
    expect(!r.ok && r.stage).toBe("type");
  });

  it("compresses a large Office file losslessly and verifies every part", async () => {
    const input = docx();
    expect(input.length).toBeGreaterThan(2 * MB);
    const r = await prepareAttachment("Scheme.docx", input);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.finalSize).toBeLessThanOrEqual(2 * MB);
    const a = unzipSync(new Uint8Array(input)), b = unzipSync(new Uint8Array(r.data));
    for (const k of Object.keys(a)) expect(Buffer.compare(Buffer.from(a[k]), Buffer.from(b[k]))).toBe(0);
  });

  it("refuses an Office file that cannot reach 2 MB without losing content", async () => {
    const r = await prepareAttachment("Photos.pptx", docx({ "ppt/media/image1.bin": randomBytes(3 * MB) }, 1000));
    expect(r.ok).toBe(false);
    expect(!r.ok && r.stage).toBe("size");
    expect(!r.ok && r.error).toMatch(/without removing content/);
  });

  it("refuses macros and embedded programs", async () => {
    expect((await prepareAttachment("m.docx", docx({ "word/vbaProject.bin": randomBytes(10) }, 100))).ok).toBe(false);
    expect((await prepareAttachment("m.xlsx", docx({ "xl/embeddings/oleObject1.bin": randomBytes(10) }, 100))).ok).toBe(false);
  });

  it("optimises a large PNG losslessly (pixel-identical) without resizing", async () => {
    // Smooth gradient with a little texture: larger than 2 MB as an uncompressed-ish PNG, lossless WebP/PNG brings it under.
    const w = 1400, h = 1000, raw = Buffer.alloc(w * h * 3);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 3; raw[i] = (x * 255) / w; raw[i + 1] = (y * 255) / h; raw[i + 2] = ((x + y) % 7) * 20; }
    const big = await sharp(raw, { raw: { width: w, height: h, channels: 3 } }).png({ compressionLevel: 0 }).toBuffer();
    expect(big.length).toBeGreaterThan(2 * MB);
    const r = await prepareAttachment("chart.png", big);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.finalSize).toBeLessThanOrEqual(2 * MB);
    expect(r.method).toMatch(/pixel-identical/);
    const meta = await sharp(r.data).metadata();
    expect([meta.width, meta.height]).toEqual([w, h]);
  });

  it("refuses an image that cannot fit without visible quality loss", async () => {
    const w = 2000, h = 2000;
    const noise = await sharp(randomBytes(w * h * 3), { raw: { width: w, height: h, channels: 3 } }).png().toBuffer();
    const r = await prepareAttachment("noise.png", noise);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.stage).toBe("size");
  });

  it("refuses PDFs with JavaScript and keeps clean PDFs", async () => {
    const doc = await PDFDocument.create();
    doc.addPage();
    const clean = Buffer.from(await doc.save());
    expect((await prepareAttachment("notes.pdf", clean)).ok).toBe(true);
    const js = doc.context.obj({ Type: "Action", S: "JavaScript", JS: PDFString.of("app.alert(1)") });
    doc.catalog.set(PDFName.of("OpenAction"), doc.context.register(js));
    const bad = Buffer.from(await doc.save({ useObjectStreams: true }));
    const r = await prepareAttachment("trap.pdf", bad);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.stage).toBe("scan");
  });

  it("refuses an oversized PDF whose size comes from page images, without altering it", async () => {
    const doc = await PDFDocument.create();
    const jpg = await sharp(randomBytes(900 * 900 * 3), { raw: { width: 900, height: 900, channels: 3 } }).jpeg({ quality: 95 }).toBuffer();
    for (let i = 0; i < 3; i++) { const img = await doc.embedJpg(jpg); doc.addPage([600, 600]).drawImage(img, { x: 0, y: 0, width: 600, height: 600 }); }
    const big = Buffer.from(await doc.save());
    expect(big.length).toBeGreaterThan(2 * MB);
    const r = await prepareAttachment("scan.pdf", big);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/cannot be made smaller without lowering their quality/);
  });

  it("PSNR is infinite for identical rasters", () => {
    const a = new Uint8Array([1, 2, 3, 4]);
    expect(psnr(a, a)).toBe(Infinity);
    expect(psnr(a, new Uint8Array([1, 2, 3, 5]))).toBeGreaterThan(40);
  });
});
