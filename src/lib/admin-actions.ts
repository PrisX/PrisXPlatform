import "server-only";
import { eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import type { ChartJob } from "@/db/schema";
import { checkAccess, type AccessResult } from "./access";
import { MAX_ADJUST_CENTS } from "./admin-amount";
import { ApiError } from "./errors";
import { newId } from "./ids";
import { cancelJob, isTerminal } from "./jobs";

/*
 * What an admin can do to an account or a job. Callers (the server actions under /admin) run
 * requireAdmin() first and pass the admin's user id as `actorId`. Every action writes one
 * audit_event row; wherever the change and its audit row must agree, they are one SQL statement
 * with data-modifying CTEs (Neon's HTTP driver has no interactive transactions).
 */

type Rows<T> = { rows: T[] };

async function exec<T>(query: ReturnType<typeof sql>): Promise<T[]> {
  const result = (await db().execute(query)) as unknown as Rows<T>;
  return result.rows;
}

export const MAX_REASON_LENGTH = 300;

export class AdminActionError extends Error {}

/** A required, trimmed reason. */
export function cleanReason(raw: unknown): string {
  const reason = (typeof raw === "string" ? raw : "").trim().replace(/\s+/g, " ");
  if (!reason) throw new AdminActionError("Give a reason. It's saved in the activity log.");
  if (reason.length > MAX_REASON_LENGTH) {
    throw new AdminActionError(`Keep the reason under ${MAX_REASON_LENGTH} characters.`);
  }
  return reason;
}

/**
 * Adds or removes credits. One statement: the balance (refused if it would go below zero), an
 * `adjust` ledger row noted "Admin: <reason>", and a `credits_adjusted` audit row.
 * Returns the new balance in cents.
 */
export async function adjustCredits(actorId: string, userId: string, cents: number, reason: string): Promise<number> {
  if (!Number.isInteger(cents) || cents === 0 || Math.abs(cents) > MAX_ADJUST_CENTS) {
    throw new AdminActionError("The amount must be non-zero and at most $100.00.");
  }
  const ledgerId = newId("led");
  const detail = JSON.stringify({ amount_cents: cents, reason, ledger_id: ledgerId });
  const rows = await exec<{ balance: number }>(sql`
    WITH u AS (
      UPDATE "user"
      SET balance_cents = balance_cents + ${cents}::int, updated_at = now()
      WHERE id = ${userId} AND balance_cents + ${cents}::int >= 0
      RETURNING id, balance_cents
    ),
    l AS (
      INSERT INTO credit_ledger (id, user_id, amount_cents, kind, note)
      SELECT ${ledgerId}, u.id, ${cents}::int, 'adjust', ${`Admin: ${reason}`}
      FROM u
      RETURNING user_id
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, 'credits_adjusted', l.user_id,
           ${detail}::jsonb || jsonb_build_object('balance_after_cents', u.balance_cents)
    FROM l JOIN u ON u.id = l.user_id
    RETURNING (detail->>'balance_after_cents')::int AS balance
  `);
  if (rows.length) return Number(rows[0].balance);

  const [owner] = await db()
    .select({ balance: schema.user.balanceCents })
    .from(schema.user)
    .where(eq(schema.user.id, userId));
  if (!owner) throw new AdminActionError("No user with that id.");
  throw new AdminActionError("That would take the balance below $0.00. Nothing was changed.");
}

/** Suspends an account: every request is refused from the next one on. Sessions are kept. */
export async function suspendUser(actorId: string, userId: string, reason: string): Promise<void> {
  if (actorId === userId) throw new AdminActionError("You can't suspend your own account.");
  const rows = await exec<{ id: string }>(sql`
    WITH u AS (
      UPDATE "user" SET blocked_at = now(), blocked_reason = ${reason}, updated_at = now()
      WHERE id = ${userId} AND blocked_at IS NULL
      RETURNING id
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, 'user_suspended', u.id, ${JSON.stringify({ reason })}::jsonb
    FROM u
    RETURNING id
  `);
  if (!rows.length) throw new AdminActionError("That account is already suspended, or doesn't exist.");
}

/** Lifts a suspension. The audit row keeps the suspension's reason next to this one. */
export async function unsuspendUser(actorId: string, userId: string, reason: string): Promise<void> {
  const rows = await exec<{ id: string }>(sql`
    WITH prev AS (
      SELECT id, blocked_at, blocked_reason FROM "user" WHERE id = ${userId} AND blocked_at IS NOT NULL
    ),
    u AS (
      UPDATE "user" SET blocked_at = NULL, blocked_reason = NULL, updated_at = now()
      FROM prev WHERE "user".id = prev.id
      RETURNING "user".id
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, 'user_unsuspended', u.id,
           ${JSON.stringify({ reason })}::jsonb
             || jsonb_build_object('suspended_reason', prev.blocked_reason, 'suspended_at', prev.blocked_at)
    FROM u JOIN prev ON prev.id = u.id
    RETURNING id
  `);
  if (!rows.length) throw new AdminActionError("That account isn't suspended.");
}

/** Revokes every active API key of a user. Returns how many were revoked (0 writes nothing). */
export async function revokeAllKeys(actorId: string, userId: string): Promise<number> {
  const rows = await exec<{ count: number }>(sql`
    WITH k AS (
      UPDATE api_key SET revoked_at = now()
      WHERE user_id = ${userId} AND revoked_at IS NULL
      RETURNING id, hint
    )
    INSERT INTO audit_event (id, actor_user_id, action, target_user_id, detail)
    SELECT ${newId("evt")}, ${actorId}, 'keys_revoked', ${userId},
           jsonb_build_object('count', count(*), 'keys', jsonb_agg(jsonb_build_object('id', k.id, 'hint', k.hint)))
    FROM k
    HAVING count(*) > 0
    RETURNING (detail->>'count')::int AS count
  `);
  return rows.length ? Number(rows[0].count) : 0;
}

/** Asks Discord again now, as at sign-in, and records that an admin asked. */
export async function recheckAccess(actorId: string, userId: string): Promise<AccessResult> {
  const result = await checkAccess(userId, { force: true, actorUserId: actorId });
  await db()
    .insert(schema.auditEvent)
    .values({
      id: newId("evt"),
      actorUserId: actorId,
      action: "access_rechecked",
      targetUserId: userId,
      detail: result.granted ? { result: "granted" } : { result: "refused", reason: result.reason },
    });
  return result;
}

/** Cancels a queued or running job as its owner would (refunded in full) and records it. */
export async function cancelJobAsAdmin(actorId: string, job: ChartJob): Promise<ChartJob> {
  if (isTerminal(job.status)) throw new AdminActionError(`The job has already ${job.status}.`);
  let after: ChartJob;
  try {
    after = await cancelJob(job.userId, job.id);
  } catch (error) {
    if (error instanceof ApiError) throw new AdminActionError(error.message);
    throw error;
  }
  await db()
    .insert(schema.auditEvent)
    .values({
      id: newId("evt"),
      actorUserId: actorId,
      action: "job_cancelled_by_admin",
      targetUserId: job.userId,
      targetJobId: job.id,
      detail: { status_before: job.status, status_after: after.status, refunded_cents: after.refundedCents },
    });
  return after;
}
