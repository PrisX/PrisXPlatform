import "server-only";
import { and, desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { grantBetaOnce } from "./credits";
import { ApiError } from "./errors";
import { newId } from "./ids";

/*
 * Referral invite codes (unlock closed-beta access on /no-access) and credit promo codes
 * (grant credits on /billing). Every redemption is a single atomic PostgreSQL statement with
 * data-modifying CTEs so counters, balances, redemptions, ledger rows and audit events commit
 * together on Neon's HTTP driver without interactive transactions.
 */

type Rows<T> = { rows: T[] };

async function exec<T>(query: ReturnType<typeof sql>): Promise<T[]> {
  const result = (await db().execute(query)) as unknown as Rows<T>;
  return result.rows;
}

const CODE_RE = /^[A-Z0-9][A-Z0-9_-]{2,39}$/;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const MAX_PROMO_CENTS = 100_000; // $1,000.00 safety cap per code

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "-");
}

export function generateCode(prefix: "INV" | "CR"): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const chars = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
  return `${prefix}-${chars.slice(0, 4)}-${chars.slice(4, 8)}`;
}

export class CodeError extends Error {}

function parseCodeInput(raw: string | null | undefined, prefix: "INV" | "CR"): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return generateCode(prefix);
  const code = normalizeCode(trimmed);
  if (!CODE_RE.test(code)) {
    throw new CodeError("Code must be 3–40 characters using letters, digits, hyphens or underscores.");
  }
  return code;
}

function parseOptionalNote(raw: string | null | undefined): string | null {
  const note = (raw ?? "").trim().replace(/\s+/g, " ");
  if (!note) return null;
  if (note.length > 200) throw new CodeError("Keep the note under 200 characters.");
  return note;
}

function parseOptionalMaxUses(raw: string | number | null | undefined): number | null {
  if (raw == null || raw === "") return null;
  const n = typeof raw === "number" ? raw : Number(String(raw).trim());
  if (!Number.isInteger(n) || n < 1 || n > 1_000_000) {
    throw new CodeError("Max uses must be blank (unlimited) or a whole number from 1 to 1,000,000.");
  }
  return n;
}

function parseOptionalExpiry(raw: string | Date | null | undefined): Date | null {
  if (raw == null || raw === "") return null;
  const d = raw instanceof Date ? raw : new Date(String(raw).trim());
  if (Number.isNaN(d.getTime())) throw new CodeError("Expiration date is not valid.");
  if (d.getTime() <= Date.now()) throw new CodeError("Expiration date must be in the future.");
  return d;
}

export function parsePromoAmountCents(raw: string): number {
  const trimmed = raw.trim().replace(/^\$/, "");
  if (!/^\d+(?:\.\d{1,2})?$/.test(trimmed)) {
    throw new CodeError("Enter a positive dollar amount like 10 or 5.50.");
  }
  const [whole, frac = ""] = trimmed.split(".");
  const cents = Number(whole) * 100 + Number(frac.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents) || cents <= 0 || cents > MAX_PROMO_CENTS) {
    throw new CodeError("Credit amount must be between $0.01 and $1,000.00.");
  }
  return cents;
}

// ---------------------------------------------------------------- referral codes

export type ReferralRedeemResult = {
  code: string;
  betaGrantCents: number;
};

/**
 * Redeems a referral invite code for a signed-in user who doesn't yet have access.
 * Grants closed-beta access permanently (immune to Discord rechecks, still honors admin suspension)
 * and issues the one-time beta credit grant if not previously given.
 */
