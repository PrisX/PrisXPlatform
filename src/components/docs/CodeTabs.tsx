"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { CopyButton } from "./CopyButton";
import styles from "./code.module.css";

export type Sample = { label: string; code: string };

/** Language tabs over one example. Arrow keys, Home and End move between tabs. */
export function CodeTabs({ samples }: { samples: Sample[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const n = samples.length;
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  const current = samples[active];
  const text = current.code.replace(/\n$/, "");

  return (
    <div className={styles.block}>
      <div className={styles.bar}>
        <div role="tablist" aria-label="Language" className={styles.tabs}>
          {samples.map((s, i) => (
            <button
              key={s.label}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
            >
              {s.label}
            </button>
          ))}
        </div>
        <CopyButton text={text} />
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <pre className={styles.pre} tabIndex={0} aria-label={`${current.label} code`}>
          <code>{text}</code>
        </pre>
      </div>
    </div>
  );
}
