import "server-only";
import type { ChartSpec } from "@/db/schema";
import { ApiError } from "./errors";

/** Client for the MPR origin. The contract is in docs/ORIGIN-CONTRACT.md. */

export type OriginStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled";
export type OriginJob = {
  id: string;
  status: OriginStatus;
  stage?: string | null;
  queue_position?: number | null;
  error?: string | null;
};
export type OriginOptions = {
  platform_job_id: string;
  model: string;
  title: string;
  artist: string | null;
  charts: ChartSpec[];
  rerank: string;
  seed: number | null;
  controls?: Record<string, number | string> | null;
};

export class OriginNotFound extends Error {}

function base(): string {
  const url = process.env.ORIGIN_URL;
  if (!url) throw new ApiError("origin_unavailable_error", "The chart service is not configured.");
  return url.replace(/\/+$/, "");
}

function headers(): Record<string, string> {
  const h: Record<string, string> = { "x-origin-secret": process.env.ORIGIN_SECRET ?? "" };
  if (process.env.CF_ACCESS_CLIENT_ID) {
    h["CF-Access-Client-Id"] = process.env.CF_ACCESS_CLIENT_ID;
    h["CF-Access-Client-Secret"] = process.env.CF_ACCESS_CLIENT_SECRET ?? "";
  }
  return h;
}

async function call(path: string, init: RequestInit = {}, timeoutMs = 15_000): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(`${base()}${path}`, {
      ...init,
      headers: { ...headers(), ...(init.headers as Record<string, string> | undefined) },
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    throw new ApiError("origin_unavailable_error", "The chart service is offline right now. Try again later.");
  }
  if (response.status === 404) throw new OriginNotFound(path);
  // Cloudflare returns 502/530 when the tunnel is down; Access returns 403 on a bad token.
  if (response.status >= 500 || response.status === 401 || response.status === 403) {
    throw new ApiError("origin_unavailable_error", "The chart service is offline right now. Try again later.");
  }
  return response;
}

export async function originHealth(): Promise<{ ok: boolean; busy: boolean; queued: number } | null> {
  try {
    const response = await call("/health", {}, 5_000);
    return response.ok ? ((await response.json()) as { ok: boolean; busy: boolean; queued: number }) : null;
  } catch {
    return null;
  }
}

export async function originSubmit(audio: Blob, filename: string, options: OriginOptions): Promise<OriginJob> {
  const form = new FormData();
  form.append("audio", audio, filename);
  form.append("options", JSON.stringify(options));
  const response = await call("/jobs", { method: "POST", body: form }, 120_000);
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new ApiError("invalid_request_error", `The chart service rejected the song: ${text.slice(0, 300)}`);
  }
  return (await response.json()) as OriginJob;
}

export async function originGet(id: string): Promise<OriginJob> {
  // Short timeout: called during page loads and 4s polls; never freeze SSR for 15s when origin sleeps.
  const response = await call(`/jobs/${encodeURIComponent(id)}`, {}, 4_000);
  return (await response.json()) as OriginJob;
}

export async function originCancel(id: string): Promise<OriginJob> {
  const response = await call(`/jobs/${encodeURIComponent(id)}/cancel`, { method: "POST" });
  return (await response.json()) as OriginJob;
}

/** The finished zip, or null if the origin does not have it (yet). */
export async function originResult(id: string): Promise<Response | null> {
  const response = await call(`/jobs/${encodeURIComponent(id)}/result`, {}, 60_000);
  return response.ok ? response : null;
}

/**
 * The tail of the origin's generation log for a job (admin only; up to ~20 KB). Null when the
 * origin is offline, does not know the job, or does not serve the route.
 */
