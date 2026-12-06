import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

/** The Workers KV namespace holding finished chart zips (binding CHARTS in wrangler.jsonc). */
export async function chartsKv(): Promise<KVNamespace | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return (env as CloudflareEnv).CHARTS ?? null;
  } catch {
    return null;
  }
}

/**
 * Schedules non-critical background work (e.g. caching a finished zip into KV) via Workers
 * `ctx.waitUntil()` so page loads and status polls never block on large binary copies.
 */
export function runInBackground(task: Promise<unknown>): void {
  void getCloudflareContext({ async: true })
    .then(({ ctx }) => {
      if (ctx && typeof ctx.waitUntil === "function") {
        ctx.waitUntil(task.catch((err) => console.error("background task failed", err)));
      }
    })
    .catch(() => {
      void task.catch((err) => console.error("background task failed", err));
    });
}
