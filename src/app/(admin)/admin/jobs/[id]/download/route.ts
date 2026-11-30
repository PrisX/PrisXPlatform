import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/admin";
import { ApiError, errorResponse } from "@/lib/errors";
import { getResult } from "@/lib/jobs";

/**
 * GET /admin/jobs/{id}/download: any user's finished zip, for an admin. The console's own download
 * route only serves the signed-in user's jobs, so this one looks up the owner first.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireAdmin(); // outside the try: its redirect and notFound must reach Next
  const { id } = await params;
  try {
    const [job] = await db()
      .select({ userId: schema.chartJob.userId })
      .from(schema.chartJob)
      .where(eq(schema.chartJob.id, id));
    if (!job) throw new ApiError("not_found_error", `No chart job with id ${id}.`);
    const response = await getResult(job.userId, id);
    const headers = new Headers(response.headers);
    headers.set("cache-control", "no-store");
    return new Response(response.body, { status: response.status, headers });
  } catch (error) {
    return errorResponse(error);
  }
}
