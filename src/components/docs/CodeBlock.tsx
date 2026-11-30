import { CopyButton } from "./CopyButton";
import styles from "./code.module.css";

/** A terminal-style block: ink inset, mono text, scrolls inside itself. */
export function CodeBlock({ code, label }: { code: string; label?: string }) {
  const text = code.replace(/\n$/, "");
  return (
    <div className={styles.block}>
      <div className={styles.bar}>
        <span className={styles.label}>{label ?? ""}</span>
        <CopyButton text={text} />
      </div>
      {/* tabIndex so keyboard users can scroll a long line */}
      <pre className={styles.pre} tabIndex={0} aria-label={label ? `${label} code` : "Code"}>
        <code>{text}</code>
      </pre>
    </div>
  );
}
