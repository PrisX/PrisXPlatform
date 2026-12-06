import "server-only";
import { and, desc, eq, inArray, lt } from "drizzle-orm";
import { db, schema } from "@/db";
import type { ChartJob, ChartSpec } from "@/db/schema";
import { probeAudioFile } from "./audio-probe";
import {
  AUDIO_EXTENSIONS,
  DEFAULT_LEVEL,
  DEFAULT_MODEL,
  DIFFICULTIES,
  type Difficulty,
  MAX_AUDIO_BYTES,
  MAX_AUDIO_SECONDS,
  MAX_CHARTS_PER_JOB,
  MODELS,
  type ModelId,
  MPR22_CONTROLS,
  MPR30_CHARTERS,
  MPR30_CONTROLS,
  MPR30_ERAS,
  MPR30_RHYTHM_MODES,
  MPR30_VERSIONS,
  RESULT_TTL_SECONDS,
} from "./config";
import { createChargedJob, refundJob } from "./credits";
import { ApiError } from "./errors";
import { newId } from "./ids";
import { chartsKv, runInBackground } from "./kv";
import { OriginNotFound, originCancel, originGet, originResult, originSubmit } from "./origin";
import { formatUsd, jobCostCents } from "./pricing";

/*
 * Chart jobs: validate and price an upload, charge it, hand it to the origin, and keep the job row
 * in step with the origin whenever someone looks at it. There is no background poller: a job is
 * synced when its owner reads it (API or console). Failed and cancelled jobs are refunded in full.
 */

const TERMINAL = ["succeeded", "failed", "cancelled"] as const;
export const isTerminal = (status: string) => (TERMINAL as readonly string[]).includes(status);

// ---------------------------------------------------------------- input

export type ChartRequest = {
  userId: string;
  apiKeyId: string | null;
  file: File;
  title?: string | null;
  artist?: string | null;
  model?: string | null;
  rerank?: string | null;
  /** Difficulties with optional levels; defaults to one MASTER chart. */
  charts?: { difficulty: string; level?: number | null }[] | null;
  /** Optional MPR 2.2 generation controls. */
  controls?: Record<string, unknown> | null;
  seed?: number | null;
};

function extension(filename: string): string {
  const dot = filename.lastIndexOf(".");
  return dot < 0 ? "" : filename.slice(dot).toLowerCase();
}

/** Accepts "MASTER", "master", "Re:MASTER", "remaster", "re_master". */
function normalizeDifficulty(value: string): Difficulty | null {
  const key = value.replace(/[^a-z]/gi, "").toLowerCase();
  return DIFFICULTIES.find((d) => d.replace(/[^a-z]/gi, "").toLowerCase() === key) ?? null;
}

export function parseCharts(input: ChartRequest["charts"]): ChartSpec[] {
  const list = input && input.length ? input : [{ difficulty: "MASTER" }];
  if (list.length > MAX_CHARTS_PER_JOB) {
    throw new ApiError("invalid_request_error", `At most ${MAX_CHARTS_PER_JOB} charts per request.`);
  }
  const seen = new Set<string>();
  return list.map((c) => {
    const difficulty = normalizeDifficulty(String(c.difficulty ?? ""));
    if (!difficulty) {
      throw new ApiError("invalid_request_error", `charts[].difficulty must be one of ${DIFFICULTIES.join(", ")}.`);
    }
    if (seen.has(difficulty)) throw new ApiError("invalid_request_error", `${difficulty} is requested twice.`);
    seen.add(difficulty);
    const level = c.level ?? DEFAULT_LEVEL[difficulty];
    if (typeof level !== "number" || !Number.isFinite(level) || level < 1 || level > 15) {
      throw new ApiError("invalid_request_error", "charts[].level must be a number from 1.0 to 15.0.");
    }
    return { difficulty, level: Math.round(level * 10) / 10 };
  });
}

