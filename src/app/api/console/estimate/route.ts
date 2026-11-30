import { getBalanceCents } from "@/lib/credits";
import { quote } from "@/lib/jobs";
import { billedSeconds, chartCostCents, formatUsd } from "@/lib/pricing";
import { audioFrom, chartsFrom, consoleUserId, handle, json, readForm } from "../shared";

/**
 * POST /api/console/estimate: what a Playground request would cost, before anything is charged.
 * Multipart `audio` plus `charts` (or `difficulty` / `level`), as in /v1/charts/estimate.
 * Also returns the per-chart cost and the file's tags, so the Playground can update the total as
 * difficulties change and suggest a title without uploading the file again.
 */
export async function POST(request: Request) {
  return handle(async () => {
    const userId = await consoleUserId();
    const form = await readForm(request);
    const estimate = await quote(audioFrom(form), chartsFrom(form));
    const balance = await getBalanceCents(userId);
    const perChart = chartCostCents(estimate.duration);
    return json({
      object: "estimate",
      duration_seconds: Math.round(estimate.duration * 100) / 100,
      billed_seconds: billedSeconds(estimate.duration),
      charts: estimate.charts,
      cost: { amount: formatUsd(estimate.costCents), currency: "USD" },
      cost_cents: estimate.costCents,
      per_chart: { amount: formatUsd(perChart), currency: "USD" },
      per_chart_cents: perChart,
      balance: { available: formatUsd(balance), currency: "USD" },
      balance_cents: balance,
      tags: { title: estimate.title ?? null, artist: estimate.artist ?? null },
    });
  });
}
