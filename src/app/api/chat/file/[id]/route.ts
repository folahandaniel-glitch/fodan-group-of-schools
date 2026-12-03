import { guard, fail } from "@/lib/chat-http";
import { fileFor } from "@/lib/chat";

export const dynamic = "force-dynamic";

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const me = await guard(req);
    const f = await fileFor(me, (await ctx.params).id);
    if (!f) return new Response("Not found", { status: 404 });
    const inline = f.kind === "image" || f.kind === "audio" || (f.kind === "pdf" && new URL(req.url).searchParams.get("view") === "1");
    return new Response(new Uint8Array(f.data), {
      headers: {
        "content-type": f.mime,
        "content-length": String(f.size),
        "content-disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
        "cache-control": "private, max-age=3600",
        "x-content-type-options": "nosniff",
        // Browsers' PDF viewers do not run under a sandbox policy; PDFs were already checked for scripts on upload.
        ...(f.kind === "pdf" ? {} : { "content-security-policy": "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox" }),
      },
    });
  } catch (e) { return fail(e); }
}
