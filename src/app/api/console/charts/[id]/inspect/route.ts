import { ApiError } from "@/lib/errors";
import { getJob } from "@/lib/jobs";
import { originInspectChart } from "@/lib/origin";
import { consoleUserId, handle, json } from "../../../shared";

/** POST /api/console/charts/{id}/inspect: bar-by-bar density/slide map for the Region Studio timeline. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const userId = await consoleUserId();
    const { id } = await params;
    const job = await getJob(userId, id);
    if (job.status !== "succeeded" || !job.originJobId) {
      throw new ApiError("invalid_request_error", "Timeline inspection is available once the chart has succeeded.");
    }
    const body = (await request.json().catch(() => ({}))) as { maidata?: unknown; slot?: unknown };
    const maidata = typeof body?.maidata === "string" ? body.maidata : undefined;
    const slot = typeof body?.slot === "number" && Number.isInteger(body.slot) ? body.slot : undefined;
    const timeline = await originInspectChart(job.originJobId, { maidata, slot });
    return json(timeline);
  });
}
