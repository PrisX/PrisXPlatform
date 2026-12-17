import type { Metadata } from "next";
import Link from "next/link";
import ui from "@/app/ui.module.css";
import { ArrowRight } from "@/components/console/Icons";
import { PageHead } from "@/components/console/Page";
import { NEWS_ENTRIES } from "@/lib/releases";
import styles from "./news.module.css";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return (
    <>
      <PageHead
        lead="News."
        rest="Model releases, physics audits and platform milestones."
        lede="Every major change to Sonata, Aria, HandSim physics and the PrisX Platform, recorded with exact benchmark numbers."
        actions={
          <>
            <Link href="/models" className={`${ui.pill} ${ui.pillDark}`}>
              Model Card
            </Link>
            <Link href="/rlhf" className={`${ui.pill} ${ui.pillLight}`}>
              Open RLHF Arena
              <ArrowRight size={14} />
            </Link>
          </>
        }
      />

      <ol className={styles.feed}>
        {NEWS_ENTRIES.map((entry) => (
          <li key={entry.id} id={entry.id} className={styles.entry}>
            <div className={styles.meta}>
              <time className={styles.date} dateTime={entry.date}>
                {entry.date}
              </time>
              <span className={styles.category}>{entry.category}</span>
            </div>
            <article className={styles.body}>
              <h2 className={styles.entryTitle}>{entry.title}</h2>
              <p className={styles.summary}>{entry.summary}</p>
              <ul className={styles.highlights}>
                {entry.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {entry.cta && (
                <div className={styles.actions}>
                  <Link href={entry.cta.href} className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
                    {entry.cta.label}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}
