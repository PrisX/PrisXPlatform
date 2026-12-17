import { ApiError } from "@/lib/errors";
import { getJob } from "@/lib/jobs";
import { originRewriteRegion, type OriginRewriteRegionPayload } from "@/lib/origin";
import { consoleUserId, handle, json } from "../../../shared";

/** POST /api/console/charts/{id}/rewrite: propose 3 Sonata 4.1 rewrites for [bar_start, bar_end). */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const userId = await consoleUserId();
    const { id } = await params;
    const job = await getJob(userId, id);
    if (job.status !== "succeeded" || !job.originJobId) {
      throw new ApiError("invalid_request_error", "Region rewrite is available once the chart has succeeded.");
    }

    const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!raw || typeof raw !== "object") {
      throw new ApiError("invalid_request_error", "Send a JSON request body.");
    }

    const barStart = Number(raw.bar_start);
    const barEnd = Number(raw.bar_end);
    if (!Number.isInteger(barStart) || !Number.isInteger(barEnd) || barStart < 0 || barEnd <= barStart) {
      throw new ApiError("invalid_request_error", "bar_start and bar_end must form a valid bar range.");
    }
    if (barEnd - barStart > 12) {
      throw new ApiError("invalid_request_error", "Select at most 12 bars per rewrite (V1 limit).");
    }

    const payload: OriginRewriteRegionPayload = {
      bar_start: barStart,
      bar_end: barEnd,
      slot: typeof raw.slot === "number" && Number.isInteger(raw.slot) ? raw.slot : 5,
      maidata: typeof raw.maidata === "string" ? raw.maidata : undefined,
      model: typeof raw.model === "string" ? raw.model : job.model,
      prompt: typeof raw.prompt === "string" ? raw.prompt.slice(0, 400) : "",
      density_bias: typeof raw.density_bias === "number" ? raw.density_bias : 0,
      slide_bias: typeof raw.slide_bias === "number" ? raw.slide_bias : 0,
      touch_bias: typeof raw.touch_bias === "number" ? raw.touch_bias : 0,
      level_delta: typeof raw.level_delta === "number" ? raw.level_delta : 0,
      keep_slides: Boolean(raw.keep_slides),
      tap_jack_penalty: typeof raw.tap_jack_penalty === "number" ? raw.tap_jack_penalty : 0.7,
      temperature: typeof raw.temperature === "number" ? raw.temperature : 1.0,
      num_proposals: typeof raw.num_proposals === "number" ? Math.max(1, Math.min(4, Math.trunc(raw.num_proposals))) : 3,
      seed: typeof raw.seed === "number" && Number.isInteger(raw.seed) ? raw.seed : null,
    };

    const result = await originRewriteRegion(job.originJobId, payload);
    return json(result);
  });
}
