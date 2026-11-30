import { getBalanceCents } from "@/lib/credits";
import { formatUsd } from "@/lib/pricing";
import { preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

export const GET = v1(async ({ userId }) => ({
  body: {
    object: "balance",
    available: formatUsd(await getBalanceCents(userId)),
    currency: "USD",
    note: "Credits are a free usage quota for the PrisX AI closed beta. They cannot be bought, sold, transferred or exchanged.",
  },
}));
