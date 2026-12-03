import { guard, json, fail } from "@/lib/chat-http";
import { search } from "@/lib/chat";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const me = await guard(req);
    return json({ results: await search(me, new URL(req.url).searchParams.get("q") ?? "") });
  } catch (e) { return fail(e); }
}
