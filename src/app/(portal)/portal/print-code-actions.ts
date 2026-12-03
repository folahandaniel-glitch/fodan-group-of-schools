"use server";
import { revalidatePath } from "next/cache";
import { requireMe, requirePerm } from "@/lib/auth";
import { createPrintCodes, usePrintCode } from "@/lib/print-codes";
import { audit, clean, rateLimit } from "@/lib/security";

type State = { error?: string; ok?: string };

export async function makePrintCodes(_p: State, fd: FormData): Promise<State> {
  const me = await requirePerm("access_codes:manage");
  const note = clean(fd.get("note"), 200);
  const codes = await createPrintCodes(me.schoolId, Number(fd.get("count")), note, me.id);
  await audit({ actorId: me.id, action: "print_codes.created", entity: "study_print_codes", meta: { count: codes.length } });
  revalidatePath("/portal/access-codes");
  return { ok: `Copy these now, they are shown only once: ${codes.join("   ")}` };
}

export async function redeemPrintCode(code: string, item: string): Promise<{ ok: boolean; error?: string }> {
  const me = await requireMe();
  if (!(await rateLimit(`print-code:${me.id}`, 8, 600))) return { ok: false, error: "Too many tries. Please wait ten minutes." };
  const used = await usePrintCode(me.schoolId, String(code).slice(0, 40), me.id, String(item));
  return used ? { ok: true } : { ok: false, error: "That code is not valid, or it has already been used." };
}