export async function originLog(id: string): Promise<string | null> {
  try {
    const response = await call(`/jobs/${encodeURIComponent(id)}/log`, {}, 10_000);
    if (!response.ok) return null;
    const body = (await response.json()) as { log?: unknown };
    return typeof body.log === "string" ? body.log : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- RLHF clip pool

export type OriginRlhfStatus = {
  pool_dir: string;
  songs_dir: string | null;
  songs_configured: boolean;
  songs_count: number;
  clip_count: number;
  refilling: boolean;
};

export type OriginRlhfClip = {
  clip_id: string;
  song_title: string;
  song_artist?: string | null;
  song_hash: string;
  difficulty: string;
  level: number;
  slot: number;
  bpm: number;
  first_sec: number;
  duration_sec: number;
  bar_start: number;
  bar_end: number;
  model_a: string;
  model_b: string;
  maidata_a: string;
  maidata_b: string;
  snippet_a: string;
  snippet_b: string;
  header_template: string;
  meta_a?: Record<string, unknown>;
  meta_b?: Record<string, unknown>;
  is_calibration?: boolean;
  calibration_expected?: string | null;
  created_at?: string;
};

export type OriginEditAudit = {
  ok: boolean;
  error: string | null;
  note_count?: number;
  onset_count?: number;
  slide_count?: number;
  infeasible?: number;
  overload?: number;
  awkward_mean?: number;
  strict_defects?: number;
  warnings?: string[];
};

export async function originRlhfStatus(): Promise<OriginRlhfStatus | null> {
  try {
    const response = await call("/rlhf/status", {}, 5_000);
    return response.ok ? ((await response.json()) as OriginRlhfStatus) : null;
  } catch {
    return null;
  }
}

export async function originRlhfPool(limit = 200): Promise<{ status: OriginRlhfStatus; clips: OriginRlhfClip[] }> {
  const response = await call(`/rlhf/pool?limit=${encodeURIComponent(String(limit))}`, {}, 20_000);
  if (!response.ok) {
    throw new ApiError("origin_unavailable_error", "Could not fetch RLHF clips from the origin.");
  }
  return (await response.json()) as { status: OriginRlhfStatus; clips: OriginRlhfClip[] };
}

export async function originRlhfClipAudio(originClipId: string, rangeHeader?: string | null): Promise<Response> {
  const extra: Record<string, string> = {};
  if (rangeHeader) extra.range = rangeHeader;
  const response = await call(`/rlhf/clips/${encodeURIComponent(originClipId)}/audio`, { headers: extra }, 30_000);
  if (!response.ok && response.status !== 206) {
    throw new ApiError("origin_unavailable_error", "Could not load clip audio from the origin.");
  }
  return response;
}

export async function originRlhfValidateEdit(maidata: string, slot: number): Promise<OriginEditAudit | null> {
  try {
    const response = await call(
      "/rlhf/validate-edit",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ maidata, slot }),
      },
      10_000,
    );
    if (!response.ok) return null;
    return (await response.json()) as OriginEditAudit;
  } catch {
    return null;
  }
}

export async function originRlhfGenerateOne(opts?: {
  bars?: number;
  difficulties?: string[];
  songs_dir?: string;
}): Promise<OriginRlhfClip> {
  const response = await call(
    "/rlhf/generate-one",
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(opts ?? {}),
    },
    95_000,
  );
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new ApiError("origin_unavailable_error", `Origin could not generate a live clip: ${text.slice(0, 240)}`);
  }
  const body = (await response.json()) as { ok?: boolean; clip?: OriginRlhfClip };
  if (!body.clip) throw new ApiError("origin_unavailable_error", "Origin returned an empty RLHF clip.");
  return body.clip;
}

export async function originRlhfRefill(opts: {
  count?: number;
  bars?: number;
  songs_dir?: string;
}): Promise<{ started: boolean; refilling: boolean; message?: string; count?: number; bars?: number }> {
  const response = await call(
    "/rlhf/pool/refill",
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(opts),
    },
    10_000,
  );
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new ApiError("invalid_request_error", `Origin rejected refill: ${text.slice(0, 240)}`);
  }
  return (await response.json()) as {
    started: boolean;
    refilling: boolean;
    message?: string;
    count?: number;
    bars?: number;
  };
}
