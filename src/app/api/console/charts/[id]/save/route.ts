import { ApiError } from "@/lib/errors";
import { getJob, refreshSavedJobResult } from "@/lib/jobs";
import { originSaveChart } from "@/lib/origin";
import { consoleUserId, handle, json, optionalCoverFrom, optionalVideoFrom, readForm } from "../../../shared";

/**
 * POST /api/console/charts/{id}/save: persist edited maidata.txt and/or updated cover art / PV video
 * back into the job's result.zip on Origin and refresh KV cache.
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const userId = await consoleUserId();
    const { id } = await params;
    const job = await getJob(userId, id);
    if (job.status !== "succeeded" || !job.originJobId) {
      throw new ApiError("invalid_request_error", "Only finished charts can be saved.");
    }

    const ctype = request.headers.get("content-type") ?? "";
    let maidata: string | null = null;
    let cover: { blob: Blob; filename: string } | null = null;
    let video: { blob: Blob; filename: string } | null = null;
    let clearCover = false;
    let clearVideo = false;

    if (ctype.toLowerCase().includes("multipart/form-data")) {
      const form = await readForm(request);
      const rawMd = form.get("maidata");
      if (typeof rawMd === "string" && rawMd.trim()) {
        maidata = rawMd;
      }
      const coverFile = optionalCoverFrom(form);
      if (coverFile) cover = { blob: coverFile, filename: coverFile.name };
      const videoFile = optionalVideoFrom(form);
      if (videoFile) video = { blob: videoFile, filename: videoFile.name };
      clearCover = form.get("clear_cover") === "1" || form.get("clear_cover") === "true";
      clearVideo = form.get("clear_video") === "1" || form.get("clear_video") === "true";
    } else {
      const body = (await request.json().catch(() => null)) as { maidata?: unknown } | null;
      if (body && typeof body.maidata === "string" && body.maidata.trim()) {
        maidata = body.maidata;
      }
    }

    if (maidata === null && !cover && !video && !clearCover && !clearVideo) {
      throw new ApiError("invalid_request_error", "Provide updated maidata, cover art, or video to save.");
    }

    const saved = await originSaveChart(job.originJobId, {
      maidata,
      cover,
      video,
      clearCover,
      clearVideo,
    });
    await refreshSavedJobResult(job, saved.bytes);
    return json({ ok: true, bytes: saved.bytes });
  });
}
