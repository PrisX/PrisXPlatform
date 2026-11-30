import { cancelJob, serializeJob } from "@/lib/jobs";
import { apiBase, preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

export const POST = v1<{ id: string }>(async ({ userId }, { id }) => ({
  body: serializeJob(await cancelJob(userId, id), apiBase()),
}));
