import "server-only";
import { desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import type { ChartSpec } from "@/db/schema";
import { BETA_GRANT_CENTS, MAX_ACTIVE_JOBS_PER_USER } from "./config";
import { newId } from "./ids";

/*
 * Every balance change is one SQL statement with data-modifying CTEs, so the balance, the ledger
 * row and (for charges) the job row change together or not at all. Neon's HTTP driver has no
 * interactive transactions, and a single statement does not need one.
 */

type Rows<T> = { rows: T[] };

async function exec<T>(query: ReturnType<typeof sql>): Promise<T[]> {
  const result = (await db().execute(query)) as unknown as Rows<T>;
  return result.rows;
}

/** Gives the one-time beta grant if this user has never had it. Returns the cents granted (0 if not). */
export async function grantBetaOnce(userId: string): Promise<number> {
  const rows = await exec<{ id: string }>(sql`
    WITH u AS (
      UPDATE "user"
      SET balance_cents = balance_cents + ${BETA_GRANT_CENTS}, granted_at = now(), updated_at = now()
      WHERE id = ${userId} AND granted_at IS NULL
      RETURNING id
    )
    INSERT INTO credit_ledger (id, user_id, amount_cents, kind, note)
    SELECT ${newId("led")}, u.id, ${BETA_GRANT_CENTS}, 'grant', 'Closed beta grant'
    FROM u
    RETURNING id
  `);
  return rows.length ? BETA_GRANT_CENTS : 0;
}

export type NewJob = {
  id: string;
  userId: string;
  apiKeyId: string | null;
  model: string;
  rerank: string;
  title: string;
  artist: string | null;
  filename: string;
  audioBytes: number;
  durationSeconds: number;
  charts: ChartSpec[];
  controls: Record<string, number | string> | null;
  seed: number | null;
  costCents: number;
};

export type ChargeOutcome = "ok" | "insufficient_credits" | "too_many_active_jobs";

/**
 * Creates the job row and takes its cost from the balance in one statement. Nothing is written
 * unless the balance covers the cost and the user is under the active-job limit.
 */
export async function createChargedJob(job: NewJob): Promise<ChargeOutcome> {
  const controlsJson = job.controls ? JSON.stringify(job.controls) : null;
  const rows = await exec<{ id: string }>(sql`
    WITH u AS (
      UPDATE "user"
      SET balance_cents = balance_cents - ${job.costCents}, updated_at = now()
      WHERE id = ${job.userId}
        AND balance_cents >= ${job.costCents}
        AND (SELECT count(*) FROM chart_job
             WHERE user_id = ${job.userId} AND status IN ('queued', 'running')) < ${MAX_ACTIVE_JOBS_PER_USER}
      RETURNING id
    ),
    j AS (
      INSERT INTO chart_job (id, user_id, api_key_id, status, model, rerank, title, artist, filename,
                             audio_bytes, duration_seconds, charts, controls, seed, cost_cents)
      SELECT ${job.id}, u.id, ${job.apiKeyId}, 'queued', ${job.model}, ${job.rerank}, ${job.title},
             ${job.artist}, ${job.filename}, ${job.audioBytes}, ${job.durationSeconds},
             ${JSON.stringify(job.charts)}::jsonb, ${controlsJson}::jsonb, ${job.seed}, ${job.costCents}
      FROM u
      RETURNING id, user_id
    )
    INSERT INTO credit_ledger (id, user_id, amount_cents, kind, job_id, note)
    SELECT ${newId("led")}, j.user_id, ${-job.costCents}, 'charge', j.id, ${`Chart: ${job.title}`}
    FROM j
    RETURNING id
  `);
  if (rows.length) return "ok";

  // Nothing written: find out which condition failed, for the error message.
  const [owner] = await db()
    .select({ balance: schema.user.balanceCents })
    .from(schema.user)
    .where(eq(schema.user.id, job.userId));
  if (!owner || owner.balance < job.costCents) return "insufficient_credits";
  return "too_many_active_jobs";
}

/**
 * Returns a job's full cost to its owner. Idempotent: refunds only once per job, however many
 * times it is called (refunded_cents goes from 0 to cost_cents in the same statement).
 */
export async function refundJob(jobId: string, note: string): Promise<number> {
  const rows = await exec<{ amount: number }>(sql`
    WITH j AS (
      UPDATE chart_job SET refunded_cents = cost_cents
      WHERE id = ${jobId} AND refunded_cents = 0 AND cost_cents > 0
      RETURNING id, user_id, cost_cents
    ),
    u AS (
      UPDATE "user" SET balance_cents = "user".balance_cents + j.cost_cents, updated_at = now()
      FROM j WHERE "user".id = j.user_id
      RETURNING "user".id AS user_id, j.id AS job_id, j.cost_cents
    )
    INSERT INTO credit_ledger (id, user_id, amount_cents, kind, job_id, note)
    SELECT ${newId("led")}, u.user_id, u.cost_cents, 'refund', u.job_id, ${note}
    FROM u
    RETURNING amount_cents AS amount
  `);
  return rows[0]?.amount ?? 0;
}

export async function getBalanceCents(userId: string): Promise<number> {
  const [row] = await db()
    .select({ balance: schema.user.balanceCents })
    .from(schema.user)
    .where(eq(schema.user.id, userId));
  return row?.balance ?? 0;
}

export async function listLedger(userId: string, limit = 50) {
  return db()
    .select()
    .from(schema.creditLedger)
    .where(eq(schema.creditLedger.userId, userId))
    .orderBy(desc(schema.creditLedger.createdAt))
    .limit(limit);
}
