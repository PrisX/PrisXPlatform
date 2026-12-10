import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/components/admin/admin.module.css";
import { CancelJob } from "@/components/admin/JobControls";
import { JobLog } from "@/components/admin/JobLog";
import { RERANK_LABEL } from "@/components/admin/labels";
import { Person } from "@/components/admin/Person";
import c from "@/components/console/console.module.css";
import { ChartPlayerButton } from "@/components/console/ChartPlayerDialog";
import { CopyButton } from "@/components/console/CopyButton";
import { Credits } from "@/components/console/Credits";
import { DownloadButton } from "@/components/console/DownloadButton";
import { ArrowLeft } from "@/components/console/Icons";
import { LocalTime } from "@/components/console/LocalTime";
import { DifficultyChips, formatDuration, Section } from "@/components/console/Page";
import { StatusPill } from "@/components/console/StatusPill";
import { controlLabel, MODELS } from "@/lib/config";
import { isTerminal } from "@/lib/jobs";
import { originLog } from "@/lib/origin";
import { formatUsd } from "@/lib/pricing";
import { currentAdmin } from "../../current-admin";
import { getAnyJob } from "../../queries";

export const metadata: Metadata = { title: "Job · Admin" };

const iso = (d: Date | null) => d?.toISOString() ?? null;

function kb(bytes: number | null): string {
  if (bytes == null) return "—";
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

function elapsed(from: Date | null, to: Date | null): string | null {
  if (!from || !to) return null;
  const s = Math.max(0, Math.round((to.getTime() - from.getTime()) / 1000));
  return s >= 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s} s`;
}

export default async function AdminJobPage({ params }: PageProps<"/admin/jobs/[id]">) {
  await currentAdmin();
  const { id } = await params;
  const found = await getAnyJob(id);
  if (!found) notFound();
  const { job } = found;
  const log = job.originJobId ? await originLog(job.originJobId) : null;
  const fetchedAt = new Date().toISOString();
  const model = MODELS.find((m) => m.id === job.model);
  const active = !isTerminal(job.status);
  const run = elapsed(job.startedAt, job.finishedAt);

  return (
    <>
      <Link href="/admin/jobs" className={styles.back}>
        <ArrowLeft size={14} />
        All jobs
      </Link>

      <header className={c.head}>
        <div className={c.headText}>
          <h1 className={c.title}>
            <span className="hl-lead">{job.title}</span>
            {job.artist && <span className="hl-rest"> {job.artist}</span>}
          </h1>
          <div className={styles.profileMeta}>
            <StatusPill status={job.status} />
            {job.stage && <span>{job.stage}</span>}
            <code className={`${c.mono} ${c.faint}`}>{job.id}</code>
            <CopyButton text={job.id} label="Copy id" />
          </div>
        </div>
        <div className={c.headActions}>
          {active && <CancelJob jobId={job.id} cost={formatUsd(job.costCents - job.refundedCents)} />}
          {job.status === "succeeded" && (
            <>
              <ChartPlayerButton
                jobId={job.id}
                title={job.title}
                artist={job.artist}
                difficulties={job.charts.map((ch) => ch.difficulty)}
                src={`/admin/jobs/${encodeURIComponent(job.id)}/download`}
              />
              <DownloadButton jobId={job.id} src={`/admin/jobs/${encodeURIComponent(job.id)}/download`} />
            </>
          )}
        </div>
      </header>

      {job.error && (
        <div className={styles.jobError}>
          <p className={c.error} role="status">
            {job.error}
          </p>
        </div>
      )}

      <section className={c.panel} aria-labelledby="job-fields">
        <h2 id="job-fields" className={styles.panelTitle}>
          Job
        </h2>
        <dl className={c.fields}>
          <div>
            <dt>User</dt>
            <dd>
              <Person id={job.userId} name={found.userName} image={found.userImage} sub={found.userEmail} />
            </dd>
          </div>
          <div>
            <dt>Charts</dt>
            <dd>
              <DifficultyChips charts={job.charts} />
            </dd>
          </div>
          <div>
            <dt>Model</dt>
            <dd>
              {model?.name ?? job.model} <code className={`${c.mono} ${c.faint}`}>{job.model}</code>
            </dd>
          </div>
          <div>
            <dt>Reranking</dt>
            <dd>{RERANK_LABEL[job.rerank] ?? job.rerank}</dd>
          </div>
          {job.controls && Object.keys(job.controls).length > 0 && (
            <div>
              <dt>Tuning</dt>
              <dd>
                {Object.entries(job.controls)
                  .map(([k, v]) => `${controlLabel(job.model, k)} ${v}`)
                  .join(" · ")}
              </dd>
            </div>
          )}
          <div>
            <dt>Seed</dt>
            <dd className="num">{job.seed ?? "Random"}</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>
              {job.apiKeyId ? (
                <>
                  API key <code className={`${c.mono} ${c.faint}`}>{job.apiKeyId}</code>
                </>
              ) : (
                "Console Playground"
              )}
            </dd>
          </div>
          <div>
            <dt>File</dt>
            <dd>
              {job.filename} <span className={c.faint}>· {kb(job.audioBytes)}</span>
            </dd>
          </div>
          <div>
            <dt>Length</dt>
            <dd className="num">
              {formatDuration(job.durationSeconds)} ({Math.round(job.durationSeconds * 100) / 100} s)
            </dd>
          </div>
          <div>
            <dt>Cost</dt>
            <dd>
              <Credits cents={job.costCents} />
              {job.refundedCents > 0 && (
                <>
                  {" "}
                  · <Credits cents={job.refundedCents} word={false} /> refunded
                </>
              )}
            </dd>
          </div>
          <div>
            <dt>Created</dt>
            <dd>
              <LocalTime iso={iso(job.createdAt)} />
            </dd>
          </div>
          <div>
            <dt>Started</dt>
            <dd>
              <LocalTime iso={iso(job.startedAt)} />
            </dd>
          </div>
          <div>
            <dt>Finished</dt>
            <dd>
              <LocalTime iso={iso(job.finishedAt)} />
              {run && <span className={c.faint}> · ran {run}</span>}
            </dd>
          </div>
          <div>
            <dt>Result expires</dt>
            <dd>
              <LocalTime iso={iso(job.expiresAt)} />
            </dd>
          </div>
          <div>
            <dt>Origin job id</dt>
            <dd>{job.originJobId ? <code className={c.mono}>{job.originJobId}</code> : "Never handed to the origin"}</dd>
          </div>
          <div>
            <dt>KV result key</dt>
            <dd>
              {job.resultKey ? (
                <>
                  <code className={c.mono}>{job.resultKey}</code> <span className={c.faint}>· {kb(job.resultBytes)}</span>
                </>
              ) : job.status === "succeeded" ? (
                <>
                  Not in KV; downloads come from the origin{" "}
                  {job.resultBytes != null && <span className={c.faint}>· {kb(job.resultBytes)}</span>}
                </>
              ) : (
                "—"
              )}
            </dd>
          </div>
        </dl>
      </section>

      <Section id="log" title="Generation log" rest="The tail, straight from the origin.">
        <JobLog jobId={job.id} initial={log} fetchedAt={fetchedAt} reachedOrigin={!!job.originJobId} />
      </Section>
    </>
  );
}
