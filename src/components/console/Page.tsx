import type { ReactNode } from "react";
import styles from "./console.module.css";

/** A console page heading: bold sans lead, dim serif continuation, optional lede and actions. */
export function PageHead({
  lead,
  rest,
  lede,
  actions,
}: {
  lead: ReactNode;
  rest?: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className={styles.head}>
      <div className={styles.headText}>
        <h1 className={styles.title}>
          <span className="hl-lead">{lead}</span>
          {rest && <span className="hl-rest"> {rest}</span>}
        </h1>
        {lede && <p className={styles.lede}>{lede}</p>}
      </div>
      {actions && <div className={styles.headActions}>{actions}</div>}
    </header>
  );
}

/** A titled block within a page. `rest` is the dim serif continuation of the heading. */
export function Section({
  id,
  title,
  rest,
  aside,
  children,
}: {
  id?: string;
  title: string;
  rest?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section className={styles.section} id={id} aria-labelledby={headingId}>
      <div className={styles.sectionHead}>
        <h2 className={styles.h2} id={headingId}>
          {title}
          {rest && <span className={styles.rest}> {rest}</span>}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** "Nothing here yet", said usefully. With `art` (a decorative collage panel) it becomes a split card. */
export function EmptyState({
  title,
  children,
  action,
  art,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  art?: ReactNode;
}) {
  return (
    <div className={styles.empty} data-art={art ? "" : undefined}>
      {art && <div className={styles.emptyArt}>{art}</div>}
      <div className={styles.emptyText}>
        <p className={styles.emptyTitle}>{title}</p>
        {children && <p className={styles.emptyBody}>{children}</p>}
        {action}
      </div>
    </div>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.error} role="alert">
      {children}
    </p>
  );
}

/** Difficulty chips, e.g. "MASTER 13.7". */
export function DifficultyChips({ charts }: { charts: { difficulty: string; level: number }[] }) {
  return (
    <span className={styles.chips}>
      {charts.map((c) => (
        <span key={c.difficulty} className={styles.chip}>
          {c.difficulty} <b>{c.level.toFixed(1)}</b>
        </span>
      ))}
    </span>
  );
}

/** "2:34" from 154.2. */
export function formatDuration(seconds: number): string {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
