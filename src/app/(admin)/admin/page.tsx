import type { Metadata } from "next";
import Link from "next/link";
import ui from "@/app/ui.module.css";
import styles from "@/components/admin/admin.module.css";
import { Timeline } from "@/components/admin/Timeline";
import c from "@/components/console/console.module.css";
import { ArrowRight, ArrowUpRight } from "@/components/console/Icons";
import { LocalTime } from "@/components/console/LocalTime";
import { EmptyState, PageHead, Section } from "@/components/console/Page";
import { StatCard } from "@/components/console/Stats";
import { originHealth } from "@/lib/origin";
import { formatUsd } from "@/lib/pricing";
import { currentAdmin } from "./current-admin";
import { latestFailedJobs, overview, timeline } from "./queries";

export const metadata: Metadata = { title: "Admin" };

const OBSERVABILITY_URL = "https://dash.cloudflare.com";

function minutes(seconds: number) {
  const m = seconds / 60;
  return m >= 100 ? Math.round(m).toString() : m.toFixed(1);
}

export default async function AdminOverviewPage() {
  await currentAdmin();
  const checkedAt = new Date().toISOString();
  const [health, stats, recent, failed] = await Promise.all([
    originHealth(),
    overview(),
    timeline({ limit: 20 }),
    latestFailedJobs(8),
  ]);
  const online = health !== null;

  return (
    <>
      <PageHead lead="Admin." rest="The whole platform at a glance." />

      <section className={styles.origin} aria-labelledby="origin-title">
        <h2 id="origin-title" className={styles.originState}>
          <span className={styles.lamp} data-off={online ? undefined : ""} aria-hidden="true" />
          Origin {online ? "online" : "offline"}
        </h2>
        {online ? (
          <dl className={styles.originFacts}>
            <div>
              <dt>GPU</dt>
              <dd>{health.busy ? "Busy" : "Idle"}</dd>
            </div>
            <div>
              <dt>Queued</dt>
              <dd className="num">{health.queued}</dd>
            </div>
          </dl>
        ) : (
          <p className={`${c.small} ${c.muted}`}>
            /health didn&apos;t answer within 5 seconds. New jobs fail and are refunded until it&apos;s back.
          </p>
        )}
        <p className={styles.originNote}>
          Checked <LocalTime iso={checkedAt} /> · reload to check again
        </p>
      </section>

      <div className={styles.stats}>
        <StatCard
          id="stat-users"
          label="Users"
          chip="All time"
          value={stats.users.total}
          context={
            <>
              <span className="num">{stats.users.seen24h}</span> seen in the last 24 h
            </>
          }
          footer={
            <>
              <span>
                <span className="num">{stats.users.suspended}</span> suspended
              </span>
              <Link href="/admin/users">
                All users <ArrowRight size={13} />
              </Link>
            </>
          }
        />
        <StatCard
          id="stat-charts"
          label="Chart jobs"
          chip="All time"
          value={stats.jobs.total}
          context={
            <span className={styles.breakdown}>
              <span>
                <b className="num">{stats.jobs.succeeded}</b> succeeded
              </span>
              <span>
                <b className="num">{stats.jobs.failed}</b> failed
              </span>
              <span>
                <b className="num">{stats.jobs.active}</b> in progress
              </span>
            </span>
          }
          footer={
            <>
              <span>
                <span className="num">{stats.jobs.cancelled}</span> cancelled
              </span>
              <Link href="/admin/jobs">
                All jobs <ArrowRight size={13} />
              </Link>
            </>
          }
        />
        <StatCard
          id="stat-credits"
          label="Credits granted"
          chip="Grants + adjustments"
          value={`$${formatUsd(stats.credits.grantedCents)}`}
          context={
            <>
              <span className="num">${formatUsd(stats.credits.spentCents)}</span> used after{" "}
              <span className="num">${formatUsd(stats.credits.refundedCents)}</span> refunded
            </>
          }
          footer={
            <span>
              <span className="num">${formatUsd(stats.credits.outstandingCents)}</span> outstanding across all balances
            </span>
          }
        />
        <StatCard
          id="stat-audio"
          label="Audio charted"
          chip="Succeeded jobs"
          value={minutes(stats.jobs.audioSeconds)}
          unit="min"
          context={
            <>
              <span className="num">{stats.jobs.difficulties}</span>{" "}
              {stats.jobs.difficulties === 1 ? "difficulty" : "difficulties"} written
            </>
          }
          footer={<span>Song length, counted once per job</span>}
        />
      </div>

      <Section
        id="activity"
        title="Recent activity"
        rest="The latest 20 events."
        aside={
          <Link href="/admin/activity" className={c.sectionLink}>
            All activity <ArrowRight size={14} />
          </Link>
        }
      >
        {recent.items.length ? (
          <Timeline items={recent.items} caption="The 20 most recent events on the platform" />
        ) : (
          <EmptyState title="No activity yet">Sign-ins, credit changes, jobs and admin actions are listed here.</EmptyState>
        )}
      </Section>

      <Section
        id="failures"
        title="Latest failures"
        rest="With the error the owner saw."
        aside={
          <Link href="/admin/jobs?status=failed" className={c.sectionLink}>
            All failed jobs <ArrowRight size={14} />
          </Link>
        }
      >
        {failed.length ? (
          <div className={c.tableWrap}>
            <table className={c.table}>
              <caption className="visually-hidden">The most recent failed jobs</caption>
              <thead>
                <tr>
                  <th scope="col">Job</th>
                  <th scope="col">User</th>
                  <th scope="col">Error</th>
                  <th scope="col">Failed</th>
                </tr>
              </thead>
              <tbody>
                {failed.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <span className={c.rowTitle}>
                        <Link href={`/admin/jobs/${job.id}`} prefetch={false}>{job.title}</Link>
                      </span>
                    </td>
                    <td className={c.nowrap}>
                      <Link href={`/admin/users/${job.userId}`} prefetch={false} className={styles.link}>
                        {job.userName ?? "Deleted user"}
                      </Link>
                    </td>
                    <td className={c.muted}>
                      <span className={styles.clip}>{job.error ?? "No message"}</span>
                    </td>
                    <td className={`${c.nowrap} ${c.muted}`}>
                      <LocalTime iso={(job.finishedAt ?? job.createdAt).toISOString()} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No failed jobs">Jobs that fail are refunded in full and listed here with their error.</EmptyState>
        )}
      </Section>

      <Section id="request-logs" title="Request logs" rest="Every HTTP request, in Cloudflare.">
        <div className={`${c.panel} ${styles.observability}`}>
          <p>
            Request-level logs (status codes, timings, Worker exceptions and <code>console.error</code> output) live in
            Workers Observability, not here. In the Cloudflare dashboard open{" "}
            <strong className={styles.path}>Workers &amp; Pages → prisx-platform → Observability</strong>.
          </p>
          <a href={OBSERVABILITY_URL} className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`} target="_blank" rel="noopener">
            Open Cloudflare
            <ArrowUpRight size={14} />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </Section>
    </>
  );
}
