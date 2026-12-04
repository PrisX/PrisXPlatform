import "server-only";
import { authenticateKey } from "./apikeys";
import { checkAccess } from "./access";
import { ApiError, errorResponse } from "./errors";
import { newId } from "./ids";
import type { ChartRequest } from "./jobs";

/** Shared plumbing for the public API under /v1 (see docs/API.md). */

const CORS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "x-api-key, authorization, content-type",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-expose-headers": "request-id",
  "access-control-max-age": "86400",
};

export const apiBase = (): string => (process.env.API_URL || "https://api.prisx.tech").replace(/\/+$/, "");

function decorate(response: Response, requestId: string): Response {
  // Responses built with `new Response(stream)` may have immutable headers, so rebuild.
  const headers = new Headers(response.headers);
  headers.set("request-id", requestId);
  for (const [k, v] of Object.entries(CORS)) headers.set(k, v);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export type V1Context = { request: Request; userId: string; keyId: string; requestId: string };

/**
 * Wraps a handler: request-id, CORS, API-key auth, Discord access check, error mapping.
 * The handler returns a Response, or a plain object that is sent as JSON with `status` (default 200).
 */
export function v1<P = Record<string, string | string[]>>(
  handler: (ctx: V1Context, params: P) => Promise<Response | { status?: number; body: unknown }>,
  options: { auth?: boolean } = {},
) {
  return async (request: Request, context?: { params: Promise<P> }): Promise<Response> => {
    const requestId = newId("req");
    try {
      let userId = "";
      let keyId = "";
      if (options.auth !== false) {
        ({ userId, keyId } = await authenticateKey(request));
        const access = await checkAccess(userId);
        if (!access.granted) {
          throw new ApiError(
            "permission_error",
            access.reason === "suspended"
              ? "Your access has been suspended. Contact the PrisX team on Discord."
              : "Your Discord account no longer has access to the closed beta.",
          );
        }
      }
      const params = (context ? await context.params : {}) as P;
      const result = await handler({ request, userId, keyId, requestId }, params);
      if (result instanceof Response) return decorate(result, requestId);
      return decorate(
        new Response(JSON.stringify(result.body), {
          status: result.status ?? 200,
          headers: { "content-type": "application/json" },
        }),
        requestId,
      );
    } catch (error) {
      return decorate(errorResponse(error, requestId), requestId);
    }
  };
}

/** `OPTIONS` handler for every /v1 route. */
export function preflight(): Response {
  return new Response(null, { status: 204, headers: { ...CORS, "request-id": newId("req") } });
}

/** Reads the multipart body shared by create and estimate. */
export async function parseChartForm(request: Request): Promise<Omit<ChartRequest, "userId" | "apiKeyId">> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    throw new ApiError("invalid_request_error", "Send the request as multipart/form-data.");
  }
  const audio = form.get("audio");
  if (!(audio instanceof File)) throw new ApiError("invalid_request_error", "`audio` must be a file upload.");

  const text = (name: string): string | null => {
    const value = form.get(name);
    return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
  };

  let charts: ChartRequest["charts"] = null;
  const rawCharts = text("charts");
  if (rawCharts) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawCharts);
    } catch {
      throw new ApiError("invalid_request_error", "`charts` must be valid JSON, e.g. [{\"difficulty\":\"MASTER\"}].");
    }
    if (!Array.isArray(parsed) || parsed.some((c) => typeof c !== "object" || c === null || Array.isArray(c))) {
      throw new ApiError("invalid_request_error", "`charts` must be a JSON array of objects.");
    }
    charts = parsed as { difficulty: string; level?: number | null }[];
  } else {
    const difficulty = text("difficulty");
    const level = text("level");
    if (difficulty || level) {
      const n = level === null ? null : Number(level);
      if (n !== null && !Number.isFinite(n)) throw new ApiError("invalid_request_error", "`level` must be a number.");
      charts = [{ difficulty: difficulty ?? "MASTER", level: n }];
    }
  }

  let controls: Record<string, unknown> | null = null;
  const rawControls = text("controls");
  if (rawControls !== null) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawControls);
    } catch {
      throw new ApiError("invalid_request_error", '`controls` must be valid JSON, e.g. {"fine_subdivision_bias":0.5}.');
    }
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new ApiError("invalid_request_error", "`controls` must be a JSON object.");
    }
    controls = parsed as Record<string, unknown>;
  }

  let seed: number | null = null;
  const rawSeed = text("seed");
  if (rawSeed !== null) {
    seed = Number(rawSeed);
    if (!/^\d+$/.test(rawSeed) || !Number.isSafeInteger(seed)) {
      throw new ApiError("invalid_request_error", "`seed` must be a non-negative integer.");
    }
  }

  return {
    file: audio,
    title: text("title"),
    artist: text("artist"),
    model: text("model"),
    rerank: text("rerank"),
    charts,
    controls,
    seed,
  };
}
