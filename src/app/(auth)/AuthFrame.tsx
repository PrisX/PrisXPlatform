import Link from "next/link";
import type { ReactNode } from "react";
import type { Motif } from "@/components/art/Art";
import { ArtPanel, type Tone } from "@/components/art/ArtPanel";
import { ArrowUpRight } from "@/components/console/Icons";
import styles from "./auth.module.css";

/**
 * Sign-in and no-access share one unified centered card on graph-paper ink: a seamless flat
 * collage panel with an engraved figure on the left (top on narrow screens) and the content
 * column on the right.
 */
export function AuthFrame({
  art,
  stamp,
  children,
}: {
  art: { motif: Motif; tone: Tone };
  stamp: { topLeft: string; topRight: string; bottomLeft: string; bottomRight: string };
  children: ReactNode;
}) {
  return (
    <main className={styles.page} id="main">
      <div className={`${styles.paper} graph-paper`} aria-hidden="true" />
      <div className={styles.frame}>
        <div className={styles.artWrap} aria-hidden="true">
          <div className={styles.plateStampTop}>
            <span>{stamp.topLeft}</span>
            <span>{stamp.topRight}</span>
          </div>
          <ArtPanel motif={art.motif} tone={art.tone} id={`auth-${art.motif}`} className={styles.art} />
          <div className={styles.plateStampBottom}>
            <span>{stamp.bottomLeft}</span>
            <span>{stamp.bottomRight}</span>
          </div>
        </div>
        {children}
      </div>
      <footer className={styles.footer}>
        <span>PrisX AI Platform · Closed beta</span>
        <span className={styles.footerSep} aria-hidden="true">
          ·
        </span>
        <Link href="/docs" className={styles.footerLink}>
          Docs
        </Link>
        <span className={styles.footerSep} aria-hidden="true">
          ·
        </span>
        <a href="https://prisx.tech" target="_blank" rel="noreferrer" className={styles.footerLink}>
          prisx.tech
          <ArrowUpRight size={12} />
        </a>
      </footer>
    </main>
  );
}
