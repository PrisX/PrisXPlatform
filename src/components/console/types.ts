import type { serializeJob } from "@/lib/jobs";

/** The chart object as /api/console returns it (same shape as the public API). */
export type ChartObject = ReturnType<typeof serializeJob>;

/** The error body every API route returns. */
export type ApiErrorBody = { type: "error"; error: { type: string; message: string } };

/** The message from an error body, or a fallback for anything else (HTML error pages, network). */
export function errorMessage(body: unknown, fallback = "Something went wrong. Try again."): string {
  if (body && typeof body === "object" && "error" in body) {
    const e = (body as { error?: { message?: unknown } }).error;
    if (e && typeof e.message === "string" && e.message) return e.message;
  }
  return fallback;
}
