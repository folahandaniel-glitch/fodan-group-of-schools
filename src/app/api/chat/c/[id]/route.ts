import { guard, json, fail } from "@/lib/chat-http";
import { ChatError, access, deleteMessage, details, editMessage, forward, messages, pin, react, report, sendText, setMuted, typing } from "@/lib/chat";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: Request, ctx: Ctx) {
  try {
    const me = await guard(req);
    const a = await access(me, (await ctx.params).id);
    const u = new URL(req.url);
    const data = await messages(me, a, { after: u.searchParams.get("after"), before: u.searchParams.get("before") });
    return json(u.searchParams.get("info") === "1" ? { ...data, info: await details(me, a) } : data);
  } catch (e) { return fail(e); }
}

export async function POST(req: Request, ctx: Ctx) {
  try {
    const me = await guard(req, true);
    const a = await access(me, (await ctx.params).id);
    const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    switch (b.op) {
      case "send": return json(await sendText(me, a, { text: b.text, replyTo: b.replyTo }));
      case "edit": await editMessage(me, a, b.id, b.text); break;
      case "delete": await deleteMessage(me, a, b.id); break;
      case "react": await react(me, a, b.id, b.emoji); break;
      case "pin": await pin(me, a, b.id, b.on !== false); break;
      case "typing": await typing(me, a); break;
      case "forward": return json(await forward(me, a, b.id, b.to));
      case "report": await report(me, a, b.id, b.reason); break;
      case "mute": await setMuted(me, a, b.on !== false); break;
      default: throw new ChatError("Unknown action.");
    }
    return json({ ok: true });
  } catch (e) { return fail(e); }
}
