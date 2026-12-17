import { getNextClipForUser } from "@/lib/rlhf";
import { consoleUserId, handle, json } from "../../shared";

/** GET /api/console/rlhf/next — returns the next unseen blind A/B clip and the user's RLHF stats. */
export async function GET() {
  return handle(async () => {
    const userId = await consoleUserId();
    const { assignment, stats } = await getNextClipForUser(userId);
    return json({ assignment, stats });
  });
}
