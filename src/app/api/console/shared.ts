import "server-only";
import { checkAccess } from "@/lib/access";
import { getSession } from "@/lib/auth";
import {
  COVER_EXTENSIONS,
  MAX_COVER_BYTES,
  MAX_TOTAL_UPLOAD_BYTES,
  MAX_VIDEO_BYTES,
  VIDEO_EXTENSIONS,
} from "@/lib/config";
import { ApiError, errorResponse } from "@/lib/errors";
import { newId } from "@/lib/ids";
import type { ChartRequest } from "@/lib/jobs";

/*
 * Helpers for /api/console/*: the console's own endpoints, authenticated by the session cookie
 * instead of an API key. Errors use the same shape as /v1.
 */

/** Where the public API lives, for the chart object's result URL. */
export function apiBase(): string {
  return (process.env.API_URL ?? "https://api.prisx.tech").replace(/\/+$/, "");
}

/** The signed-in user who passes the Discord gate, or a 401/403 ApiError. */
export async function consoleUserId(): Promise<string> {
  const session = await getSession();
  if (!session) throw new ApiError("authentication_error", "You're signed out. Sign in again to continue.");
  const access = await checkAccess(session.user.id);
  if (!access.granted) {
    throw new ApiError(
      "permission_error",
      access.reason === "suspended"
        ? "Your access has been suspended. Contact the PrisX team on Discord."
        : "Your Discord account no longer has access to the closed beta.",
    );
  }
  return session.user.id;
}

/** Runs a handler, turning thrown errors into API error responses. Every response gets a request-id. */
export async function handle(run: (requestId: string) => Promise<Response>): Promise<Response> {
  const requestId = newId("req");
  let response: Response;
  try {
    response = await run(requestId);
  } catch (error) {
    return withHeaders(errorResponse(error, requestId), requestId);
  }
  return withHeaders(response, requestId);
}

function withHeaders(response: Response, requestId: string): Response {
  const headers = new Headers(response.headers);
  headers.set("request-id", requestId);
  headers.set("cache-control", "no-store");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

/** Multipart slack on top of the audio itself (boundaries and the other fields). */
const FORM_OVERHEAD = 1024 * 1024;

/** Reads a multipart body, refusing obviously oversized ones before buffering them. */
export async function readForm(request: Request): Promise<FormData> {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_TOTAL_UPLOAD_BYTES + FORM_OVERHEAD) {
    throw new ApiError(
      "request_too_large",
      `Combined upload is limited to ${Math.round(MAX_TOTAL_UPLOAD_BYTES / 1024 / 1024)} MB.`,
    );
  }
  try {
    return await request.formData();
  } catch {
    throw new ApiError("invalid_request_error", "Send the request as multipart/form-data.");
  }
}

export function audioFrom(form: FormData): File {
  const audio = form.get("audio");
  if (!(audio instanceof File) || !audio.name) {
    throw new ApiError("invalid_request_error", "Attach the song as the `audio` field.");
  }
  return audio;
}

export function optionalCoverFrom(form: FormData): File | null {
  const cover = form.get("cover");
  if (!(cover instanceof File) || !cover.name || cover.size === 0) return null;
  const dot = cover.name.lastIndexOf(".");
  const ext = dot >= 0 ? cover.name.slice(dot).toLowerCase() : "";
  if (!(COVER_EXTENSIONS as readonly string[]).includes(ext)) {
    throw new ApiError("invalid_request_error", `Cover art must be one of ${COVER_EXTENSIONS.join(", ")}.`);
  }
  if (cover.size > MAX_COVER_BYTES) {
    throw new ApiError("request_too_large", `Cover art is limited to ${MAX_COVER_BYTES / 1024 / 1024} MB.`);
  }
  return cover;
}

export function optionalVideoFrom(form: FormData): File | null {
  const video = form.get("video");
  if (!(video instanceof File) || !video.name || video.size === 0) return null;
  const dot = video.name.lastIndexOf(".");
  const ext = dot >= 0 ? video.name.slice(dot).toLowerCase() : "";
  if (!(VIDEO_EXTENSIONS as readonly string[]).includes(ext)) {
    throw new ApiError("invalid_request_error", `PV video must be one of ${VIDEO_EXTENSIONS.join(", ")}.`);
  }
  if (video.size > MAX_VIDEO_BYTES) {
    throw new ApiError("request_too_large", `PV video is limited to ${MAX_VIDEO_BYTES / 1024 / 1024} MB.`);
  }
  return video;
}

/** Optional text field: trimmed, or null when missing or empty. */
export function textFrom(form: FormData, name: string): string | null {
  const value = form.get(name);
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

/** `charts` as a JSON array, or the `difficulty` / `level` shorthand, as in /v1/charts. */
export function chartsFrom(form: FormData): ChartRequest["charts"] {
  const raw = textFrom(form, "charts");
  if (raw) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = undefined;
    }
    if (!Array.isArray(parsed) || parsed.some((c) => !c || typeof c !== "object")) {
      throw new ApiError(
        "invalid_request_error",
        'charts must be a JSON array, e.g. [{"difficulty":"MASTER","level":13.7}].',
      );
    }
    return parsed.map((c: { difficulty?: unknown; level?: unknown }) => ({
      difficulty: String(c.difficulty ?? ""),
      level: toLevel(c.level),
    }));
  }
  const difficulty = textFrom(form, "difficulty");
  if (!difficulty) return null;
  return [{ difficulty, level: toLevel(textFrom(form, "level")) }];
}

/** A level as given: numbers pass through, numeric strings are converted, empty means default. */
function toLevel(value: unknown): number | null {
  if (value == null || value === "") return null;
  if (typeof value === "number") return value;
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN; // NaN fails parseCharts' range check with a clear message
}

/** Optional integer field; anything that isn't one is passed on as NaN for createJob to reject. */
export function seedFrom(form: FormData): number | null {
  const raw = textFrom(form, "seed");
  if (raw == null) return null;
  return /^\d+$/.test(raw) ? Number(raw) : NaN;
}

/** Optional JSON object of MPR 2.2 tuning controls. */
export function controlsFrom(form: FormData): Record<string, unknown> | null {
  const raw = textFrom(form, "controls");
  if (raw == null) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new ApiError("invalid_request_error", "`controls` must be valid JSON.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new ApiError("invalid_request_error", "`controls` must be a JSON object.");
  }
  return parsed as Record<string, unknown>;
}
