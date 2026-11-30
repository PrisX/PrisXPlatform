import type { ReactNode } from "react";
import styles from "./DocPage.module.css";

export type TocItem = { id: string; label: string };

/** Page body: a calm prose column with an optional "On this page" list on wide screens. */
export function DocPage({ toc, children }: { toc?: TocItem[]; children: ReactNode }) {
  return (
    <div className={styles.wrap}>
      <article className={styles.prose}>{children}</article>
      {toc && toc.length > 0 && (
        <nav aria-label="On this page" className={styles.toc}>
          <p className={styles.tocTitle}>On this page</p>
          <ul>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
