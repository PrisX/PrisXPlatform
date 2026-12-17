import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType } from "react";
import ui from "@/app/ui.module.css";
import type { Motif } from "@/components/art/Art";
import { ArtPanel, type Tone } from "@/components/art/ArtPanel";
import { ActivityChart } from "@/components/console/ActivityChart";
import { ChartsTable } from "@/components/console/ChartsTable";
import { CodeBlock } from "@/components/console/CodeBlock";
import c from "@/components/console/console.module.css";
import { Greeting } from "@/components/console/Greeting";
import {
  ArrowRight,
  ArrowUpRight,
  CodeIcon,
  GaugeIcon,
  ModelsIcon,
  NewsIcon,
  PlaygroundIcon,
  RlhfIcon,
} from "@/components/console/Icons";
import { EmptyState, PageHead, Section } from "@/components/console/Page";
import { Ring, StatCard } from "@/components/console/Stats";
import {
  MAX_AUDIO_SECONDS,
  MODELS,
  PRICE_CENTS_PER_AUDIO_MINUTE,
  RLHF_EDIT_REWARD_CENTS,
  RLHF_REWRITE_REWARD_CENTS,
  RLHF_VOTE_REWARD_CENTS,
} from "@/lib/config";
import { listApiKeys } from "@/lib/apikeys";
import { listJobs, serializeJob } from "@/lib/jobs";
import { formatUsd } from "@/lib/pricing";
import { NEWS_ENTRIES } from "@/lib/releases";
import { apiBase, currentUser } from "../current-user";
import { overviewStats, recentJobStamps } from "../queries";
import styles from "./dashboard.module.css";

export const metadata: Metadata = { title: "Overview" };

const ACTIVITY_DAYS = 14;

const QUICK_START = `# 1. Send a song. The cost is taken from your credits when the job is created.
curl https://api.prisx.tech/v1/charts \\
  -H "x-api-key: $PRISX_API_KEY" \\
  -F "audio=@song.mp3" \\
  -F 'charts=[{"difficulty":"MASTER","level":13.7}]'

# 2. Poll the job every 5-10 seconds until "status" is "succeeded".
curl https://api.prisx.tech/v1/charts/$CHART_ID \\
  -H "x-api-key: $PRISX_API_KEY"

# 3. Download the zip (maidata.txt and track.mp3).
curl -o chart.zip https://api.prisx.tech/v1/charts/$CHART_ID/content \\
  -H "x-api-key: $PRISX_API_KEY"`;

type ModelCard = {
  key: string;
  name: string;
  chip?: string;
  tags: string[];
  note: string;
  motif: Motif;
  tone: Tone;
};

const RESOURCES: {
  title: string;
  body: string;
  href: string;
  action: string;
  Icon: ComponentType<{ size?: number }>;
  external?: boolean;
}[] = [
  {
    title: "RLHF Arena",
    body: `Compare short 4-bar clips or improve them in simai. Earn $${formatUsd(RLHF_VOTE_REWARD_CENTS)}–$${formatUsd(RLHF_REWRITE_REWARD_CENTS)} per task with no cap.`,
    href: "/rlhf",
    action: "Open RLHF Arena",
    Icon: RlhfIcon,
  },
  {
    title: "Model Card",
    body: "Architecture, 16-song DX Eval v2.1 benchmarks, Base vs SFT guidance, and known limitations.",
    href: "/models",
    action: "Read Model Card",
    Icon: ModelsIcon,
  },
  {
    title: "Playground",
    body: "Upload a song, pick difficulties and levels, and preview the finished chart in your browser.",
    href: "/playground",
    action: "Open Playground",
    Icon: PlaygroundIcon,
  },
  {
    title: "API reference",
    body: "Create a chart job, poll it, and download the zip. Every field and status.",
    href: "/docs/charts",
    action: "Read the reference",
    Icon: CodeIcon,
    external: true,
  },
  {
    title: "News & changelog",
    body: "Release notes for Sonata 4.1 SFT, physics fixes, and platform updates.",
    href: "/news",
    action: "View news",
    Icon: NewsIcon,
  },
  {
    title: "Credits and limits",
    body: "How a chart is priced, what's refunded, and the limits on songs and jobs.",
    href: "/docs/credits",
    action: "See the limits",
    Icon: GaugeIcon,
    external: true,
  },
];

function minutes(seconds: number) {
  const m = seconds / 60;
  return m >= 100 ? Math.round(m).toString() : m.toFixed(1);
}

