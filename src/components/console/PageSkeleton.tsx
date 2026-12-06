import styles from "./skeleton.module.css";

/** Minimal dark-theme route transition skeleton for console and admin pages. */
export function PageSkeleton() {
  return (
    <div className={styles.wrap} aria-busy="true" aria-label="Loading page">
      <span className="visually-hidden">Loading…</span>
      <div className={styles.head} aria-hidden="true">
        <div className={`${styles.bar} ${styles.title}`} />
        <div className={`${styles.bar} ${styles.sub}`} />
      </div>
      <div className={styles.cards} aria-hidden="true">
        <div className={styles.card} />
        <div className={styles.card} />
        <div className={styles.card} />
      </div>
      <div className={styles.panel} aria-hidden="true">
        <div className={`${styles.row} ${styles.rowWide}`} />
        <div className={`${styles.row} ${styles.rowMid}`} />
        <div className={`${styles.row} ${styles.rowWide}`} />
        <div className={`${styles.row} ${styles.rowShort}`} />
      </div>
    </div>
  );
}
