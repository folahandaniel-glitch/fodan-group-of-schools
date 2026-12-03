import { guard, json, fail } from "@/lib/chat-http";
import { inbox, prepareFor } from "@/lib/chat";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const me = await guard(req);
    await prepareFor(me);
    return json(await inbox(me));
  } catch (e) { return fail(e); }
}
