import { requireAdmin } from "@/lib/admin";
import { errorResponse } from "@/lib/errors";
import { originRlhfRefill } from "@/lib/origin";

/** POST /admin/rlhf/refill — asks the GPU origin to generate a fresh batch of short RLHF clips. */
export async function POST(request: Request) {
  await requireAdmin();
  try {
    const body = (await request.json().catch(() => ({}))) as {
      count?: number;
      bars?: number;
      songs_dir?: string;
    };
    const result = await originRlhfRefill({
      count: Math.max(1, Math.min(60, Number(body.count) || 10)),
      bars: Math.max(2, Math.min(8, Number(body.bars) || 4)),
      songs_dir: typeof body.songs_dir === "string" && body.songs_dir.trim() ? body.songs_dir.trim() : undefined,
    });
    return Response.json(result, { status: 202, headers: { "cache-control": "no-store" } });
  } catch (error) {
    return errorResponse(error);
  }
}