export async function redeemReferralCode(userId: string, rawCode: string): Promise<ReferralRedeemResult> {
  const code = normalizeCode(rawCode);
  if (!CODE_RE.test(code)) {
    throw new ApiError("invalid_request_error", "That invite code isn't valid. Check for typos and try again.");
  }

  const redemptionId = newId("refuse");
  const eventId = newId("evt");
  const rows = await exec<{ code: string }>(sql`
    WITH target_user AS (
      SELECT id FROM "user"
      WHERE id = ${userId} AND blocked_at IS NULL AND referral_code_id IS NULL
    ),
    c AS (
      UPDATE referral_code
      SET used_count = used_count + 1
      WHERE code = ${code}
        AND revoked_at IS NULL
        AND (expires_at IS NULL OR expires_at > now())
        AND (max_uses IS NULL OR used_count < max_uses)
        AND EXISTS (SELECT 1 FROM target_user)
      RETURNING id, code
    ),
    u AS (
      UPDATE "user"
      SET access_granted = true,
          access_checked_at = now(),
          access_reason = NULL,
          referral_code_id = c.id,
          referral_granted_at = now(),
          updated_at = now()
      FROM c
      WHERE "user".id = ${userId}
      RETURNING "user".id, c.id AS code_id, c.code
    ),
    r AS (
      INSERT INTO referral_redemption (id, code_id, user_id)
      SELECT ${redemptionId}, u.code_id, u.id
      FROM u
      RETURNING id
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${eventId}, NULL, 'referral_redeemed', u.id,
           jsonb_build_object('code_id', u.code_id, 'code', u.code)
    FROM u JOIN r ON true
    RETURNING detail->>'code' AS code
  `);

  if (rows.length) {
    const betaGrantCents = await grantBetaOnce(userId);
    return { code: rows[0].code, betaGrantCents };
  }

  // Explain cleanly why nothing was written.
  const [owner] = await db()
    .select({ blockedAt: schema.user.blockedAt, referralCodeId: schema.user.referralCodeId })
    .from(schema.user)
    .where(eq(schema.user.id, userId));
  if (!owner) throw new ApiError("authentication_error", "Sign in again to redeem an invite code.");
  if (owner.blockedAt) {
    throw new ApiError("permission_error", "Suspended accounts cannot redeem invite codes.");
  }
  if (owner.referralCodeId) {
    throw new ApiError("invalid_request_error", "Your account already has invite access.");
  }

  const [found] = await db()
    .select()
    .from(schema.referralCode)
    .where(eq(schema.referralCode.code, code));
  if (!found) throw new ApiError("invalid_request_error", "No invite code matches that text.");
  if (found.revokedAt) throw new ApiError("invalid_request_error", "That invite code is no longer active.");
  if (found.expiresAt && found.expiresAt.getTime() <= Date.now()) {
    throw new ApiError("invalid_request_error", "That invite code has expired.");
  }
  if (found.maxUses != null && found.usedCount >= found.maxUses) {
    throw new ApiError("invalid_request_error", "That invite code has reached its usage limit.");
  }
  throw new ApiError("invalid_request_error", "Could not redeem that invite code. Try again.");
}

export async function createReferralCode(
  actorId: string,
  input: { code?: string; maxUses?: string | number | null; expiresAt?: string | null; note?: string | null },
) {
  const code = parseCodeInput(input.code, "INV");
  const maxUses = parseOptionalMaxUses(input.maxUses);
  const expiresAt = parseOptionalExpiry(input.expiresAt);
  const note = parseOptionalNote(input.note);
  const id = newId("ref");

  const [existing] = await db()
    .select({ id: schema.referralCode.id })
    .from(schema.referralCode)
    .where(eq(schema.referralCode.code, code));
  if (existing) throw new CodeError(`Invite code "${code}" already exists.`);

  await exec(sql`
    WITH c AS (
      INSERT INTO referral_code (id, code, note, max_uses, expires_at, created_by_user_id)
      VALUES (${id}, ${code}, ${note}, ${maxUses}, ${expiresAt}, ${actorId})
      RETURNING id, code, max_uses, expires_at, note
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, 'referral_code_created', NULL,
           jsonb_build_object('code_id', c.id, 'code', c.code, 'max_uses', c.max_uses, 'expires_at', c.expires_at, 'note', c.note)
    FROM c
  `);
  return { id, code };
}

export async function setReferralCodeRevoked(actorId: string, codeId: string, revoke: boolean) {
  const action = revoke ? "referral_code_revoked" : "referral_code_restored";
  const rows = await exec<{ code: string }>(sql`
    WITH c AS (
      UPDATE referral_code
      SET revoked_at = ${revoke ? sql`now()` : sql`NULL`}
      WHERE id = ${codeId} AND ${revoke ? sql`revoked_at IS NULL` : sql`revoked_at IS NOT NULL`}
      RETURNING id, code
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, ${action}, NULL,
           jsonb_build_object('code_id', c.id, 'code', c.code)
    FROM c
    RETURNING detail->>'code' AS code
  `);
  if (!rows.length) {
    throw new CodeError(revoke ? "That invite code is already revoked or missing." : "That invite code isn't revoked.");
  }
  return rows[0].code;
}

