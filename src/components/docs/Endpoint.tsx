import styles from "./Endpoint.module.css";

/** Method badge and path. Paper and ink tones only. */
export function Endpoint({ method, path }: { method: "GET" | "POST"; path: string }) {
  return (
    <p className={styles.endpoint}>
      <span className={styles.method} data-method={method}>
        {method}
      </span>
      <span className={styles.path}>{path}</span>
    </p>
  );
}
