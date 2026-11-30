import styles from "./console.module.css";

export type JobStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled";

const LABEL: Record<JobStatus, string> = {
  queued: "Queued",
  running: "Running",
  succeeded: "Succeeded",
  failed: "Failed",
  cancelled: "Cancelled",
};

/** A glyph per status, so the states differ by shape and fill rather than by hue. */
function Glyph({ status }: { status: JobStatus }) {
  const common = {
    width: 12,
    height: 12,
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };
  switch (status) {
    case "queued":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="4.25" strokeDasharray="2 2" />
        </svg>
      );
    case "running":
      return (
        <svg {...common}>
          <path d="M6 1.75a4.25 4.25 0 1 1-4.25 4.25" />
        </svg>
      );
    case "succeeded":
      return (
        <svg {...common}>
          <path d="m2.5 6.25 2.25 2.25L9.5 3.75" />
        </svg>
      );
    case "failed":
      return (
        <svg {...common}>
          <path d="M6 2.75v4M6 9.25v.01" />
        </svg>
      );
    case "cancelled":
      return (
        <svg {...common}>
          <path d="M3 6h6" />
        </svg>
      );
  }
}

export function StatusPill({ status }: { status: string }) {
  const s = (status in LABEL ? status : "queued") as JobStatus;
  return (
    <span className={styles.status} data-status={s}>
      <Glyph status={s} />
      {LABEL[s]}
    </span>
  );
}
