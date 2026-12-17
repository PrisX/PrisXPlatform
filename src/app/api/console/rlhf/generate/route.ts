import { generateFreshClipForUser } from "@/lib/rlhf";
import { consoleUserId, handle, json } from "../../shared";

/**
 * POST /api/console/rlhf/generate — picks a random song on the GPU origin, generates two fresh
 * ~6-10 s 4-bar versions in real time, stores the clip in Neon DB, and returns the blind assignment.
 */
export async function POST() {
  return handle(async () => {
    const userId = await consoleUserId();
    const { assignment, stats } = await generateFreshClipForUser(userId);
    return json({ assignment, stats }, 201);
  });
}
