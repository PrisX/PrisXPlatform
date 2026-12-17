import { requireAdmin } from "@/lib/admin";
import { errorResponse } from "@/lib/errors";
import { syncClipsFromOrigin } from "@/lib/rlhf";

/** POST /admin/rlhf/sync — pulls newly generated RLHF clips from the origin into Neon Postgres. */
export async function POST(request: Request) {
  await requireAdmin();
  try {
    const body = (await request.json().catch(() => ({}))) as { limit?: number };
    const limit = Math.max(1, Math.min(500, Number(body.limit) || 200));
    const result = await syncClipsFromOrigin(limit);
    return Response.json(result, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    return errorResponse(error);
  }
}
