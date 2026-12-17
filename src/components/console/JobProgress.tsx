"use client";

import Link from "next/link";
import ui from "@/app/ui.module.css";
import { ChartPlayerButton } from "./ChartPlayerDialog";
import styles from "./console.module.css";
import { DownloadButton } from "./DownloadButton";
import job from "./job.module.css";
import { LocalTime } from "./LocalTime";
import { StatusPill } from "./StatusPill";
import type { ChartObject } from "./types";
import { isTerminalStatus } from "./useChartJob";

const STEPS = ["Queued", "Generating", "Ready"] as const;

function stepIndex(status: string): number {
  if (status === "queued") return 0;
  if (status === "running") return 1;
  return 2;
}

function liveText(j: ChartObject): string {
  switch (j.status) {
    case "queued":
      return `Queued${j.stage && j.stage !== "Queued" ? `: ${j.stage.replace(/^Queued\s*/, "")}` : ""}.`;
    case "running":
      return `Generating${j.stage ? `: ${j.stage}` : ""}.`;
    case "succeeded":
      return "Your chart is ready to download.";
    case "failed":
      return "Generation failed.";
    case "cancelled":
      return "Cancelled.";
    default:
      return j.status;
  }
}

/**
 * Status of one chart job: pill, stage, a three-step track, and the actions that fit the state
 * (cancel while queued or running, download once it has succeeded). The status line is aria-live.
 */
export function JobProgress({
  chart,
  pollError,
  onCancel,
  cancelling,
  actionError,
}: {
  chart: ChartObject;
  pollError: string | null;
  onCancel: () => void;
  cancelling: boolean;
  actionError: string | null;
}) {
  const active = !isTerminalStatus(chart.status);
  const current = stepIndex(chart.status);
  const ended = chart.status === "failed" || chart.status === "cancelled";

  return (
    <div className={job.progress}>
      <div className={job.statusRow}>
        <StatusPill status={chart.status} />
        <p className={job.live} aria-live="polite" aria-atomic="true">
          {liveText(chart)}
        </p>
      </div>

      <ol className={job.track} aria-label="Progress" data-ended={ended || undefined}>
        {STEPS.map((label, i) => (
          <li
            key={label}
            data-state={i < current || (i === current && chart.status === "succeeded") ? "done" : i === current ? "now" : "next"}
            aria-current={i === current && active ? "step" : undefined}
          >
            <span className={job.bar} />
            <span className={job.stepLabel}>{label}</span>
          </li>
        ))}
      </ol>

      {chart.status === "failed" && chart.error && (
        <p className={styles.error} role="alert">
          {chart.error.message}
        </p>
      )}

      {chart.cost.refunded !== "0.00" && (
        <p className={`${styles.small} ${styles.muted}`}>
          Refunded <span className="num">${chart.cost.refunded}</span> credits to your balance.
        </p>
      )}

      {active && (
        <p className={`${styles.small} ${styles.faint}`}>
          A 3-minute song usually takes a few minutes. You can leave this page; the job keeps running and shows up
          under Charts.
        </p>
      )}

      {pollError && <p className={`${styles.small} ${styles.muted}`}>{pollError}</p>}

      <div className={job.actions}>
        {chart.status === "succeeded" && (
          <>
            <ChartPlayerButton
              jobId={chart.id}
              title={chart.title}
              artist={chart.artist}
              difficulties={chart.charts.map((c) => c.difficulty)}
            />
            <Link
              href={`/charts/${encodeURIComponent(chart.id)}/studio`}
              className={`${ui.pill} ${ui.pillDark} ${styles.btnGhost}`}
            >
              Region Studio (Beta)
            </Link>
            <DownloadButton jobId={chart.id} />
          </>
        )}
        {active && (
          <button
            type="button"
            className={`${ui.pill} ${ui.pillDark} ${styles.btnGhost}`}
            onClick={onCancel}
            disabled={cancelling}
            aria-busy={cancelling || undefined}
          >
            {cancelling ? "Cancelling…" : "Cancel job"}
          </button>
        )}
      </div>

      {chart.status === "succeeded" && chart.result?.expires_at && (
        <p className={`${styles.small} ${styles.faint}`}>
          The zip holds maidata.txt and track.mp3. Available until <LocalTime iso={chart.result.expires_at} />.
        </p>
      )}

      {actionError && (
        <p className={styles.error} role="alert">
          {actionError}
        </p>
      )}
    </div>
  );
}
