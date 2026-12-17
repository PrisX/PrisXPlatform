import "server-only";
import { and, count, desc, eq, gte, ilike, inArray, isNotNull, or, sql, type SQL } from "drizzle-orm";
import { db, schema } from "@/db";
import type { ChartJob } from "@/db/schema";
import { isTerminal, syncJob } from "@/lib/jobs";

/*
 * Read-only queries for the admin area. Every figure is counted or summed from the tables; nothing
 * is estimated. Callers run requireAdmin() first.
 */

const { user, session, chartJob: job, creditLedger: ledger, apiKey } = schema;

const int = (expr: SQL) => sql<number>`coalesce(${expr}, 0)::int`.mapWith(Number);

/** `%q%` for ILIKE, with the pattern characters in q taken literally. */
const like = (q: string) => `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

// Correlated subqueries are written with explicit aliases: interpolated drizzle columns can render
// unqualified ("id"), which would bind to the subquery's own table instead of the outer "user".
const discordIdSql = sql<string | null>`(
  select da.account_id from account da
  where da.user_id = "user"."id" and da.provider_id = 'discord'
  limit 1
)`;

const lastSeenSql = sql<Date | null>`(select max(ls.updated_at) from session ls where ls.user_id = "user"."id")`.mapWith(
  session.updatedAt,
);

/** Matches a user by name or email (substring), or by exact Discord id or platform user id. */
function userMatch(q: string): SQL {
  return or(
    ilike(user.name, like(q)),
    ilike(user.email, like(q)),
    eq(user.id, q),
    sql`exists (select 1 from account da where da.user_id = "user"."id"
                and da.provider_id = 'discord' and da.account_id = ${q})`,
  )!;
}

// ---------------------------------------------------------------- overview

export type Overview = {
  users: { total: number; seen24h: number; suspended: number };
  jobs: { total: number; succeeded: number; failed: number; active: number; cancelled: number; audioSeconds: number; difficulties: number };
  credits: { grantedCents: number; spentCents: number; refundedCents: number; outstandingCents: number };
};

export async function overview(): Promise<Overview> {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const [[users], [seen], [jobs], [credits]] = await Promise.all([
    db()
      .select({
        total: int(sql`count(*)`),
        suspended: int(sql`count(*) filter (where ${user.blockedAt} is not null)`),
        outstanding: int(sql`sum(${user.balanceCents})`),
      })
      .from(user),
    db()
      .select({ n: int(sql`count(distinct ${session.userId})`) })
      .from(session)
      .where(gte(session.updatedAt, since)),
    db()
      .select({
        total: int(sql`count(*)`),
        succeeded: int(sql`count(*) filter (where ${job.status} = 'succeeded')`),
        failed: int(sql`count(*) filter (where ${job.status} = 'failed')`),
        active: int(sql`count(*) filter (where ${job.status} in ('queued', 'running'))`),
        cancelled: int(sql`count(*) filter (where ${job.status} = 'cancelled')`),
        difficulties: int(sql`sum(jsonb_array_length(${job.charts})) filter (where ${job.status} = 'succeeded')`),
        audioSeconds: sql<number>`coalesce(sum(${job.durationSeconds}) filter (where ${job.status} = 'succeeded'), 0)::float8`.mapWith(Number),
      })
      .from(job),
    db()
      .select({
        granted: int(sql`sum(${ledger.amountCents}) filter (where ${ledger.kind} in ('grant', 'adjust', 'rlhf_reward'))`),
        charged: int(sql`-sum(${ledger.amountCents}) filter (where ${ledger.kind} = 'charge')`),
        refunded: int(sql`sum(${ledger.amountCents}) filter (where ${ledger.kind} = 'refund')`),
      })
      .from(ledger),
  ]);
  return {
    users: { total: users?.total ?? 0, seen24h: seen?.n ?? 0, suspended: users?.suspended ?? 0 },
    jobs: {
      total: jobs?.total ?? 0,
      succeeded: jobs?.succeeded ?? 0,
      failed: jobs?.failed ?? 0,
      active: jobs?.active ?? 0,
      cancelled: jobs?.cancelled ?? 0,
      audioSeconds: jobs?.audioSeconds ?? 0,
      difficulties: jobs?.difficulties ?? 0,
    },
    credits: {
      grantedCents: credits?.granted ?? 0,
      spentCents: (credits?.charged ?? 0) - (credits?.refunded ?? 0),
      refundedCents: credits?.refunded ?? 0,
      outstandingCents: users?.outstanding ?? 0,
    },
  };
}

// ---------------------------------------------------------------- users

export const USERS_PAGE = 50;

export type UserRow = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  createdAt: Date;
  balanceCents: number;
  accessGranted: boolean;
  accessReason: string | null;
  accessCheckedAt: Date | null;
  blockedAt: Date | null;
  discordId: string | null;
  charts: number;
  lastSeen: Date | null;
};

export async function listUsers({ q, page }: { q?: string; page: number }) {
  const rows = await db()
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      createdAt: user.createdAt,
      balanceCents: user.balanceCents,
      accessGranted: user.accessGranted,
      accessReason: user.accessReason,
      accessCheckedAt: user.accessCheckedAt,
      blockedAt: user.blockedAt,
      discordId: discordIdSql,
      charts: int(sql`(select count(*) from ${job} where ${job.userId} = ${user.id})`),
      lastSeen: lastSeenSql,
    })
    .from(user)
    .where(q ? userMatch(q) : undefined)
    .orderBy(desc(user.createdAt))
    .limit(USERS_PAGE + 1)
    .offset(page * USERS_PAGE);
  return { rows: rows.slice(0, USERS_PAGE) as UserRow[], hasMore: rows.length > USERS_PAGE };
}

/** Platform user ids whose name, email, Discord id or id matches (for the activity filter). */
export async function findUserIds(q: string, limit = 25): Promise<string[]> {
  const rows = await db().select({ id: user.id }).from(user).where(userMatch(q)).limit(limit);
  return rows.map((r) => r.id);
}

export async function getUserDetail(id: string) {
  const [row] = await db()
    .select({ user, discordId: discordIdSql, lastSeen: lastSeenSql })
    .from(user)
    .where(eq(user.id, id));
  if (!row) return null;
  const [sessions] = await db()
    .select({ n: count() })
    .from(session)
    .where(and(eq(session.userId, id), gte(session.expiresAt, new Date())));
  return { ...row.user, discordId: row.discordId, lastSeen: row.lastSeen, activeSessions: sessions?.n ?? 0 };
}

export async function userKeys(userId: string) {
  return db()
    .select({
      id: apiKey.id,
      name: apiKey.name,
      hint: apiKey.hint,
      createdAt: apiKey.createdAt,
      lastUsedAt: apiKey.lastUsedAt,
      revokedAt: apiKey.revokedAt,
    })
    .from(apiKey)
    .where(eq(apiKey.userId, userId))
    .orderBy(desc(apiKey.createdAt));
}

// ---------------------------------------------------------------- jobs

export const JOBS_PAGE = 50;

export type JobFilter = "all" | "active" | "succeeded" | "failed" | "cancelled";
export const JOB_FILTERS: JobFilter[] = ["all", "active", "succeeded", "failed", "cancelled"];

function statusWhere(filter: JobFilter): SQL | undefined {
  if (filter === "all") return undefined;
  if (filter === "active") return inArray(job.status, ["queued", "running"]);
  return eq(job.status, filter);
}

export type JobRow = ChartJob & { userName: string | null; userImage: string | null };

/** Every job on the platform, newest first. Unfinished jobs on the page are synced with the origin. */
export async function listAllJobs({ filter, q, page }: { filter: JobFilter; q?: string; page: number }) {
  const search = q ? or(ilike(job.title, like(q)), ilike(job.artist, like(q)), eq(job.id, q), userMatch(q)) : undefined;
  const rows = await db()
    .select({ job, userName: user.name, userImage: user.image })
    .from(job)
    .leftJoin(user, eq(user.id, job.userId))
    .where(and(statusWhere(filter), search))
    .orderBy(desc(job.createdAt))
    .limit(JOBS_PAGE + 1)
    .offset(page * JOBS_PAGE);
  const data = await Promise.all(
    rows.slice(0, JOBS_PAGE).map(async (r) => ({
      ...(isTerminal(r.job.status) ? r.job : await syncJob(r.job)),
      userName: r.userName,
      userImage: r.userImage,
    })),
  );
  return { rows: data as JobRow[], hasMore: rows.length > JOBS_PAGE };
}

export async function jobCounts(): Promise<Record<JobFilter, number>> {
  const [row] = await db()
    .select({
      all: int(sql`count(*)`),
      active: int(sql`count(*) filter (where ${job.status} in ('queued', 'running'))`),
      succeeded: int(sql`count(*) filter (where ${job.status} = 'succeeded')`),
      failed: int(sql`count(*) filter (where ${job.status} = 'failed')`),
      cancelled: int(sql`count(*) filter (where ${job.status} = 'cancelled')`),
    })
    .from(job);
  return {
    all: row?.all ?? 0,
    active: row?.active ?? 0,
    succeeded: row?.succeeded ?? 0,
    failed: row?.failed ?? 0,
    cancelled: row?.cancelled ?? 0,
  };
}

/** One user's jobs, newest first (synced like the console's list). */
export async function userJobs(userId: string, limit = 50): Promise<ChartJob[]> {
  const rows = await db().select().from(job).where(eq(job.userId, userId)).orderBy(desc(job.createdAt)).limit(limit);
  return Promise.all(rows.map((r) => (isTerminal(r.status) ? r : syncJob(r))));
}

/** A job by id with its owner, synced with the origin. Null if there is no such job. */
export async function getAnyJob(id: string) {
  const [row] = await db()
    .select({ job, userName: user.name, userEmail: user.email, userImage: user.image })
    .from(job)
    .leftJoin(user, eq(user.id, job.userId))
    .where(eq(job.id, id));
  if (!row) return null;
  const synced = isTerminal(row.job.status) ? row.job : await syncJob(row.job);
  return { job: synced, userName: row.userName, userEmail: row.userEmail, userImage: row.userImage };
}

export async function latestFailedJobs(limit = 8) {
  return db()
    .select({
      id: job.id,
      title: job.title,
      error: job.error,
      userId: job.userId,
      userName: user.name,
      finishedAt: job.finishedAt,
      createdAt: job.createdAt,
    })
    .from(job)
    .leftJoin(user, eq(user.id, job.userId))
    .where(and(eq(job.status, "failed"), isNotNull(job.finishedAt)))
    .orderBy(desc(job.finishedAt))
    .limit(limit);
}

// ---------------------------------------------------------------- timeline

export type TimelineType = "all" | "admin" | "access" | "credits" | "jobs" | "sign-ins";
export const TIMELINE_TYPES: TimelineType[] = ["all", "admin", "access", "credits", "jobs", "sign-ins"];

export const ADMIN_ACTIONS = [
  "credits_adjusted",
  "user_suspended",
  "user_unsuspended",
  "keys_revoked",
  "job_cancelled_by_admin",
  "access_rechecked",
];
const ACCESS_ACTIONS = ["sign_in_check", "access_changed"];

export type TimelineItem = {
  source: "audit" | "ledger" | "job" | "session";
  /** Unique across sources (a job's "finished" row is "<job id>:finished"). */
  key: string;
  at: string;
  kind: string;
  actorId: string | null;
  actorName: string | null;
  userId: string | null;
  userName: string | null;
  jobId: string | null;
  jobTitle: string | null;
  amountCents: number | null;
  detail: Record<string, unknown> | null;
  note: string | null;
  status: string | null;
};

type RawTimeline = {
  source: TimelineItem["source"];
  key: string;
  at_ms: number | string;
  kind: string;
  actor_id: string | null;
  actor_name: string | null;
  user_id: string | null;
  user_name: string | null;
  job_id: string | null;
  job_title: string | null;
  amount_cents: number | string | null;
  detail: Record<string, unknown> | string | null;
  note: string | null;
  status: string | null;
};

const list = (values: string[]) => sql.join(values.map((v) => sql`${v}`), sql`, `);

function typeWhere(type: TimelineType): SQL | null {
  switch (type) {
    case "admin":
      return sql`t.source = 'audit' and t.kind in (${list(ADMIN_ACTIONS)})`;
    case "access":
      return sql`t.source = 'audit' and t.kind in (${list(ACCESS_ACTIONS)})`;
    case "credits":
      return sql`t.source = 'ledger'`;
    case "jobs":
      return sql`t.source = 'job'`;
    case "sign-ins":
      return sql`t.source = 'session'`;
    default:
      return null;
  }
}

/**
 * The unified timeline, newest first: audit events, ledger rows, jobs created and finished, and
 * sign-ins (sessions still on record; Better Auth deletes expired and signed-out sessions).
 * `userIds` keeps rows about, or done by, those users.
 */
export async function timeline({
  type = "all",
  userIds,
  limit,
  offset = 0,
}: {
  type?: TimelineType;
  userIds?: string[];
  limit: number;
  offset?: number;
}): Promise<{ items: TimelineItem[]; hasMore: boolean }> {
  const filters: SQL[] = [];
  const byType = typeWhere(type);
  if (byType) filters.push(byType);
  if (userIds) {
    if (userIds.length === 0) return { items: [], hasMore: false };
    filters.push(sql`(t.user_id in (${list(userIds)}) or t.actor_id in (${list(userIds)}))`);
  }
  const where = filters.length ? sql`where ${sql.join(filters, sql` and `)}` : sql``;

  const result = (await db().execute(sql`
    select t.source, t.key, (extract(epoch from t.at) * 1000)::float8 as at_ms, t.kind,
           t.actor_id, a.name as actor_name, t.user_id, u.name as user_name,
           t.job_id, j.title as job_title, t.amount_cents, t.detail, t.note, t.status
    from (
      select 'audit'::text as source, e.id as key, e.created_at as at, e.action as kind,
             e.actor_user_id as actor_id, e.target_user_id as user_id, e.target_job_id as job_id,
             null::int as amount_cents, e.detail as detail, null::text as note, null::text as status
      from audit_event e
      union all
      select 'ledger', l.id, l.created_at, l.kind, null, l.user_id, l.job_id, l.amount_cents, null, l.note, null
      from credit_ledger l
      union all
      select 'job', c.id, c.created_at, 'job_created', null, c.user_id, c.id, c.cost_cents, null, null, c.status
      from chart_job c
      union all
      select 'job', c.id || ':finished', c.finished_at, 'job_finished', null, c.user_id, c.id, c.refunded_cents,
             null, c.error, c.status
      from chart_job c where c.finished_at is not null
      union all
      select 'session', s.id, s.created_at, 'sign_in', null, s.user_id, null, null, null, null, null
      from session s
    ) t
    left join "user" u on u.id = t.user_id
    left join "user" a on a.id = t.actor_id
    left join chart_job j on j.id = t.job_id
    ${where}
    order by t.at desc, t.key desc
    limit ${limit + 1} offset ${offset}
  `)) as unknown as { rows: RawTimeline[] };

  const items = result.rows.slice(0, limit).map(
    (r): TimelineItem => ({
      source: r.source,
      key: `${r.source}:${r.key}`,
      at: new Date(Number(r.at_ms)).toISOString(),
      kind: r.kind,
      actorId: r.actor_id,
      actorName: r.actor_name,
      userId: r.user_id,
      userName: r.user_name,
      jobId: r.job_id,
      jobTitle: r.job_title,
      amountCents: r.amount_cents == null ? null : Number(r.amount_cents),
      detail: typeof r.detail === "string" ? (JSON.parse(r.detail) as Record<string, unknown>) : r.detail,
      note: r.note,
      status: r.status,
    }),
  );
  return { items, hasMore: result.rows.length > limit };
}
