import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { DocsNav } from "@/components/docs/DocsNav";
import ui from "../ui.module.css";
import styles from "./docs.module.css";

export const metadata: Metadata = {
  title: { default: "API docs", template: "%s · PrisX AI API docs" },
  description: "Documentation for the PrisX AI API: turn a song into a maimai DX chart with MPR 4.1 (Sonata 4.1 SFT).",
  robots: { index: true, follow: true },
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.top}>
        <div className={styles.topInner}>
          <Link href="/docs" className={styles.brand} aria-label="PrisX AI API docs">
            <Wordmark />
            <span className={styles.docsTag}>Docs</span>
          </Link>
          <nav aria-label="Account" className={styles.topLinks}>
            <Link href="/dashboard" className={styles.topLink}>
              Console
            </Link>
            <Link href="/login" className={`${ui.pill} ${ui.pillLight} ${ui.pillSm}`}>
              Sign in
            </Link>
          </nav>
        </div>
      </header>
      <div className={styles.body}>
        <DocsNav />
        <main id="main" className={styles.main}>
          {children}
        </main>
      </div>
    </div>
  );
}