/** Duration and tags of an upload, read in the Worker via tiny header slices (< 512 KB RAM, < 0.5 ms CPU). */
export async function probeAudio(file: File): Promise<{ duration: number; title?: string; artist?: string }> {
  const ext = extension(file.name);
  if (!(AUDIO_EXTENSIONS as readonly string[]).includes(ext)) {
    throw new ApiError("invalid_request_error", `Audio must be one of ${AUDIO_EXTENSIONS.join(", ")}.`);
  }
  if (file.size > MAX_AUDIO_BYTES) {
    throw new ApiError("request_too_large", `Audio files are limited to ${MAX_AUDIO_BYTES / 1024 / 1024} MB.`);
  }
  if (file.size < 1024) throw new ApiError("invalid_request_error", "The audio file is empty.");
  const meta = await probeAudioFile(file, ext);
  if (!meta) {
    throw new ApiError("invalid_request_error", "Could not read the audio file. Is it a valid audio file?");
  }
  const duration = meta.duration;
  if (!duration || !Number.isFinite(duration) || duration <= 0) {
    throw new ApiError("invalid_request_error", "Could not read the length of the audio file.");
  }
  if (duration > MAX_AUDIO_SECONDS) {
    throw new ApiError("invalid_request_error", `Songs are limited to ${MAX_AUDIO_SECONDS / 60} minutes.`);
  }
  return { duration, title: meta.title, artist: meta.artist };
}

/** Price of a request without submitting it (used by the console to show the cost first). */
export async function quote(file: File, charts: ChartRequest["charts"]) {
  const specs = parseCharts(charts);
  const audio = await probeAudio(file);
  return { ...audio, charts: specs, costCents: jobCostCents(audio.duration, specs.length) };
}

/** Validates optional MPR 3.0 / 2.2 tuning controls against the exact origin bounds. */
export function parseControls(
  modelId: ModelId,
  input: Record<string, unknown> | null | undefined,
): Record<string, number | string> | null {
  if (input == null) return null;
  if (typeof input !== "object" || Array.isArray(input)) {
    throw new ApiError("invalid_request_error", "`controls` must be a JSON object.");
  }
  const entries = Object.entries(input);
  if (!entries.length) return null;
  if (modelId === "mpr-2.2") {
    const byKey = new Map<string, (typeof MPR22_CONTROLS)[number]>(MPR22_CONTROLS.map((c) => [c.key, c]));
    const clean: Record<string, number | string> = {};
    for (const [key, raw] of entries) {
      const spec = byKey.get(key);
      if (!spec) {
        throw new ApiError(
          "invalid_request_error",
          `Unknown control "${key}". Allowed: ${MPR22_CONTROLS.map((c) => c.key).join(", ")}.`,
        );
      }
      const n = typeof raw === "number" ? raw : typeof raw === "string" && raw.trim() !== "" ? Number(raw) : NaN;
      if (!Number.isFinite(n) || n < spec.min || n > spec.max) {
        throw new ApiError("invalid_request_error", `controls.${key} must be a number from ${spec.min} to ${spec.max}.`);
      }
      clean[key] = Math.round(n * 10_000) / 10_000;
    }
    return clean;
  }
  if (modelId === "mpr-3.0") {
    const byKey = new Map<string, (typeof MPR30_CONTROLS)[number]>(MPR30_CONTROLS.map((c) => [c.key, c]));
    const enums: Record<string, readonly string[]> = {
      rhythm_mode: MPR30_RHYTHM_MODES.map((m) => m.id),
      era: MPR30_ERAS.map((e) => e.id),
      version: MPR30_VERSIONS,
      charter: MPR30_CHARTERS,
    };
    const allowed = [...MPR30_CONTROLS.map((c) => c.key), ...Object.keys(enums)];
    const clean: Record<string, number | string> = {};
    for (const [key, raw] of entries) {
      const spec = byKey.get(key);
      if (spec) {
        const n = typeof raw === "number" ? raw : typeof raw === "string" && raw.trim() !== "" ? Number(raw) : NaN;
        if (!Number.isFinite(n) || n < spec.min || n > spec.max) {
          throw new ApiError(
            "invalid_request_error",
            `controls.${key} must be a number from ${spec.min} to ${spec.max}.`,
          );
        }
        clean[key] = Math.round(n * 10_000) / 10_000;
      } else if (key in enums) {
        const val = (raw == null || raw === "") && key !== "rhythm_mode" ? "auto" : raw;
        if (typeof val !== "string" || !enums[key].includes(val)) {
          throw new ApiError("invalid_request_error", `Invalid value for controls.${key}.`);
        }
        clean[key] = val;
      } else {
        throw new ApiError(
          "invalid_request_error",
          `Unknown control "${key}". Allowed: ${allowed.join(", ")}.`,
        );
      }
    }
    return clean;
  }
  throw new ApiError("invalid_request_error", "`controls` are only supported with mpr-3.0 and mpr-2.2.");
}

