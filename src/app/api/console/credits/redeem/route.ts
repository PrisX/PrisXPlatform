import { redeemCreditCode } from "@/lib/codes";
import { ApiError } from "@/lib/errors";
import { consoleUserId, handle, json } from "../../shared";

/**
 * POST /api/console/credits/redeem: redeems an admin-issued credit promo code on /billing.
 * Each user may redeem a given code at most once.
 */
export async function POST(request: Request) {
  return handle(async () => {
    const userId = await consoleUserId();
    let body: { code?: unknown };
    try {
      body = (await request.json()) as { code?: unknown };
    } catch {
      throw new ApiError("invalid_request_error", "Send JSON with a `code` field.");
    }
    const raw = typeof body.code === "string" ? body.code : "";
    const result = await redeemCreditCode(userId, raw);
    return json({
      ok: true,
      code: result.code,
      amount_cents: result.amountCents,
      balance_cents: result.balanceCents,
    });
  });
}
