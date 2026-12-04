import { getSession } from "@/lib/auth";
import { redeemReferralCode } from "@/lib/codes";
import { ApiError } from "@/lib/errors";
import { handle, json } from "../../shared";

/**
 * POST /api/console/referral/redeem: unlocks closed-beta access with an admin-issued invite code.
 * Authenticated by session cookie ONLY (the caller does not pass the beta gate yet!).
 */
export async function POST(request: Request) {
  return handle(async () => {
    const session = await getSession();
    if (!session) {
      throw new ApiError("authentication_error", "Sign in with Discord first before redeeming an invite code.");
    }
    let body: { code?: unknown };
    try {
      body = (await request.json()) as { code?: unknown };
    } catch {
      throw new ApiError("invalid_request_error", "Send JSON with a `code` field.");
    }
    const raw = typeof body.code === "string" ? body.code : "";
    const result = await redeemReferralCode(session.user.id, raw);
    return json({
      ok: true,
      code: result.code,
      beta_grant_cents: result.betaGrantCents,
    });
  });
}