// ---------------------------------------------------------------- create

export async function createJob(request: ChartRequest): Promise<ChartJob> {
  const model = MODELS.find((m) => m.id === (request.model || DEFAULT_MODEL));
  if (!model) throw new ApiError("invalid_request_error", `Unknown model. Available: ${MODELS.map((m) => m.id).join(", ")}.`);
  const rerank = request.rerank || model.defaultRerank;
  if (!(model.rerank as readonly string[]).includes(rerank)) {
    throw new ApiError("invalid_request_error", `rerank must be one of ${model.rerank.join(", ")}.`);
  }
  if (request.seed != null && (!Number.isInteger(request.seed) || request.seed < 0 || request.seed > 2 ** 31 - 1)) {
    throw new ApiError("invalid_request_error", "seed must be a non-negative integer.");
  }
  const controls = parseControls(model.id, request.controls);

  const charts = parseCharts(request.charts);
  const audio = await probeAudio(request.file);
  const title = (request.title?.trim() || audio.title || request.file.name.replace(/\.[^.]+$/, "")).slice(0, 200);
  const artist = (request.artist?.trim() || audio.artist || null)?.slice(0, 200) ?? null;
  const costCents = jobCostCents(audio.duration, charts.length);
  const id = newId("chart");

  const outcome = await createChargedJob({
    id,
    userId: request.userId,
    apiKeyId: request.apiKeyId,
    model: model.id,
    rerank,
    title,
    artist,
    filename: request.file.name.slice(0, 255),
    audioBytes: request.file.size,
    durationSeconds: audio.duration,
    charts,
    controls,
    seed: request.seed ?? null,
    costCents,
  });
  if (outcome === "insufficient_credits") {
    throw new ApiError(
      "insufficient_credits_error",
      `This request costs $${formatUsd(costCents)} in credits, which is more than your balance.`,
    );
  }
  if (outcome === "too_many_active_jobs") {
    throw new ApiError("rate_limit_error", "You already have a chart in progress. Wait for it to finish or cancel it.");
  }

  try {
    const origin = await originSubmit(request.file, request.file.name, {
      platform_job_id: id,
      model: model.id,
      title,
      artist,
      charts,
      rerank,
      seed: request.seed ?? null,
      ...(controls ? { controls } : {}),
    });
    const [row] = await db()
      .update(schema.chartJob)
      .set({ originJobId: origin.id, stage: origin.status === "queued" ? "Queued" : origin.stage ?? null })
      .where(eq(schema.chartJob.id, id))
      .returning();
    return row;
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "The chart service did not accept the job.";
    await db()
      .update(schema.chartJob)
      .set({ status: "failed", error: message, finishedAt: new Date() })
      .where(eq(schema.chartJob.id, id));
    await refundJob(id, "Refund: the chart service did not accept the job");
    throw error instanceof ApiError ? error : new ApiError("origin_unavailable_error", message);
  }
}

// ---------------------------------------------------------------- sync

