import type { Metadata } from "next";
import Link from "next/link";
import ui from "@/app/ui.module.css";
import { ChartsTable } from "@/components/console/ChartsTable";
import { ArrowLeft, ArrowRight } from "@/components/console/Icons";
import { EmptyState, PageHead } from "@/components/console/Page";
import { RESULT_TTL_SECONDS } from "@/lib/config";
import { listJobs, serializeJob } from "@/lib/jobs";
import { ArtPanel } from "@/components/art/ArtPanel";
import { apiBase, currentUser } from "../current-user";
import { jobSummary } from "../queries";
import styles from "./charts.module.css";

export const metadata: Metadata = { title: "Charts" };

const PAGE_SIZE = 20;

export default async function ChartsPage({ searchParams }: PageProps<"/charts">) {
  const user = await currentUser();
  const { before } = await searchParams;
  const cursor = typeof before === "string" && before ? before : undefined;
  const [{ data, hasMore, statusChanged }, initialCounts] = await Promise.all([
    listJobs(user.id, { limit: PAGE_SIZE, before: cursor }),
    jobSummary(user.id),
  ]);
  const counts = statusChanged ? await jobSummary(user.id) : initialCounts;
  const jobs = data.map((job) => serializeJob(job, apiBase()));
  const last = jobs.at(-1);
  const tally = [
    { label: "All jobs", value: counts.total },
    { label: "Succeeded", value: counts.succeeded },
    { label: "In progress", value: counts.active },
    { label: "Failed", value: counts.failed },
    { label: "Cancelled", value: counts.cancelled },
  ];

  return (
    <>
      <PageHead
        lead="Charts."
        rest="Every job you've started."
        lede={`Jobs from the Playground and from your API keys, newest first. Finished zips can be downloaded for ${RESULT_TTL_SECONDS / 86400} days.`}
        actions={
          <Link href="/playground" className={`${ui.pill} ${ui.pillLight}`}>
            Make a chart
            <ArrowRight size={14} />
          </Link>
        }
      />

      {counts.total > 0 && (
        <dl className={styles.tally} aria-label="Your chart jobs by status, all time">
          {tally.map((t) => (
            <div key={t.label} data-zero={t.value === 0 || undefined}>
              <dt>{t.label}</dt>
              <dd className="num">{t.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {jobs.length > 0 ? (
        <ChartsTable jobs={jobs} caption="Your chart jobs, newest first" />
      ) : cursor ? (
        <EmptyState
          title="No older charts"
          action={
            <Link href="/charts" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
              Back to the newest
            </Link>
          }
        >
          You&apos;ve reached the end of your history.
        </EmptyState>
      ) : (
        <EmptyState
          title="No charts yet"
          art={<ArtPanel motif="lanes" tone="saffron" id="empty-charts" />}
          action={
            <Link href="/playground" className={`${ui.pill} ${ui.pillLight} ${ui.pillSm}`}>
              Make your first chart
              <ArrowRight size={14} />
            </Link>
          }
        >
          Charts you make in the Playground or through the API show up here, with their status and cost in credits.
        </EmptyState>
      )}

      {(cursor || hasMore) && (
        <nav className={styles.paging} aria-label="Pages">
          {cursor ? (
            <Link href="/charts" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
              <ArrowLeft size={14} />
              Newest
            </Link>
          ) : (
            <span />
          )}
          {hasMore && last && (
            <Link href={`/charts?before=${encodeURIComponent(last.id)}`} className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
              Older
              <ArrowRight size={14} />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
