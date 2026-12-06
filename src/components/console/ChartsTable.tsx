import Link from "next/link";
import styles from "./console.module.css";
import { LocalTime } from "./LocalTime";
import { DifficultyChips } from "./Page";
import { StatusPill } from "./StatusPill";
import type { ChartObject } from "./types";

/**
 * Chart jobs, newest first: title, difficulties, status, cost, refund, created. Under 640px each
 * row stacks into a small block (title and status, then difficulties and cost, then the date).
 */
export function ChartsTable({ jobs, caption }: { jobs: ChartObject[]; caption: string }) {
  return (
    <div className={styles.tableWrap}>
      <table className={`${styles.table} ${styles.stack}`}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col">Charts</th>
            <th scope="col">Status</th>
            <th scope="col" className={styles.right}>
              Cost
            </th>
            <th scope="col" className={styles.right}>
              Refunded
            </th>
            <th scope="col">Created</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td data-cell="title">
                <span className={styles.rowTitle}>
                  <Link href={`/charts/${job.id}`} prefetch={false}>{job.title}</Link>
                  {job.artist && <span className={styles.rowSub}>{job.artist}</span>}
                </span>
              </td>
              <td data-cell="charts">
                <DifficultyChips charts={job.charts} />
              </td>
              <td data-cell="status">
                <StatusPill status={job.status} />
              </td>
              <td data-cell="cost" className={`${styles.right} ${styles.nowrap} num`}>
                ${job.cost.amount}
              </td>
              <td
                data-cell="refunded"
                data-none={job.cost.refunded === "0.00" || undefined}
                className={`${styles.right} ${styles.nowrap} num ${styles.faint}`}
              >
                {job.cost.refunded === "0.00" ? "—" : `$${job.cost.refunded}`}
              </td>
              <td data-cell="created" className={`${styles.nowrap} ${styles.muted}`}>
                <LocalTime iso={job.created_at} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
