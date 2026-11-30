import { DIFFICULTIES, MIN_BILLED_SECONDS, MODELS, PRICE_CENTS_PER_AUDIO_MINUTE } from "@/lib/config";
import { formatUsd } from "@/lib/pricing";
import { preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

export const GET = v1(async () => ({
  body: {
    object: "list",
    data: MODELS.map((m) => ({
      id: m.id,
      object: "model",
      name: m.name,
      description: m.description,
      components: m.components,
      rerank_options: m.rerank,
      default_rerank: m.defaultRerank,
      difficulties: DIFFICULTIES,
      pricing: {
        per_audio_minute_per_chart: formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE),
        currency: "USD",
        min_billed_seconds: MIN_BILLED_SECONDS,
      },
    })),
  },
}));
