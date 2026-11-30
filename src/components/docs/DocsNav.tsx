"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { DOCS_NAV } from "./shared";
import styles from "./DocsNav.module.css";

/** Section nav: a sticky column on desktop, a disclosure on phones. */
export function DocsNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const id = useId();

  // Close the phone menu after navigating (adjusting state during render, not in an effect).
  const [seen, setSeen] = useState(pathname);
  if (seen !== pathname) {
    setSeen(pathname);
    setOpen(false);
  }

  const current = DOCS_NAV.find((l) => l.href === pathname)?.label ?? "Docs";

  return (
    <nav aria-label="Documentation" className={styles.nav}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{current}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true" data-open={open || undefined}>
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      <ul id={id} className={styles.list} data-open={open || undefined}>
        {DOCS_NAV.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className={styles.link}
              aria-current={pathname === l.href ? "page" : undefined}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
