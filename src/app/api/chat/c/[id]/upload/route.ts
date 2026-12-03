import { guard, json, fail } from "@/lib/chat-http";
import { ChatError, access } from "@/lib/chat";
import { sendFile } from "@/lib/chat";
import { prepareAttachment } from "@/lib/attachments";

export const dynamic = "force-dynamic";
export const maxDuration = 60;
// Vercel accepts request bodies up to about 4.5 MB; larger originals are refused before they arrive.
const MAX_UPLOAD = 4_400_000;

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const me = await guard(req, true);
    const a = await access(me, (await ctx.params).id);
    const len = Number(req.headers.get("content-length") ?? 0);
    if (len > MAX_UPLOAD + 100_000) throw new ChatError("This file is too large to upload (over 4.4 MB). Files must end up at 2 MB or less.", 413);
    const fd = await req.formData();
    const file = fd.get("file");
    if (!(file instanceof File)) throw new ChatError("Choose a file.");
    if (file.size > MAX_UPLOAD) throw new ChatError("This file is too large to upload (over 4.4 MB). Files must end up at 2 MB or less.", 413);
    const voice = fd.get("voice") === "1";
    const p = await prepareAttachment(voice ? `voice-note.${(file.name.split(".").pop() || "webm").toLowerCase()}` : file.name, Buffer.from(await file.arrayBuffer()), { voiceNote: voice });
    if (!p.ok) throw new ChatError(p.error, 422);
    const duration = voice ? Math.max(0, Math.min(600, Math.round(Number(fd.get("duration")) || 0))) : null;
    const r = await sendFile(me, a, { data: p.data, name: p.name, mime: p.mime, kind: p.kind, size: p.finalSize, originalSize: p.originalSize, method: p.method, voice, duration }, String(fd.get("caption") ?? ""), fd.get("replyTo"));
    return json({ ...r, originalSize: p.originalSize, finalSize: p.finalSize, method: p.method, compressed: p.finalSize !== p.originalSize });
  } catch (e) { return fail(e); }
}
