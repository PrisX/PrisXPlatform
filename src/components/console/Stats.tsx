import type { ReactNode } from "react";
import styles from "./stats.module.css";

/**
 * A stat card: a label with an optional chip, one large figure, a line of context, and a footer
 * (a link or a breakdown). `aside` sits to the right of the figure (the credit ring).
 */
export function StatCard({
  id,
  label,
  chip,
  value,
  unit,
  context,
  aside,
  footer,
  className,
}: {
  id: string;
  label: string;
  chip?: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
  context?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`${styles.card} ${className ?? ""}`} aria-labelledby={`${id}-label`}>
      <div className={styles.cardHead}>
        <h2 className={styles.label} id={`${id}-label`}>
          {label}
        </h2>
        {chip && <span className={styles.chip}>{chip}</span>}
      </div>
      <div className={styles.body}>
        <div className={styles.figure}>
          <p className={styles.value}>
            {value}
            {unit && <span className={styles.unit}>{unit}</span>}
          </p>
          {context && <p className={styles.context}>{context}</p>}
        </div>
        {aside}
      </div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </section>
  );
}

/**
 * A donut showing `value` of `total` (e.g. credits left of credits granted). Drawn in paper on a
 * hairline track; the arc draws in once. `label` is the accessible text for the whole graphic.
 */
export function Ring({ value, total, label, size = 88 }: { value: number; total: number; label: string; size?: number }) {
  const share = total > 0 ? Math.min(1, Math.max(0, value / total)) : 0;
  const r = 40;
  const c = 2 * Math.PI * r;
  const pct = Math.round(share * 100);
  return (
    <div className={styles.ring} role="img" aria-label={label} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={r} className={styles.ringTrack} />
        {share > 0 && (
          <circle
            cx="50"
            cy="50"
            r={r}
            className={styles.ringArc}
            strokeDasharray={`${c} ${c}`}
            strokeDashoffset={c * (1 - share)}
            style={{ ["--c" as string]: c }}
            transform="rotate(-90 50 50)"
          />
        )}
      </svg>
      <span className={styles.ringText} aria-hidden="true">
        <b className="num">{pct}%</b>
        <span>left</span>
      </span>
    </div>
  );
}
