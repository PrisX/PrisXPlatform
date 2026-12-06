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
        lede="Upload audio, choose difficulties and levels, and MPR 3.0 Maestro writes a simai chart for each one. Switch between Locked Precision and Expressive Joint, steer era or charter style, or compare with MPR 2.2 and 2.0 anytime. You'll see the cost in credits before anything is charged."
      />
      <div className={styles.strip} aria-hidden="true">
        <ArtPanel motif="wave" tone="sky" id="pg-audio" />
        <ArtPanel motif="maestro" tone="coral" id="pg-model" className={styles.stripMid} />
        <ArtPanel motif="simai" tone="saffron" id="pg-chart" />
      </div>
      <Playground initialJob={activeJob} balanceCents={user.balanceCents} />
    </>
  );
}