export async function listReferralCodes(limit = 100) {
  return db()
    .select({
      id: schema.referralCode.id,
      code: schema.referralCode.code,
      note: schema.referralCode.note,
      maxUses: schema.referralCode.maxUses,
      usedCount: schema.referralCode.usedCount,
      expiresAt: schema.referralCode.expiresAt,
      revokedAt: schema.referralCode.revokedAt,
      createdAt: schema.referralCode.createdAt,
      creatorName: schema.user.name,
    })
    .from(schema.referralCode)
    .leftJoin(schema.user, eq(schema.user.id, schema.referralCode.createdByUserId))
    .orderBy(desc(schema.referralCode.createdAt))
    .limit(limit);
}

// ---------------------------------------------------------------- credit promo codes

export type CreditRedeemResult = {
  code: string;
  amountCents: number;
  balanceCents: number;
};

/**
 * Redeems a credit promo code for an active user on /billing (at most once per user per code).
 * Atomically increments used_count, credits user.balance_cents, inserts credit_ledger + redemption
 * + audit_event in a single SQL statement.
 */
export async function redeemCreditCode(userId: string, rawCode: string): Promise<CreditRedeemResult> {
  const code = normalizeCode(rawCode);
  if (!CODE_RE.test(code)) {
    throw new ApiError("invalid_request_error", "That code isn't valid. Check for typos and try again.");
  }

  const ledgerId = newId("led");
  const redemptionId = newId("creduse");
  const eventId = newId("evt");

  const rows = await exec<{ code: string; amount_cents: number; balance_after_cents: number }>(sql`
    WITH target_user AS (
      SELECT id FROM "user" WHERE id = ${userId} AND blocked_at IS NULL
    ),
    c AS (
      UPDATE credit_code
      SET used_count = used_count + 1
      WHERE code = ${code}
        AND revoked_at IS NULL
        AND (expires_at IS NULL OR expires_at > now())
        AND (max_uses IS NULL OR used_count < max_uses)
        AND EXISTS (SELECT 1 FROM target_user)
        AND NOT EXISTS (
          SELECT 1 FROM credit_code_redemption r
          WHERE r.code_id = credit_code.id AND r.user_id = ${userId}
        )
      RETURNING id, code, amount_cents
    ),
    u AS (
      UPDATE "user"
      SET balance_cents = "user".balance_cents + c.amount_cents, updated_at = now()
      FROM c
      WHERE "user".id = ${userId}
      RETURNING "user".id, "user".balance_cents, c.id AS code_id, c.code, c.amount_cents
    ),
    l AS (
      INSERT INTO credit_ledger (id, user_id, amount_cents, kind, note)
      SELECT ${ledgerId}, u.id, u.amount_cents, 'grant', 'Code: ' || u.code
      FROM u
      RETURNING id
    ),
    r AS (
      INSERT INTO credit_code_redemption (id, code_id, user_id, amount_cents, ledger_id)
      SELECT ${redemptionId}, u.code_id, u.id, u.amount_cents, l.id
      FROM u JOIN l ON true
      RETURNING id
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${eventId}, NULL, 'credit_code_redeemed', u.id,
           jsonb_build_object(
             'code_id', u.code_id,
             'code', u.code,
             'amount_cents', u.amount_cents,
             'balance_after_cents', u.balance_cents,
             'ledger_id', l.id
           )
    FROM u JOIN l ON true JOIN r ON true
    RETURNING
      detail->>'code' AS code,
      (detail->>'amount_cents')::int AS amount_cents,
      (detail->>'balance_after_cents')::int AS balance_after_cents
  `);

  if (rows.length) {
    return {
      code: rows[0].code,
      amountCents: Number(rows[0].amount_cents),
      balanceCents: Number(rows[0].balance_after_cents),
    };
  }

  // Nothing written: determine exact user-friendly reason.
  const [found] = await db()
    .select()
    .from(schema.creditCode)
    .where(eq(schema.creditCode.code, code));
  if (!found) throw new ApiError("invalid_request_error", "No credit code matches that text.");
  if (found.revokedAt) throw new ApiError("invalid_request_error", "That credit code is no longer active.");
  if (found.expiresAt && found.expiresAt.getTime() <= Date.now()) {
    throw new ApiError("invalid_request_error", "That credit code has expired.");
  }
  const [already] = await db()
    .select({ id: schema.creditCodeRedemption.id })
    .from(schema.creditCodeRedemption)
    .where(and(eq(schema.creditCodeRedemption.codeId, found.id), eq(schema.creditCodeRedemption.userId, userId)));
  if (already) throw new ApiError("invalid_request_error", "You've already redeemed this credit code.");
  if (found.maxUses != null && found.usedCount >= found.maxUses) {
    throw new ApiError("invalid_request_error", "That credit code has reached its usage limit.");
  }
  throw new ApiError("invalid_request_error", "Could not redeem that code. Try again.");
}

