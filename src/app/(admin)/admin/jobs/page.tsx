import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/admin/admin.module.css";
import { JobsTable } from "@/components/admin/JobsTable";
import { FilterLinks, href, Paging, SearchForm } from "@/components/admin/Toolbar";
import { EmptyState, PageHead } from "@/components/console/Page";
import { currentAdmin } from "../current-admin";
import { JOB_FILTERS, jobCounts, listAllJobs, type JobFilter } from "../queries";

export const metadata: Metadata = { title: "Jobs · Admin" };

const FILTER_LABEL: Record<JobFilter, string> = {
  all: "All",
  active: "In progress",
  succeeded: "Succeeded",
  failed: "Failed",
  cancelled: "Cancelled",
};

const one = (v: string | string[] | undefined) => (typeof v === "string" ? v.trim() : "");

export default async function AdminJobsPage({ searchParams }: PageProps<"/admin/jobs">) {
  await currentAdmin();
  const params = await searchParams;
  const raw = one(params.status);
  const filter: JobFilter = (JOB_FILTERS as string[]).includes(raw) ? (raw as JobFilter) : "all";
  const q = one(params.q).slice(0, 100);
  const page = Math.max(0, Math.floor(Number(one(params.page)) || 0));
  const [{ rows, hasMore }, counts] = await Promise.all([
    listAllJobs({ filter, q: q || undefined, page }),
    jobCounts(),
  ]);
  const status = filter === "all" ? undefined : filter;

  return (
    <>
      <PageHead
        lead="Jobs."
        rest="Every chart job on the platform."
        lede="Newest first. Unfinished jobs on this page are synced with the origin as it loads."
      />

      <div className={styles.toolbar}>
        <FilterLinks
          label="Filter by status"
          items={JOB_FILTERS.map((f) => ({
            href: href("/admin/jobs", { status: f === "all" ? undefined : f, q }),
            label: FILTER_LABEL[f],
            count: counts[f],
            current: f === filter,
          }))}
        />
        <SearchForm
          action="/admin/jobs"
          label="Search jobs"
          placeholder="Title, artist, job id or user"
          value={q}
          hidden={{ status }}
        />
      </div>
      {q && (
        <p className={styles.active} role="status">
          <span>
            {rows.length === 0 ? "No jobs match" : "Jobs matching"} <strong>&ldquo;{q}&rdquo;</strong>
          </span>
          <Link href={href("/admin/jobs", { status })}>Clear search</Link>
        </p>
      )}

      {rows.length ? (
        <JobsTable jobs={rows} caption="Chart jobs, newest first" showUser />
      ) : (
        <EmptyState title={q ? "No jobs match that search" : page ? "No more jobs" : `No ${filter === "all" ? "" : FILTER_LABEL[filter].toLowerCase() + " "}jobs`}>
          {q
            ? "Search looks at titles and artists (any part), exact job ids, and the owner's name, email or Discord id."
            : "Jobs from the Playground and the API appear here as soon as they're created."}
        </EmptyState>
      )}

      <Paging
        newer={page > 0 ? href("/admin/jobs", { status, q, page: page - 1 }) : null}
        older={hasMore ? href("/admin/jobs", { status, q, page: page + 1 }) : null}
      />
    </>
  );
}
