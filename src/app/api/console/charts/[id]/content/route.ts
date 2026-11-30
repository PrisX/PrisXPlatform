import { getResult } from "@/lib/jobs";
import { consoleUserId, handle } from "../../../shared";

/** GET /api/console/charts/{id}/content: the finished zip (maidata.txt and track.mp3). */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const userId = await consoleUserId();
    const { id } = await params;
    return getResult(userId, id);
  });
}
