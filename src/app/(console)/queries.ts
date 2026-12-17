import "server-only";
import { and, asc, eq, gte, sql } from "drizzle-orm";
import { db, schema } from "@/db";

/*
 * Read-only figures for the console's stat cards. Everything here is summed from the ledger and the
 * job table; nothing is estimated. Job statuses can lag the origin until a job is next read, so
 * pages call listJobs() (which syncs unfinished jobs) before these.
 */

const { creditLedger: ledger, chartJob: job } = schema;

const int = (expr: ReturnType<typeof sql>) => sql<number>`coalesce(${expr}, 0)::int`.mapWith(Number);

export type CreditSummary = {
  /** Grants plus adjustments, in cents: the whole quota this account has been given. */
  grantedCents: number;
  /** Charges minus refunds, in cents. */
  spentCents: number;
  refundedCents: number;
};

export async function creditSummary(userId: string): Promise<CreditSummary> {
  const [row] = await db()
    .select({
      granted: int(sql`sum(${ledger.amountCents}) filter (where ${ledger.kind} in ('grant', 'adjust', 'rlhf_reward'))`),
      charged: int(sql`-sum(${ledger.amountCents}) filter (where ${ledger.kind} = 'charge')`),
      refunded: int(sql`sum(${ledger.amountCents}) filter (where ${ledger.kind} = 'refund')`),
    })
    .from(ledger)
    .where(eq(ledger.userId, userId));
  return {
    grantedCents: row?.granted ?? 0,
    spentCents: (row?.charged ?? 0) - (row?.refunded ?? 0),
    refundedCents: row?.refunded ?? 0,
  };
}

export type JobSummary = {
  total: number;
  succeeded: number;
  active: number;
  failed: number;
  cancelled: number;
  /** Difficulties written across succeeded jobs. */
  difficulties: number;
  /** Seconds of audio across succeeded jobs. */
  audioSeconds: number;
};

export async function jobSummary(userId: string): Promise<JobSummary> {
  const [row] = await db()
    .select({
      total: int(sql`count(*)`),
      succeeded: int(sql`count(*) filter (where ${job.status} = 'succeeded')`),
      active: int(sql`count(*) filter (where ${job.status} in ('queued', 'running'))`),
      failed: int(sql`count(*) filter (where ${job.status} = 'failed')`),
      cancelled: int(sql`count(*) filter (where ${job.status} = 'cancelled')`),
      difficulties: int(sql`sum(jsonb_array_length(${job.charts})) filter (where ${job.status} = 'succeeded')`),
      audioSeconds: sql<number>`coalesce(sum(${job.durationSeconds}) filter (where ${job.status} = 'succeeded'), 0)::float8`.mapWith(Number),
    })
    .from(job)
    .where(eq(job.userId, userId));
  return {
    total: row?.total ?? 0,
    succeeded: row?.succeeded ?? 0,
    active: row?.active ?? 0,
    failed: row?.failed ?? 0,
    cancelled: row?.cancelled ?? 0,
    difficulties: row?.difficulties ?? 0,
    audioSeconds: row?.audioSeconds ?? 0,
  };
}

export type OverviewStats = { credits: CreditSummary; jobs: JobSummary };

type OverviewStatsRow = {
  granted: number;
  charged: number;
  refunded: number;
  total: number;
  succeeded: number;
  active: number;
  failed: number;
  cancelled: number;
  difficulties: number;
  audio_seconds: number;
};

/** Combined credit and job summary in a single round trip (used by the dashboard overview). */
export async function overviewStats(userId: string): Promise<OverviewStats> {
  const result = (await db().execute(sql`
    with l as (
      select
        coalesce(sum(amount_cents) filter (where kind in ('grant', 'adjust', 'rlhf_reward')), 0)::int as granted,
        coalesce(-sum(amount_cents) filter (where kind = 'charge'), 0)::int as charged,
        coalesce(sum(amount_cents) filter (where kind = 'refund'), 0)::int as refunded
      from credit_ledger
      where user_id = ${userId}
    ),
    j as (
      select
        coalesce(count(*), 0)::int as total,
        coalesce(count(*) filter (where status = 'succeeded'), 0)::int as succeeded,
        coalesce(count(*) filter (where status in ('queued', 'running')), 0)::int as active,
        coalesce(count(*) filter (where status = 'failed'), 0)::int as failed,
        coalesce(count(*) filter (where status = 'cancelled'), 0)::int as cancelled,
        coalesce(sum(jsonb_array_length(charts)) filter (where status = 'succeeded'), 0)::int as difficulties,
        coalesce(sum(duration_seconds) filter (where status = 'succeeded'), 0)::float8 as audio_seconds
      from chart_job
      where user_id = ${userId}
    )
    select l.granted, l.charged, l.refunded,
           j.total, j.succeeded, j.active, j.failed, j.cancelled, j.difficulties, j.audio_seconds
    from l, j
  `)) as unknown as { rows: OverviewStatsRow[] };
  const row = result.rows[0];
  const granted = Number(row?.granted ?? 0);
  const charged = Number(row?.charged ?? 0);
  const refunded = Number(row?.refunded ?? 0);
  return {
    credits: {
      grantedCents: granted,
      spentCents: charged - refunded,
      refundedCents: refunded,
    },
    jobs: {
      total: Number(row?.total ?? 0),
      succeeded: Number(row?.succeeded ?? 0),
      active: Number(row?.active ?? 0),
      failed: Number(row?.failed ?? 0),
      cancelled: Number(row?.cancelled ?? 0),
      difficulties: Number(row?.difficulties ?? 0),
      audioSeconds: Number(row?.audio_seconds ?? 0),
    },
  };
}

export type JobStamp = { at: string; status: string };

/**
 * When each job of the last `days` (+1, to cover any time zone) was created, oldest first. The
 * browser buckets these into its own local days, so the chart's days match the viewer's calendar.
 */
export async function recentJobStamps(userId: string, days: number): Promise<JobStamp[]> {
  const since = new Date(Date.now() - (days + 1) * 86_400_000);
  const rows = await db()
    .select({ at: job.createdAt, status: job.status })
    .from(job)
    .where(and(eq(job.userId, userId), gte(job.createdAt, since)))
    .orderBy(asc(job.createdAt))
    .limit(2000);
  return rows.map((r) => ({ at: r.at.toISOString(), status: r.status }));
}
