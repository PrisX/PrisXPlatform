import styles from "./console.module.css";
import { CopyButton } from "./CopyButton";

/** A terminal-style inset with a label and a copy button. Mono is for code only. */
export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className={styles.code}>
      <div className={styles.codeBar}>
        <span>{label}</span>
        <CopyButton text={code} label="Copy" />
      </div>
      <pre tabIndex={0} aria-label={label}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
