"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRight } from "./Icons";
import styles from "./stats.module.css";

const noop = () => () => {};
const DAY = 86_400_000;

type Stamp = { at: string; status: string };
type Bucket = { key: string; label: string; ok: number; other: number };

function dayKey(date: Date, utc: boolean) {
  return utc
    ? `${date.getUTCFullYear()}-${date.getUTCMonth()}-${date.getUTCDate()}`
    : `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

/** The last `days` calendar days ending today, in local time (or UTC before hydration). */
function bucket(stamps: Stamp[], days: number, utc: boolean): Bucket[] {
  const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: utc ? "UTC" : undefined });
  const now = Date.now();
  const list: Bucket[] = [];
  const index = new Map<string, Bucket>();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now - i * DAY);
    const b = { key: dayKey(d, utc), label: fmt.format(d), ok: 0, other: 0 };
    list.push(b);
    index.set(b.key, b);
  }
  for (const s of stamps) {
    const b = index.get(dayKey(new Date(s.at), utc));
    if (!b) continue;
    if (s.status === "succeeded") b.ok += 1;
    else b.other += 1;
  }
  return list;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * Chart jobs started per day over the last two weeks, as paper bars: solid for succeeded, dim for
 * everything else (in progress, failed, cancelled). One accessible summary stands in for the bars.
 */
export function ActivityChart({ stamps, days = 14 }: { stamps: Stamp[]; days?: number }) {
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const buckets = bucket(stamps, days, !hydrated);
  const total = buckets.reduce((n, b) => n + b.ok + b.other, 0);
  const ok = buckets.reduce((n, b) => n + b.ok, 0);
  const max = Math.max(1, ...buckets.map((b) => b.ok + b.other));
  const busiest = buckets.reduce((a, b) => (b.ok + b.other > a.ok + a.other ? b : a), buckets[0]);

  const summary =
    total === 0
      ? `No chart jobs in the last ${days} days.`
      : `Chart jobs per day over the last ${days} days: ${total} in total, ${ok} succeeded. Busiest day: ${busiest.label}, with ${plural(busiest.ok + busiest.other, "job")}.`;

  return (
    <section className={`${styles.card} ${styles.activity}`} aria-labelledby="activity-label">
      <div className={styles.activityText}>
        <div className={styles.cardHead}>
          <h2 className={styles.label} id="activity-label">
            Activity
          </h2>
          <span className={styles.chip}>Last {days} days</span>
        </div>
        <p className={styles.value}>
          <span className="num">{total}</span>
          <span className={styles.unit}>{total === 1 ? "chart job" : "chart jobs"}</span>
        </p>
        <p className={styles.context}>
          {total === 0
            ? "Nothing started in this window yet."
            : total === ok
              ? `All ${ok} succeeded.`
              : `${ok} succeeded, ${total - ok} running, failed or cancelled.`}
        </p>
        <ul className={styles.legend} aria-hidden="true">
          <li>
            <span className={styles.swatch} data-kind="ok" /> Succeeded
          </li>
          <li>
            <span className={styles.swatch} data-kind="other" /> Running, failed or cancelled
          </li>
        </ul>
      </div>

      <div className={styles.chart}>
        <div className={styles.graphic} role="img" aria-label={summary}>
          <div className={styles.plot} aria-hidden="true" data-empty={total === 0 || undefined}>
            {total > 0 && (
              <span className={styles.gridline}>
                <span className="num">{plural(max, "job")}</span>
              </span>
            )}
            {buckets.map((b, i) => {
              const n = b.ok + b.other;
              return (
                <span
                  key={b.key}
                  className={styles.col}
                  title={n ? `${b.label}: ${plural(n, "job")}, ${b.ok} succeeded` : `${b.label}: no jobs`}
                  style={{ ["--i" as string]: i }}
                >
                  {b.ok > 0 && <span className={styles.bar} data-kind="ok" style={{ height: `${(b.ok / max) * 100}%` }} />}
                  {b.other > 0 && (
                    <span className={styles.bar} data-kind="other" style={{ height: `${(b.other / max) * 100}%` }} />
                  )}
                  {n === 0 && <span className={styles.tick} />}
                </span>
              );
            })}
          </div>
          <div className={styles.axis} aria-hidden="true">
            <span>{buckets[0].label}</span>
            <span>{hydrated ? "Today" : `${buckets[days - 1].label} UTC`}</span>
          </div>
        </div>
        {total === 0 && (
          <div className={styles.chartEmpty}>
            <p>Your next chart shows up here as a bar.</p>
            <Link href="/playground" className={styles.inlineLink}>
              Make a chart <ArrowRight size={13} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
