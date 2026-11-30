import { ApiError } from "@/lib/errors";
import { preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

/** Anything under /v1 that is not an endpoint: a JSON 404 in the error shape (no auth needed). */
const notFound = v1(
  async () => {
    throw new ApiError("not_found_error", "Unknown endpoint. See https://platform.prisx.tech/docs.");
  },
  { auth: false },
);

export const GET = notFound;
export const POST = notFound;
