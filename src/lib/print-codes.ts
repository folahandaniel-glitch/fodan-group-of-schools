// Printing study material is paid for: the school gives a code, and each code works once.
import { createHash, randomInt } from "node:crypto";
import { sql } from "./db";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const hash = (code: string) => createHash("sha256").update(`print:${code.toUpperCase().replace(/[^A-Z0-9]/g, "")}`).digest("hex");
const four = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

export async function createPrintCodes(schoolId: string, quantity: number, note: string, by: string): Promise<string[]> {
  const count = Math.min(100, Math.max(1, Math.trunc(quantity) || 1));
  const codes = Array.from({ length: count }, () => `${four()}-${four()}`);
  for (const c of codes) await sql`INSERT INTO study_print_codes (school_id, code_hash, hint, note, created_by) VALUES (${schoolId}, ${hash(c)}, ${c.slice(-4)}, ${note.slice(0, 200)}, ${by})`;
  return codes;
}

/** Spends the code. The single UPDATE means it can never be used twice. */
export async function usePrintCode(schoolId: string, code: string, userId: string, item: string): Promise<boolean> {
  const rows = await sql`UPDATE study_print_codes SET used_at = now(), used_by = ${userId}, used_item = ${item.slice(0, 160)}
                         WHERE school_id = ${schoolId} AND code_hash = ${hash(code)} AND used_at IS NULL RETURNING id`;
  return rows.length === 1;
}

export async function listPrintCodes(schoolId: string) {
  return sql`SELECT id, hint, note, created_at, used_at, used_item FROM study_print_codes WHERE school_id = ${schoolId} ORDER BY created_at DESC LIMIT 100`;
}
