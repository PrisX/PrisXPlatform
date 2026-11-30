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
