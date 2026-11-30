import { cancelJob, serializeJob } from "@/lib/jobs";
import { apiBase, consoleUserId, handle, json } from "../../../shared";

/** POST /api/console/charts/{id}/cancel: cancel a queued or running job; it is refunded in full. */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const userId = await consoleUserId();
    const { id } = await params;
    return json(serializeJob(await cancelJob(userId, id), apiBase()));
  });
}
