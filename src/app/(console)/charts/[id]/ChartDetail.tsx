"use client";

import Link from "next/link";
import c from "@/components/console/console.module.css";
import { CopyButton } from "@/components/console/CopyButton";
import { ArrowLeft } from "@/components/console/Icons";
import { JobProgress } from "@/components/console/JobProgress";
import { LocalTime } from "@/components/console/LocalTime";
import { DifficultyChips, formatDuration } from "@/components/console/Page";
import type { ChartObject } from "@/components/console/types";
import { useChartJob } from "@/components/console/useChartJob";
import { MODELS, MPR22_CONTROLS } from "@/lib/config";
import styles from "../charts.module.css";

const RERANK_LABEL: Record<string, string> = {
  none: "None",
  handsim2: "HandSim 2.0 (experimental)",
};

/** One chart job: every field, kept fresh while it is queued or running. */
export function ChartDetail({ initial }: { initial: ChartObject }) {
  const { job, pollError, cancel, cancelling, actionError } = useChartJob(initial);
  const chart = job ?? initial;
  const model = MODELS.find((m) => m.id === chart.model);

  return (
    <>
      <Link href="/charts" className={styles.back}>
        <ArrowLeft size={14} />
        All charts
      </Link>

      <header className={c.head}>
        <div className={c.headText}>
          <h1 className={c.title}>
            <span className="hl-lead">{chart.title}</span>
            {chart.artist && <span className="hl-rest"> {chart.artist}</span>}
          </h1>
          <div className={styles.idRow}>
            <code className={`${c.mono} ${c.faint}`}>{chart.id}</code>
            <CopyButton text={chart.id} label="Copy id" />
          </div>
        </div>
      </header>

      <div className={styles.detail}>
        <section className={c.panel} aria-labelledby="chart-fields">
          <h2 id="chart-fields" className="visually-hidden">
            Job details
          </h2>
          <dl className={c.fields}>
            <div>
              <dt>Charts</dt>
              <dd>
                <DifficultyChips charts={chart.charts} />
              </dd>
            </div>
            <div>
              <dt>Stage</dt>
              <dd>{chart.stage ?? "—"}</dd>
            </div>
            <div>
              <dt>Model</dt>
              <dd>
                {model?.name ?? chart.model} <code className={`${c.mono} ${c.faint}`}>{chart.model}</code>
              </dd>
            </div>
            <div>
              <dt>Reranking</dt>
              <dd>{RERANK_LABEL[chart.rerank] ?? chart.rerank}</dd>
            </div>
            {chart.controls && Object.keys(chart.controls).length > 0 && (
              <div>
                <dt>Tuning</dt>
                <dd>
                  {Object.entries(chart.controls)
                    .map(([k, v]) => {
                      const label = MPR22_CONTROLS.find((x) => x.key === k)?.label ?? k;
                      return `${label} ${v}`;
                    })
                    .join(" · ")}
                </dd>
              </div>
            )}
            <div>
              <dt>Seed</dt>
              <dd className="num">{chart.seed ?? "Random"}</dd>
            </div>
            <div>
              <dt>File</dt>
              <dd>{chart.filename}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd className="num">
                {formatDuration(chart.duration_seconds)} ({chart.duration_seconds} s)
              </dd>
            </div>
            <div>
              <dt>Cost</dt>
              <dd>
                <span className="num">${chart.cost.amount}</span> credits
              </dd>
            </div>
            <div>
              <dt>Refunded</dt>
              <dd>
                {chart.cost.refunded === "0.00" ? (
                  "—"
                ) : (
                  <>
                    <span className="num">${chart.cost.refunded}</span> credits
                  </>
                )}
              </dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>
                <LocalTime iso={chart.created_at} />
              </dd>
            </div>
            <div>
              <dt>Started</dt>
              <dd>
                <LocalTime iso={chart.started_at} />
              </dd>
            </div>
            <div>
              <dt>Finished</dt>
              <dd>
                <LocalTime iso={chart.finished_at} />
              </dd>
            </div>
            {chart.result && (
              <div>
                <dt>Result</dt>
                <dd>
                  {chart.result.bytes != null && (
                    <span className="num">{(chart.result.bytes / 1024 / 1024).toFixed(1)} MB zip, </span>
                  )}
                  kept until <LocalTime iso={chart.result.expires_at} />
                </dd>
              </div>
            )}
            {chart.error && (
              <div>
                <dt>Error</dt>
                <dd>{chart.error.message}</dd>
              </div>
            )}
          </dl>
        </section>

        <section className={`${c.panel} ${styles.statusPanel}`} aria-labelledby="chart-status">
          <h2 id="chart-status" className={styles.panelTitle}>
            Status
          </h2>
          <JobProgress
            chart={chart}
            pollError={pollError}
            onCancel={cancel}
            cancelling={cancelling}
            actionError={actionError}
          />
        </section>
      </div>
    </>
  );
}
