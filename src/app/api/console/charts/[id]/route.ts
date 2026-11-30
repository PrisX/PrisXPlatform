import { getJob, serializeJob } from "@/lib/jobs";
import { apiBase, consoleUserId, handle, json } from "../../shared";

/** GET /api/console/charts/{id}: one of the user's jobs, synced with the GPU worker on read. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const userId = await consoleUserId();
    const { id } = await params;
    return json(serializeJob(await getJob(userId, id), apiBase()));
  });
}