export async function createCreditCode(
  actorId: string,
  input: {
    code?: string;
    amount: string;
    maxUses?: string | number | null;
    expiresAt?: string | null;
    note?: string | null;
  },
) {
  const code = parseCodeInput(input.code, "CR");
  const amountCents = parsePromoAmountCents(input.amount);
  const maxUses = parseOptionalMaxUses(input.maxUses);
  const expiresAt = parseOptionalExpiry(input.expiresAt);
  const note = parseOptionalNote(input.note);
  const id = newId("crd");

  const [existing] = await db()
    .select({ id: schema.creditCode.id })
    .from(schema.creditCode)
    .where(eq(schema.creditCode.code, code));
  if (existing) throw new CodeError(`Credit code "${code}" already exists.`);

  await exec(sql`
    WITH c AS (
      INSERT INTO credit_code (id, code, amount_cents, note, max_uses, expires_at, created_by_user_id)
      VALUES (${id}, ${code}, ${amountCents}, ${note}, ${maxUses}, ${expiresAt}, ${actorId})
      RETURNING id, code, amount_cents, max_uses, expires_at, note
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, 'credit_code_created', NULL,
           jsonb_build_object(
             'code_id', c.id,
             'code', c.code,
             'amount_cents', c.amount_cents,
             'max_uses', c.max_uses,
             'expires_at', c.expires_at,
             'note', c.note
           )
    FROM c
  `);
  return { id, code, amountCents };
}

export async function setCreditCodeRevoked(actorId: string, codeId: string, revoke: boolean) {
  const action = revoke ? "credit_code_revoked" : "credit_code_restored";
  const rows = await exec<{ code: string }>(sql`
    WITH c AS (
      UPDATE credit_code
      SET revoked_at = ${revoke ? sql`now()` : sql`NULL`}
      WHERE id = ${codeId} AND ${revoke ? sql`revoked_at IS NULL` : sql`revoked_at IS NOT NULL`}
      RETURNING id, code
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, ${action}, NULL,
           jsonb_build_object('code_id', c.id, 'code', c.code)
    FROM c
    RETURNING detail->>'code' AS code
  `);
  if (!rows.length) {
    throw new CodeError(revoke ? "That credit code is already revoked or missing." : "That credit code isn't revoked.");
  }
  return rows[0].code;
}

export async function listCreditCodes(limit = 100) {
  return db()
    .select({
      id: schema.creditCode.id,
      code: schema.creditCode.code,
      amountCents: schema.creditCode.amountCents,
      note: schema.creditCode.note,
      maxUses: schema.creditCode.maxUses,
      usedCount: schema.creditCode.usedCount,
      expiresAt: schema.creditCode.expiresAt,
      revokedAt: schema.creditCode.revokedAt,
      createdAt: schema.creditCode.createdAt,
      creatorName: schema.user.name,
    })
    .from(schema.creditCode)
    .leftJoin(schema.user, eq(schema.user.id, schema.creditCode.createdByUserId))
    .orderBy(desc(schema.creditCode.createdAt))
    .limit(limit);
}
