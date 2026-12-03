import { guard, json, fail } from "@/lib/chat-http";
import { directory } from "@/lib/chat";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const me = await guard(req);
    return json({ people: await directory(me, (new URL(req.url).searchParams.get("q") ?? "").trim()) });
  } catch (e) { return fail(e); }
}
