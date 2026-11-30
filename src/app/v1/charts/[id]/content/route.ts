import { getResult } from "@/lib/jobs";
import { preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

export const GET = v1<{ id: string }>(({ userId }, { id }) => getResult(userId, id));
