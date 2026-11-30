import Link from "next/link";
import styles from "@/app/(console)/console-layout.module.css";
import { ArrowUpRight } from "./Icons";

/** The console's footer: the non-commercial line, then Docs · Non-commercial notice · PrisX AI. */
export function ConsoleFooter() {
  return (
    <footer className={styles.footer}>
      <p>
        PrisX AI is a non-commercial research lab. Credits are a free closed-beta quota: they can&apos;t be
        purchased, sold, transferred or exchanged for money.
      </p>
      <nav aria-label="Footer" className={styles.footerLinks}>
        <a href="/docs">Docs</a>
        <span aria-hidden="true">·</span>
        <Link href="/billing#non-commercial">Non-commercial notice</Link>
        <span aria-hidden="true">·</span>
        <a href="https://prisx.tech" target="_blank" rel="noopener">
          PrisX AI
          <ArrowUpRight size={12} />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </nav>
    </footer>
  );
}
