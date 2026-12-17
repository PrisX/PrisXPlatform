import type { Metadata } from "next";
import Link from "next/link";
import { ArtPanel } from "@/components/art/ArtPanel";
import c from "@/components/console/console.module.css";
import { Credits } from "@/components/console/Credits";
import { LocalTime } from "@/components/console/LocalTime";
import { EmptyState, PageHead, Section } from "@/components/console/Page";
import { Ring, StatCard } from "@/components/console/Stats";
import {
  BETA_GRANT_CENTS,
  MAX_AUDIO_SECONDS,
  MIN_BILLED_SECONDS,
  PRICE_CENTS_PER_AUDIO_MINUTE,
} from "@/lib/config";
import { listLedger } from "@/lib/credits";
import { billedSeconds, chartCostCents, formatUsd } from "@/lib/pricing";
import { currentUser } from "../current-user";
import { creditSummary } from "../queries";
import styles from "./billing.module.css";
import { RedeemCodeBox } from "./RedeemCodeBox";

export const metadata: Metadata = { title: "Credits" };

const LEDGER_ROWS = 100;

const KIND: Record<string, string> = {
  grant: "Grant",
  charge: "Charge",
  refund: "Refund",
  adjust: "Adjustment",
  rlhf_reward: "RLHF Reward",
};

/** The worked example from the API docs: a 2:34 song (154.2 s). */
const EXAMPLE_SECONDS = 154.2;

