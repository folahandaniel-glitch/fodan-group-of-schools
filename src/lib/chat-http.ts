// Shared guard for the Messages API: signed in, 2FA passed where required, module switched on, same-origin writes.
import { getMe, type Me } from "./auth";
import { ready } from "./db";
import { ChatError, chatEnabled } from "./chat";

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
}

export async function guard(req: Request, write = false): Promise<Me> {
  await ready();
  const me = await getMe();
  if (!me || !me.mfaPassed || me.mustChange) throw new ChatError("Please sign in again.", 401);
  if (!(await chatEnabled()) && me.role !== "developer") throw new ChatError("Messages are switched off.", 403);
  if (write) {
    // Cookies are SameSite=Lax; this check also refuses any cross-site write.
    const origin = req.headers.get("origin");
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (!origin || !host || new URL(origin).host !== host) throw new ChatError("Request refused.", 403);
  }
  return me;
}

export function fail(e: unknown): Response {
  if (e instanceof ChatError) return json({ error: e.message }, e.status);
  console.error("[chat]", e);
  return json({ error: "Something went wrong. Please try again." }, 500);
}