async function finish(job: ChartJob, status: "failed" | "cancelled", error: string | null): Promise<ChartJob> {
  const [row] = await db()
    .update(schema.chartJob)
    .set({ status, error, stage: null, finishedAt: new Date() })
    .where(and(eq(schema.chartJob.id, job.id), inArray(schema.chartJob.status, ["queued", "running"])))
    .returning();
  // Another request already settled this job (and refunded it, if it was refundable).
  if (!row) return (await getJobRow(job.id))!;
  await refundJob(job.id, status === "cancelled" ? "Refund: cancelled" : "Refund: generation failed");
  return (await getJobRow(job.id)) ?? row; // re-read so refunded_cents is current
}

/** Copies the zip to KV in the background via streaming (zero SSR blocking & low RAM). */
async function cacheResultInKv(job: ChartJob): Promise<void> {
  if (!job.originJobId) return;
  const kv = await chartsKv();
  if (!kv) return;
  const response = await originResult(job.originJobId);
  if (!response?.body) return;
  const contentLen = Number(response.headers.get("content-length") ?? "0");
  const key = `result/${job.id}.zip`;
  try {
    if (contentLen > 0) {
      await kv.put(key, response.body, { expirationTtl: RESULT_TTL_SECONDS });
      await db()
        .update(schema.chartJob)
        .set({ resultKey: key, resultBytes: contentLen })
        .where(eq(schema.chartJob.id, job.id));
    } else {
      const bytes = await response.arrayBuffer();
      await kv.put(key, bytes, { expirationTtl: RESULT_TTL_SECONDS });
      await db()
        .update(schema.chartJob)
        .set({ resultKey: key, resultBytes: bytes.byteLength })
        .where(eq(schema.chartJob.id, job.id));
    }
  } catch (error) {
    console.error("KV put failed; downloads will stream from origin", error);
  }
}

/** Brings a job row up to date with the origin. Safe to call often and concurrently. */
export async function syncJob(job: ChartJob): Promise<ChartJob> {
  if (isTerminal(job.status)) return job;
  if (!job.originJobId) {
    // Charged but never handed over (the Worker died between the two steps).
    if (Date.now() - job.createdAt.getTime() > 5 * 60_000) return finish(job, "failed", "The job was not started.");
    return job;
  }

  let origin;
  try {
    origin = await originGet(job.originJobId);
  } catch (error) {
    if (error instanceof OriginNotFound) return finish(job, "failed", "The chart service lost this job.");
    return job; // origin offline: report the last known state
  }

  if (origin.status === "failed") return finish(job, "failed", origin.error?.slice(0, 500) || "Generation failed.");
  if (origin.status === "cancelled") return finish(job, "cancelled", null);

  if (origin.status === "succeeded") {
    const [row] = await db()
      .update(schema.chartJob)
      .set({
        status: "succeeded",
        stage: null,
        startedAt: job.startedAt ?? new Date(),
        finishedAt: new Date(),
        expiresAt: new Date(Date.now() + RESULT_TTL_SECONDS * 1000),
      })
      .where(and(eq(schema.chartJob.id, job.id), inArray(schema.chartJob.status, ["queued", "running"])))
      .returning();
    if (row) runInBackground(cacheResultInKv(row));
    return row ?? (await getJobRow(job.id))!;
  }

  const stage =
    origin.status === "queued"
      ? origin.queue_position
        ? `Queued (${origin.queue_position} ahead)`
        : "Queued"
      : origin.stage || "Generating";
  if (origin.status !== job.status || stage !== job.stage) {
    const [row] = await db()
      .update(schema.chartJob)
      .set({
        status: origin.status,
        stage,
        startedAt: origin.status === "running" ? job.startedAt ?? new Date() : job.startedAt,
      })
      .where(and(eq(schema.chartJob.id, job.id), inArray(schema.chartJob.status, ["queued", "running"])))
      .returning();
    return row ?? job;
  }
  return job;
}

// ---------------------------------------------------------------- read / cancel / download

async function getJobRow(id: string): Promise<ChartJob | undefined> {
  const [row] = await db().select().from(schema.chartJob).where(eq(schema.chartJob.id, id));
  return row;
}

