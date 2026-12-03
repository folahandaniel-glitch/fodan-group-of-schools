import { guard, json, fail } from "@/lib/chat-http";
import { openDirect } from "@/lib/chat";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const me = await guard(req, true);
    const b = (await req.json().catch(() => ({}))) as { userId?: string };
    return json({ id: await openDirect(me, b.userId) });
  } catch (e) { return fail(e); }
}
