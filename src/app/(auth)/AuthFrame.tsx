import type { ReactNode } from "react";
import type { Motif } from "@/components/art/Art";
import { ArtPanel, type Tone } from "@/components/art/ArtPanel";
import styles from "./auth.module.css";

/**
 * Sign-in and no-access share one frame: a single card, a flat collage panel with one engraved
 * figure on its left (on top, on narrow screens) and the page's content on its right. Each page
 * brings its own motif and hue. The art is decoration only.
 */
export function AuthFrame({ art, children }: { art: { motif: Motif; tone: Tone }; children: ReactNode }) {
  return (
    <main className={styles.page} id="main">
      <div className={`${styles.paper} graph-paper`} aria-hidden="true" />
      <div className={styles.frame}>
        <ArtPanel motif={art.motif} tone={art.tone} id={`auth-${art.motif}`} className={styles.art} />
        {children}
      </div>
      <footer className={styles.footer}>PrisX AI Platform · Closed beta</footer>
    </main>
  );
}
