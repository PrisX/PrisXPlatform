/**
 * Parses an admin's credit adjustment, in dollars: "+5", "-2.50", "$3.1", "−1". Shared by the
 * adjust form's live preview (browser) and the server action, so both accept exactly the same input.
 */

export const MAX_ADJUST_CENTS = 100_00;

export type AmountResult = { ok: true; cents: number } | { ok: false; message: string };

export function parseAdjustAmount(raw: unknown): AmountResult {
  const text = (typeof raw === "string" ? raw : "")
    .trim()
    .replace(/^−/, "-")
    .replace(/^\$/, "")
    .replace(/^([+-])\s*\$?/, "$1");
  if (!text) return { ok: false, message: "Enter an amount in dollars." };
  const match = text.match(/^([+-]?)(\d{1,6})(?:\.(\d{1,2}))?$/);
  if (!match) return { ok: false, message: "Enter an amount in dollars, like 5, -2.50 or +10.00." };
  const cents = Number(match[2]) * 100 + Number((match[3] ?? "").padEnd(2, "0"));
  if (cents === 0) return { ok: false, message: "The amount can't be zero." };
  if (cents > MAX_ADJUST_CENTS) return { ok: false, message: "Adjustments are limited to $100.00 at a time." };
  return { ok: true, cents: match[1] === "-" ? -cents : cents };
}
