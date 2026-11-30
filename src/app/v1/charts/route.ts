import { ApiError } from "@/lib/errors";
import { createJob, listJobs, serializeJob } from "@/lib/jobs";
import { apiBase, parseChartForm, preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

export const POST = v1(async ({ request, userId, keyId }) => {
  const input = await parseChartForm(request);
  const job = await createJob({ ...input, userId, apiKeyId: keyId });
  return { status: 202, body: serializeJob(job, apiBase()) };
});

export const GET = v1(async ({ request, userId }) => {
  const url = new URL(request.url);
  const rawLimit = url.searchParams.get("limit");
  let limit = 20;
  if (rawLimit !== null) {
    limit = Number(rawLimit);
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new ApiError("invalid_request_error", "`limit` must be an integer from 1 to 100.");
    }
  }
  const { data, hasMore } = await listJobs(userId, { limit, before: url.searchParams.get("before") ?? undefined });
  return { body: { object: "list", data: data.map((j) => serializeJob(j, apiBase())), has_more: hasMore } };
});