export default async function DashboardPage() {
  const user = await currentUser();
  const [{ data, statusChanged }, initialStats, stamps, keys] = await Promise.all([
    listJobs(user.id, { limit: 5 }),
    overviewStats(user.id),
    recentJobStamps(user.id, ACTIVITY_DAYS),
    listApiKeys(user.id),
  ]);
  // Re-read counts only if listJobs() settled/changed an active job during sync; otherwise 1 round trip.
  const { credits, jobs } = statusChanged ? await overviewStats(user.id) : initialStats;
  // The quick start leads for people who haven't called the API yet; once a key has been used it folds away.
  const usedApi = keys.some((k) => k.lastUsedAt);
  const recent = data.map((job) => serializeJob(job, apiBase()));
  const firstName = user.name.trim().split(/\s+/)[0] || "there";
  const model = MODELS[0];
  const left = Math.round((Math.min(user.balanceCents, credits.grantedCents) / Math.max(credits.grantedCents, 1)) * 100);

  const latestNews = NEWS_ENTRIES[0];
  const MODEL_CARDS: ModelCard[] = [
    {
      key: "sft",
      name: "Sonata 4.1 SFT",
      chip: "Default",
      tags: ["124M", "0/16 infeasible", "HandSim 3.0"],
      note: "Curated Stage-2 SFT with 53% fewer slide defects and smoother two-hand ergonomics. Songs up to " + MAX_AUDIO_SECONDS / 60 + " min.",
      motif: "choreo",
      tone: "coral",
    },
    {
      key: "base",
      name: "Sonata 4.1",
      chip: "Base",
      tags: ["Selectable", "Pre-SFT Base"],
      note: "Pretrained 124M 4-bar Slide-First base model for broader stylistic variety and A/B comparisons.",
      motif: "slide",
      tone: "sky",
    },
    {
      key: "aria",
      name: "Aria 4.1",
      tags: ["Acoustics", "200 Hz Transients"],
      note: "Mel-Band-RoFormer clean vocals, CQT-HPSS, MuQ-L8 and 200 Hz transients delivering 0.715 Onset F1.",
      motif: "wave",
      tone: "lilac",
    },
    {
      key: "rlhf",
      name: "RLHF Arena",
      chip: `+$${formatUsd(RLHF_VOTE_REWARD_CENTS)}–$${formatUsd(RLHF_REWRITE_REWARD_CENTS)}`,
      tags: ["No daily cap", "Live simai edit"],
      note: `Rate short 4-bar clips (+$${formatUsd(RLHF_VOTE_REWARD_CENTS)}) or fix phrasing in simai (+$${formatUsd(RLHF_EDIT_REWARD_CENTS)}–$${formatUsd(RLHF_REWRITE_REWARD_CENTS)}) to steer Sonata 4.2.`,
      motif: "hands",
      tone: "moss",
    },
  ];

  const quickStart = (
      <div className={`${c.panel} ${styles.quick}`}>
        <ol className={styles.steps}>
          <li>
            <span>
              <Link href="/keys">Create an API key</Link> and set it as <code>PRISX_API_KEY</code>.
            </span>
          </li>
          <li>
            <span>Send the audio with the charts you want. You get a chart job back right away.</span>
          </li>
          <li>
            <span>Poll the job, then download the zip once it has succeeded. Results are kept for 7 days.</span>
          </li>
          <li>
            <span>
              The <a href="/docs/charts">API reference</a> has every field and error.
            </span>
          </li>
        </ol>
        <CodeBlock code={QUICK_START} label="Shell" />
      </div>
  );

  const statusBits = [
    jobs.active && `${jobs.active} in progress`,
    jobs.failed && `${jobs.failed} failed`,
    jobs.cancelled && `${jobs.cancelled} cancelled`,
  ].filter(Boolean) as string[];

  return (
    <>
      <PageHead
        lead={<Greeting name={firstName} />}
        rest="Here's your studio at a glance."
        actions={
          <>
            <Link href="/rlhf" className={`${ui.pill} ${ui.pillDark}`}>
              RLHF Arena
            </Link>
            <Link href="/playground" className={`${ui.pill} ${ui.pillLight}`}>
              Open Playground
              <ArrowRight size={14} />
            </Link>
          </>
        }
      />

      {latestNews && (
        <aside className={styles.newsBar} aria-label="Latest release">
          <div className={styles.newsBarText}>
            <span className={styles.newsDate}>{latestNews.date}</span>
            <strong className={styles.newsTitle}>{latestNews.title}</strong>
          </div>
          <div className={styles.newsBarActions}>
            <Link href="/news" className={c.sectionLink}>
              All news <ArrowRight size={14} />
            </Link>
            <Link href="/models" className={c.sectionLink}>
              Model Card <ArrowRight size={14} />
            </Link>
          </div>
        </aside>
      )}

      <div className={styles.stats}>
        <StatCard
          id="stat-credits"
          label="Credit balance"
          chip="Free beta quota"
          value={`$${formatUsd(user.balanceCents)}`}
          context={
            credits.grantedCents > 0 ? (
              <>
                left of <span className="num">${formatUsd(credits.grantedCents)}</span> granted
              </>
            ) : (
              "No credits granted yet."
            )
          }
          aside={
            <Ring
              value={user.balanceCents}
              total={credits.grantedCents}
              label={
                credits.grantedCents > 0
                  ? `${left}% of your granted credits left: $${formatUsd(user.balanceCents)} of $${formatUsd(credits.grantedCents)}.`
                  : "No credits granted yet."
              }
            />
          }
          footer={
            <Link href="/billing#ledger">
              View ledger <ArrowRight size={13} />
            </Link>
          }
        />

        <StatCard
          id="stat-charts"
          label="Songs charted"
          chip="All time"
          value={jobs.succeeded}
          context={
            jobs.succeeded > 0 ? (
              <>
                <span className="num">{jobs.difficulties}</span> {jobs.difficulties === 1 ? "difficulty" : "difficulties"}{" "}
                written
              </>
            ) : (
              "Your first finished chart is counted here."
            )
          }
          footer={
            <>
              <span>{statusBits.length ? statusBits.join(" · ") : "Nothing in progress"}</span>
              <Link href="/charts">
                All charts <ArrowRight size={13} />
              </Link>
            </>
          }
        />

        <StatCard
          id="stat-audio"
          label="Audio charted"
          chip="All time"
          value={minutes(jobs.audioSeconds)}
          unit="min"
          context={
            credits.spentCents > 0 ? (
              <>
                <span className="num">${formatUsd(credits.spentCents)}</span> in credits used, after refunds
              </>
            ) : (
              "No credits used yet."
            )
          }
          footer={
            <>
              <span>
                <span className="num">${formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE)}</span> per audio minute, per chart
              </span>
              <Link href="/billing#pricing">
                Pricing <ArrowRight size={13} />
              </Link>
            </>
          }
        />
      </div>

      <div className={styles.activity}>
        <ActivityChart stamps={stamps} days={ACTIVITY_DAYS} />
      </div>

      <Section
        id="recent"
        title="Recent charts"
        aside={
          recent.length > 0 && (
            <Link href="/charts" className={c.sectionLink}>
              All charts <ArrowRight size={14} />
            </Link>
          )
        }
      >
        {recent.length > 0 ? (
          <ChartsTable jobs={recent} caption="Your five most recent chart jobs" />
        ) : (
          <EmptyState
            title="No charts yet"
            art={<ArtPanel motif="lanes" tone="saffron" id="empty-recent" />}
            action={
              <Link href="/playground" className={`${ui.pill} ${ui.pillLight} ${ui.pillSm}`}>
                Make your first chart
                <ArrowRight size={14} />
              </Link>
            }
          >
            Charts you make in the Playground or through the API show up here, with their status and cost.
          </EmptyState>
        )}
      </Section>

      <Section
        id="model"
        title="Models"
        rest="Aria 4.1 + Sonata 4.1, audited by HandSim 3.0."
        aside={
          <Link href="/models" className={c.sectionLink}>
            Full Model Card <ArrowRight size={14} />
          </Link>
        }
      >
        <ul className={styles.models}>
          {MODEL_CARDS.map((m, i) => (
            <li key={m.key} className={styles.model} data-lead={i === 0 || undefined}>
              <ArtPanel motif={m.motif} tone={m.tone} id={`model-${m.key}`} className={styles.modelArt} />
              <div className={styles.modelBody}>
                <div className={styles.modelHead}>
                  <h3 className={styles.modelName}>{m.name}</h3>
                  {m.chip && <span className={styles.modelChip}>{m.chip}</span>}
                </div>
                <p className={styles.modelNote}>{m.note}</p>
                <ul className={styles.tags} aria-label="Tags">
                  {m.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {i === 0 && <code className={styles.modelId}>{model.id}</code>}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="quick-start"
        title="Get started"
        rest={usedApi ? "You've called the API already." : "Call the API from your own code."}
      >
        {usedApi ? (
          <details className={styles.fold}>
            <summary>Show the quick start</summary>
            {quickStart}
          </details>
        ) : (
          quickStart
        )}
      </Section>

      <Section id="resources" title="Resources">
        <ul className={styles.resources}>
          {RESOURCES.map(({ title, body, href, action, Icon, external }) => (
            <li key={href} className={styles.resource}>
              <h3 className={styles.resourceTitle}>
                <Icon size={16} />
                {title}
              </h3>
              <p className={styles.resourceBody}>{body}</p>
              {external ? (
                <a href={href} className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`} target="_blank" rel="noopener">
                  {action}
                  <ArrowUpRight size={14} />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link href={href} className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
                  {action}
                  <ArrowRight size={14} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
