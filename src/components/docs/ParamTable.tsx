import type { ReactNode } from "react";
import styles from "./ParamTable.module.css";

export type Param = { name: string; required?: boolean; type?: string; desc: ReactNode };

/** Field reference. Scrolls inside its own frame on narrow screens. */
export function ParamTable({ rows, caption }: { rows: Param[]; caption: string }) {
  return (
    <div className={styles.frame} tabIndex={0} role="region" aria-label={caption}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Field</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row">
                <code>{r.name}</code>
                <span className={styles.meta}>
                  {[r.type, r.required === undefined ? null : r.required ? "required" : "optional"]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </th>
              <td>{r.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
