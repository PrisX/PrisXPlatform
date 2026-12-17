import { requireAdmin } from "@/lib/admin";
import { errorResponse } from "@/lib/errors";
import { exportRlhfDatasetJsonl } from "@/lib/rlhf";

/** GET /admin/rlhf/export — downloads all RLHF votes and human simai edits as DPO-ready JSONL. */
export async function GET() {
  await requireAdmin();
  try {
    const jsonl = await exportRlhfDatasetJsonl();
    const stamp = new Date().toISOString().slice(0, 10);
    return new Response(jsonl, {
      status: 200,
      headers: {
        "content-type": "application/x-ndjson; charset=utf-8",
        "content-disposition": `attachment; filename="prisx-rlhf-${stamp}.jsonl"`,
        "cache-control": "no-store",
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
