import type { ReactNode } from "react";
import styles from "./Callout.module.css";

/** A note or warning. Warnings carry a whole saffron strip on the left edge; notes stay neutral. */
export function Callout({
  kind = "note",
  title,
  children,
}: {
  kind?: "note" | "warning";
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className={styles.callout} data-kind={kind} aria-label={title ?? (kind === "warning" ? "Warning" : "Note")}>
      <span className={styles.strip} aria-hidden="true" />
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        {children}
      </div>
    </aside>
  );
}
