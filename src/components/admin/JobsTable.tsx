import Link from "next/link";
import type { ChartJob } from "@/db/schema";
import c from "@/components/console/console.module.css";
import { Credits } from "@/components/console/Credits";
import { LocalTime } from "@/components/console/LocalTime";
import { DifficultyChips } from "@/components/console/Page";
import { StatusPill } from "@/components/console/StatusPill";
import styles from "./admin.module.css";
import { Person } from "./Person";

type Row = ChartJob & { userName?: string | null; userImage?: string | null };

/**
 * Chart jobs for admins, linking to /admin/jobs/{id}. With `showUser`, a column names the owner.
 * Under 640px rows stack like the console's ChartsTable.
 */
export function JobsTable({ jobs, caption, showUser = false }: { jobs: Row[]; caption: string; showUser?: boolean }) {
  return (
    <div className={c.tableWrap}>
      <table className={`${c.table} ${c.stack} ${styles.jobsTable}`}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Title</th>
            {showUser && <th scope="col">User</th>}
            <th scope="col">Charts</th>
            <th scope="col">Status</th>
            <th scope="col" className={c.right}>
              Cost
            </th>
            <th scope="col" className={c.right}>
              Refunded
            </th>
            <th scope="col">Created</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td data-cell="title">
                <span className={c.rowTitle}>
                  <Link href={`/admin/jobs/${job.id}`} prefetch={false}>{job.title}</Link>
                  <span className={c.rowSub}>{job.artist ?? job.stage ?? job.filename}</span>
                </span>
              </td>
              {showUser && (
                <td data-cell="user">
                  <Person id={job.userId} name={job.userName ?? null} image={job.userImage} size={24} />
                </td>
              )}
              <td data-cell="charts">
                <DifficultyChips charts={job.charts} />
              </td>
              <td data-cell="status">
                <StatusPill status={job.status} />
              </td>
              <td data-cell="cost" className={`${c.right} ${c.nowrap}`}>
                <Credits cents={job.costCents} word={false} />
              </td>
              <td
                data-cell="refunded"
                data-none={job.refundedCents === 0 || undefined}
                className={`${c.right} ${c.nowrap} ${c.faint}`}
              >
                {job.refundedCents === 0 ? "—" : <Credits cents={job.refundedCents} word={false} />}
              </td>
              <td data-cell="created" className={`${c.nowrap} ${c.muted}`}>
                <LocalTime iso={job.createdAt.toISOString()} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
