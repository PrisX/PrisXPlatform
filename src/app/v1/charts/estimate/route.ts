import { getBalanceCents } from "@/lib/credits";
import { quote } from "@/lib/jobs";
import { billedSeconds, formatUsd } from "@/lib/pricing";
import { parseChartForm, preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

export const POST = v1(async ({ request, userId }) => {
  const { file, charts } = await parseChartForm(request);
  const q = await quote(file, charts);
  return {
    body: {
      object: "estimate",
      duration_seconds: Math.round(q.duration * 100) / 100,
      billed_seconds: billedSeconds(q.duration),
      charts: q.charts,
      cost: { amount: formatUsd(q.costCents), currency: "USD" },
      balance: { available: formatUsd(await getBalanceCents(userId)), currency: "USD" },
    },
  };
});
