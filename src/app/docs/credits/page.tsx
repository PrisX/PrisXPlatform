import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/docs/Callout";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { CodeTabs } from "@/components/docs/CodeTabs";
import { DocPage } from "@/components/docs/DocPage";
import { Endpoint } from "@/components/docs/Endpoint";
import { ParamTable } from "@/components/docs/ParamTable";
import { BASE_URL } from "@/components/docs/shared";
import {
  AUDIO_EXTENSIONS,
  BETA_GRANT_CENTS,
  MAX_ACTIVE_JOBS_PER_USER,
  MAX_AUDIO_BYTES,
  MAX_AUDIO_SECONDS,
  MAX_CHARTS_PER_JOB,
  MIN_BILLED_SECONDS,
  PRICE_CENTS_PER_AUDIO_MINUTE,
  RLHF_EDIT_REWARD_CENTS,
  RLHF_REWRITE_REWARD_CENTS,
  RLHF_VOTE_REWARD_CENTS,
} from "@/lib/config";
import { billedSeconds, formatUsd, jobCostCents } from "@/lib/pricing";

export const metadata: Metadata = { title: "Credits and limits" };

const EXAMPLE_SECONDS = 154.2; // a 2:34 song
const one = jobCostCents(EXAMPLE_SECONDS, 1);
const two = jobCostCents(EXAMPLE_SECONDS, 2);

export default function CreditsPage() {
  return (
    <DocPage
      toc={[
        { id: "non-commercial", label: "Non-commercial notice" },
        { id: "pricing", label: "Pricing" },
        { id: "grant", label: "Beta grant and refunds" },
        { id: "balance", label: "Check your balance" },
        { id: "limits", label: "Limits" },
      ]}
    >
      <h1>
        <span className="hl-lead">Credits and limits.</span>{" "}
        <span className="hl-rest">A free beta quota, counted in dollars.</span>
      </h1>
      <p>
        Every chart uses credits, and every account starts with a one-time grant. This page covers what a chart costs
        and the limits that apply to a request.
      </p>

      <h2 id="non-commercial">Non-commercial notice</h2>
      <Callout kind="warning" title="Credits are not money">
        <p>
          PrisX AI is a non-commercial research lab. Credits are a free closed-beta usage quota, counted in US-dollar
          units. They cannot be purchased, sold, transferred or exchanged for money, and the platform takes no
          payments.
        </p>
      </Callout>

      <h2 id="pricing">Pricing</h2>
      <p>
        A chart costs <strong>${formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE)} per minute of audio, per chart</strong> (that
        is, per difficulty). Time is billed by the second, with a minimum of {MIN_BILLED_SECONDS} seconds per chart,
        and the total is rounded up to the cent. Each requested difficulty is billed for the full song.
      </p>
      <p>Worked examples for a 2:34 song (154.2 seconds, billed as {billedSeconds(EXAMPLE_SECONDS)} seconds):</p>
      <ParamTable
        caption="Worked pricing examples"
        rows={[
          { name: "MASTER only", desc: <>1 chart, <strong>${formatUsd(one)}</strong></> },
          { name: "MASTER + Re:MASTER", desc: <>2 charts, <strong>${formatUsd(two)}</strong></> },
        ]}
      />
      <p>
        To check a price before you commit, call <Link href="/docs/charts#estimate">estimate</Link>. It returns the
        cost and your balance without creating a job.
      </p>

      <h2 id="grant">Beta grant and refunds</h2>
      <ul>
        <li>
          Each new account receives a one-time <strong>${formatUsd(BETA_GRANT_CENTS)}</strong> beta grant the first
          time it passes the access check.
        </li>
        <li>
          You can earn additional credits in the <Link href="/rlhf">RLHF Arena</Link> by rating 4-bar blind clips (
          <strong>+${formatUsd(RLHF_VOTE_REWARD_CENTS)}</strong>), editing a candidate in simai (
          <strong>+${formatUsd(RLHF_EDIT_REWARD_CENTS)}</strong>), or authoring a clip from scratch (
          <strong>+${formatUsd(RLHF_REWRITE_REWARD_CENTS)}</strong>), with no daily cap.
        </li>
        <li>The cost is charged when a chart job is created.</li>
        <li>A job that fails or is cancelled is refunded in full.</li>
      </ul>

      <h2 id="balance">Check your balance</h2>
      <Endpoint method="GET" path="/v1/balance" />
      <CodeTabs
        samples={[
          { label: "curl", code: `curl ${BASE_URL}/v1/balance \\\n  -H "x-api-key: $PRISX_API_KEY"` },
          {
            label: "Python",
            code: `import os
import requests

r = requests.get(
    "${BASE_URL}/v1/balance",
    headers={"x-api-key": os.environ["PRISX_API_KEY"]},
)
print(r.json()["available"])`,
          },
          {
            label: "JavaScript",
            code: `const res = await fetch("${BASE_URL}/v1/balance", {
  headers: { "x-api-key": process.env.PRISX_API_KEY },
});
console.log((await res.json()).available);`,
          },
        ]}
      />
      <CodeBlock
        label="200 OK"
        code={`{
  "object": "balance",
  "available": "7.41",
  "currency": "USD",
  "note": "Credits are a free usage quota for the PrisX AI closed beta. They cannot be bought, sold, transferred or exchanged."
}`}
      />
      <p>
        Amounts are strings with two decimals, so they never pick up floating-point error. If a request costs more
        than your balance, it is refused with <code>402 insufficient_credits_error</code>.
      </p>

      <h2 id="limits">Limits</h2>
      <ParamTable
        caption="Request limits"
        rows={[
          { name: "Song length", desc: <>Up to {MAX_AUDIO_SECONDS / 60} minutes.</> },
          { name: "File size", desc: <>Up to {MAX_AUDIO_BYTES / 1024 / 1024} MB.</> },
          { name: "Formats", desc: <>{AUDIO_EXTENSIONS.map((e) => e.slice(1)).join(", ")}.</> },
          {
            name: "Charts per request",
            desc: <>Up to {MAX_CHARTS_PER_JOB}, one per difficulty.</>,
          },
          {
            name: "Jobs in progress",
            desc: (
              <>
                {MAX_ACTIVE_JOBS_PER_USER === 1 ? "One" : MAX_ACTIVE_JOBS_PER_USER} at a time. A second request while a
                job is queued or running returns <code>429 rate_limit_error</code>. Wait for it to finish or cancel it.
              </>
            ),
          },
          { name: "Result retention", desc: <>Finished zips are kept for 7 days.</> },
        ]}
      />
    </DocPage>
  );
}