/** The user's job, synced with the origin. Not-found for anyone else's id. */
export async function getJob(userId: string, id: string): Promise<ChartJob> {
  const row = await getJobRow(id);
  if (!row || row.userId !== userId) throw new ApiError("not_found_error", `No chart job with id ${id}.`);
  return syncJob(row);
}

/** Newest first. Unfinished jobs on the page are synced. `before` is a job id for paging. */
export async function listJobs(userId: string, { limit = 20, before }: { limit?: number; before?: string } = {}) {
  const take = Math.min(Math.max(limit, 1), 100);
  let cursor: Date | undefined;
  if (before) cursor = (await getJobRow(before))?.createdAt;
  const rows = await db()
    .select()
    .from(schema.chartJob)
    .where(and(eq(schema.chartJob.userId, userId), cursor ? lt(schema.chartJob.createdAt, cursor) : undefined))
    .orderBy(desc(schema.chartJob.createdAt))
    .limit(take + 1);
  const sliced = rows.slice(0, take);
  const page = await Promise.all(sliced.map((r) => (isTerminal(r.status) ? r : syncJob(r))));
  const statusChanged = page.some((job, i) => job.status !== sliced[i].status);
  return { data: page, hasMore: rows.length > take, statusChanged };
}

export async function cancelJob(userId: string, id: string): Promise<ChartJob> {
  const job = await getJob(userId, id);
  if (isTerminal(job.status)) return job;
  if (job.originJobId) {
    try {
      const origin = await originCancel(job.originJobId);
      if (origin.status === "succeeded") return syncJob(job); // finished first
    } catch (error) {
      if (!(error instanceof OriginNotFound)) throw error;
    }
  }
  return finish(job, "cancelled", null);
}

/** The finished zip as a download response. */
export async function getResult(userId: string, id: string): Promise<Response> {
  const job = await getJob(userId, id);
  if (job.status !== "succeeded") {
    throw new ApiError("invalid_request_error", `The chart is ${job.status}; the result is available once it has succeeded.`);
  }
  if (job.expiresAt && job.expiresAt.getTime() < Date.now()) {
    throw new ApiError("not_found_error", "This result has expired (results are kept for 7 days).");
  }
  const filename = `${job.title.replace(/[^\w.-]+/g, "_").replace(/^_+|_+$/g, "") || "chart"}-${job.id}.zip`;
  const headers = {
    "content-type": "application/zip",
    "content-disposition": `attachment; filename="${filename}"`,
  };
  const kv = job.resultKey ? await chartsKv() : null;
  // Stream straight from KV without copying the entire zip into Worker RAM.
  const stored = kv && job.resultKey ? await kv.get(job.resultKey, "stream") : null;
  if (stored) return new Response(stored, { headers });
  const live = job.originJobId ? await originResult(job.originJobId).catch(() => null) : null;
  if (live?.body) return new Response(live.body, { headers });
  throw new ApiError("origin_unavailable_error", "The result is not available right now. Try again later.");
}

// ---------------------------------------------------------------- public shape

/** The job as the API returns it (also used by the console). */
export function serializeJob(job: ChartJob, apiBase: string) {
  return {
    id: job.id,
    object: "chart" as const,
    status: job.status,
    stage: job.stage,
    model: job.model,
    rerank: job.rerank,
    title: job.title,
    artist: job.artist,
    filename: job.filename,
    duration_seconds: Math.round(job.durationSeconds * 100) / 100,
    charts: job.charts,
    controls: job.controls ?? null,
    seed: job.seed,
    cost: {
      amount: formatUsd(job.costCents),
      refunded: formatUsd(job.refundedCents),
      currency: "USD",
    },
    error: job.error ? { message: job.error } : null,
    result:
      job.status === "succeeded"
        ? {
            url: `${apiBase}/v1/charts/${job.id}/content`,
            bytes: job.resultBytes,
            expires_at: job.expiresAt?.toISOString() ?? null,
          }
        : null,
    created_at: job.createdAt.toISOString(),
    started_at: job.startedAt?.toISOString() ?? null,
    finished_at: job.finishedAt?.toISOString() ?? null,
  };
}