export default async function BillingPage() {
  const user = await currentUser();
  const [ledger, summary] = await Promise.all([listLedger(user.id, LEDGER_ROWS), creditSummary(user.id)]);
  const left = Math.round((Math.min(user.balanceCents, summary.grantedCents) / Math.max(summary.grantedCents, 1)) * 100);

  const billed = billedSeconds(EXAMPLE_SECONDS);
  const oneChart = chartCostCents(EXAMPLE_SECONDS);
  const exact = ((billed * PRICE_CENTS_PER_AUDIO_MINUTE) / 60 / 100).toFixed(4);

  return (
    <>
      <PageHead
        lead="Credits."
        rest="A free quota for the closed beta."
        lede="Credits measure how much MPR you can use. They're counted in US-dollar units so the cost of a chart is easy to read, but they aren't money."
      />

      <div className={styles.stats}>
        <StatCard
          id="stat-available"
          label="Available"
          chip="Free beta quota"
          value={`$${formatUsd(user.balanceCents)}`}
          unit="credits"
          context={
            summary.grantedCents > 0 ? (
              <>
                left of <span className="num">${formatUsd(summary.grantedCents)}</span> granted
              </>
            ) : (
              "No credits granted yet."
            )
          }
          aside={
            <Ring
              value={user.balanceCents}
              total={summary.grantedCents}
              label={
                summary.grantedCents > 0
                  ? `${left}% of your granted credits left: $${formatUsd(user.balanceCents)} of $${formatUsd(summary.grantedCents)}.`
                  : "No credits granted yet."
              }
            />
          }
        />
        <StatCard
          id="stat-granted"
          label="Granted"
          chip="All time"
          value={`$${formatUsd(summary.grantedCents)}`}
          context={
            <>
              A one-time <Credits cents={BETA_GRANT_CENTS} word={false} /> beta grant when you first pass the closed-beta
              check, plus any RLHF rewards or adjustments.
            </>
          }
        />
        <StatCard
          id="stat-used"
          label="Used"
          chip="All time"
          value={`$${formatUsd(summary.spentCents)}`}
          context={
            summary.refundedCents > 0 ? (
              <>
                After <span className="num">${formatUsd(summary.refundedCents)}</span> refunded for failed or cancelled
                jobs.
              </>
            ) : (
              "Charged when a job starts. Failed or cancelled jobs are refunded in full."
            )
          }
        />
      </div>

      <RedeemCodeBox />

      <section id="non-commercial" className={styles.notice} aria-labelledby="nc-title">
        <ArtPanel motif="eclipse" tone="moss" id="nc-art" className={styles.noticeArt} />
        <div className={styles.noticeText}>
          <h2 id="nc-title" className={styles.noticeTitle}>
            Non-commercial.
            <span> Nothing here is for sale.</span>
          </h2>
          <p>
            PrisX AI is a non-commercial research lab. Credits are a free closed-beta quota in US-dollar units. They
            cannot be purchased, sold, transferred or exchanged for money, and there is no payment method on the
            platform.
          </p>
        </div>
      </section>

      <Section id="ledger" title="Ledger" rest={`Your last ${LEDGER_ROWS} changes, newest first.`}>
        {ledger.length > 0 ? (
          <div className={c.tableWrap}>
            <table className={c.table}>
              <caption className="visually-hidden">Credit ledger</caption>
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Type</th>
                  <th scope="col">Note</th>
                  <th scope="col">Chart</th>
                  <th scope="col" className={c.right}>
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {ledger.map((row) => (
                  <tr key={row.id}>
                    <td className={`${c.nowrap} ${c.muted}`}>
                      <LocalTime iso={row.createdAt.toISOString()} />
                    </td>
                    <td>
                      <span className={c.chip}>{KIND[row.kind] ?? row.kind}</span>
                    </td>
                    <td className={styles.note}>{row.note ?? "—"}</td>
                    <td>
                      {row.jobId ? (
                        <Link href={`/charts/${row.jobId}`} prefetch={false} className={styles.jobLink}>
                          <code className={c.mono}>{row.jobId}</code>
                        </Link>
                      ) : (
                        <span className={c.faint}>{"—"}</span>
                      )}
                    </td>
                    <td className={`${c.right} ${c.nowrap}`} data-sign={row.amountCents < 0 ? "minus" : "plus"}>
                      <Credits cents={row.amountCents} word={false} signed className={styles.delta} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="Nothing here yet">Your beta grant, charges and refunds will be listed here.</EmptyState>
        )}
      </Section>

      <Section id="pricing" title="Pricing" rest="How a chart is priced.">
        <div className={styles.pricing}>
          <div className={c.panel}>
            <p className={styles.rule}>
              <span className="num">${formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE)}</span> per minute of audio, per chart.
            </p>
            <ul className={styles.rules}>
              <li>Each difficulty you ask for is one chart, and each chart is billed for the whole song.</li>
              <li>Billed by the second, then rounded up to the next cent.</li>
              <li>
                Songs shorter than {MIN_BILLED_SECONDS} seconds are billed as {MIN_BILLED_SECONDS} seconds. Songs can be
                up to {MAX_AUDIO_SECONDS / 60} minutes.
              </li>
              <li>The cost is taken when a job starts. Failed or cancelled jobs are refunded in full.</li>
            </ul>
          </div>

          <figure className={`${c.panel} ${styles.example}`}>
            <figcaption className={styles.exampleTitle}>
              Worked example<span>: a 2:34 song, MASTER only</span>
            </figcaption>
            <dl className={c.fields}>
              <div>
                <dt>Song length</dt>
                <dd className="num">2:34 ({EXAMPLE_SECONDS} s)</dd>
              </div>
              <div>
                <dt>Billed</dt>
                <dd className="num">{billed} s, rounded up to the second</dd>
              </div>
              <div>
                <dt>One chart</dt>
                <dd className="num">
                  {billed} s × ${formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE)} / 60 s = ${exact}, rounded up to{" "}
                  <strong>${formatUsd(oneChart)}</strong>
                </dd>
              </div>
              <div>
                <dt>MASTER + Re:MASTER</dt>
                <dd className="num">
                  2 × ${formatUsd(oneChart)} = <strong>${formatUsd(oneChart * 2)}</strong>
                </dd>
              </div>
            </dl>
          </figure>
        </div>
      </Section>
    </>
  );
}
