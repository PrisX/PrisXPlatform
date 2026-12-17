import type { Metadata } from "next";
import { ArtPanel } from "@/components/art/ArtPanel";
import { PageHead } from "@/components/console/Page";
import { isTerminal, listJobs, serializeJob } from "@/lib/jobs";
import { apiBase, currentUser } from "../current-user";
import { Playground } from "./Playground";
import styles from "./playground.module.css";

export const metadata: Metadata = { title: "Playground" };

export default async function PlaygroundPage() {
  const user = await currentUser();
  // One job runs at a time per user: if it's still going, pick it up where the user left it.
  const { data } = await listJobs(user.id, { limit: 1 });
  const latest = data[0];
  const activeJob = latest && !isTerminal(latest.status) ? serializeJob(latest, apiBase()) : null;

  return (
    <>
      <PageHead
        lead="Playground."
        rest="Turn a song into a chart."
        lede="Upload audio, choose difficulties and levels, and MPR 4.1 (Sonata 4.1 SFT) writes a simai chart for each one — then preview it right in your browser or download the zip. Switch to Sonata 4.1 Base anytime."
      />
      <div className={styles.strip} aria-hidden="true">
        <ArtPanel motif="wave" tone="lilac" id="pg-audio" />
        <ArtPanel motif="choreo" tone="coral" id="pg-model" className={styles.stripMid} />
        <ArtPanel motif="simai" tone="sky" id="pg-chart" />
      </div>
      <Playground initialJob={activeJob} balanceCents={user.balanceCents} />
    </>
  );
}
