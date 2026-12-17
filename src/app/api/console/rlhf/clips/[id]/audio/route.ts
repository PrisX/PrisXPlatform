import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { ApiError } from "@/lib/errors";
import { originRlhfClipAudio } from "@/lib/origin";
import { consoleUserId, handle } from "../../../../shared";

/**
 * GET /api/console/rlhf/clips/{id}/audio — streams the short RLHF clip MP3 from the origin
 * for signed-in closed-beta users without touching Workers KV.
 */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    await consoleUserId();
    const { id } = await params;
    const [clip] = await db()
      .select({ originClipId: schema.rlhfClip.originClipId })
      .from(schema.rlhfClip)
      .where(eq(schema.rlhfClip.id, id))
      .limit(1);
    if (!clip) throw new ApiError("not_found_error", "RLHF clip not found.");

    const upstream = await originRlhfClipAudio(clip.originClipId, request.headers.get("range"));
    const headers = new Headers();
    headers.set("content-type", upstream.headers.get("content-type") ?? "audio/mpeg");
    headers.set("accept-ranges", "bytes");
    headers.set("cache-control", "private, max-age=3600");
    const contentLength = upstream.headers.get("content-length");
    if (contentLength) headers.set("content-length", contentLength);
    const contentRange = upstream.headers.get("content-range");
    if (contentRange) headers.set("content-range", contentRange);
    return new Response(upstream.body, { status: upstream.status, headers });
  });
}
