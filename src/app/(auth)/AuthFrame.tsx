import Link from "next/link";
import type { ReactNode } from "react";
import type { Motif } from "@/components/art/Art";
import { ArtPanel, type Tone } from "@/components/art/ArtPanel";
import { ArrowUpRight } from "@/components/console/Icons";
import { Wordmark } from "@/components/Wordmark";
import styles from "./auth.module.css";

export type SpecItem = { label: string; value: string };

/**
 * Shared editorial studio stage for /login and /no-access: quiet top utility chrome, a framed
 * engraved specimen plate on the left (compact banner on mobile), and the page's primary
 * interaction column on the right.
 */
export function AuthFrame({
  art,
  plate,
  children,
}: {
  art: { motif: Motif; tone: Tone };
  plate: { kicker: string; tag: string; specs: SpecItem[] };
  children: ReactNode;
}) {
  return (
    <main className={styles.page} id="main">
      <div className={`${styles.paper} graph-paper`} aria-hidden="true" />

      <header className={styles.topbar}>
        <Link href="/login" className={styles.topBrand}>
          <Wordmark />
          <span>Platform</span>
        </Link>
        <nav className={styles.topLinks} aria-label="Platform links">
          <Link href="/docs" className={styles.topLink}>
            Docs
          </Link>
          <a href="https://prisx.tech" target="_blank" rel="noreferrer" className={styles.topLink}>
            prisx.tech
            <ArrowUpRight size={13} />
          </a>
        </nav>
      </header>

      <div className={styles.stage}>
        <aside className={styles.specimen} aria-hidden="true">
          <div className={styles.plateBar}>
            <span className={styles.plateKicker}>
              <span className={styles.plateTick}>+</span>
              {plate.kicker}
            </span>
            <span className={styles.plateTag}>{plate.tag}</span>
          </div>

          <div className={styles.artWell}>
            <ArtPanel motif={art.motif} tone={art.tone} id={`auth-${art.motif}`} className={styles.art} />
          </div>

          <dl className={styles.specStrip}>
            {plate.specs.map((item) => (
              <div key={item.label} className={styles.specCell}>
                <dt className={styles.specLabel}>{item.label}</dt>
                <dd className={styles.specValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        {children}
      </div>

      <footer className={styles.footer}>
        <span>PrisX AI Platform · Non-commercial research beta</span>
        <span className={styles.footerMono}>MPR 2.5 · simai</span>
      </footer>
    </main>
  );
}
