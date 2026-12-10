import {
  controlsSpecForModel,
  DEFAULT_MODEL,
  DIFFICULTIES,
  MIN_BILLED_SECONDS,
  MODELS,
  PRICE_CENTS_PER_AUDIO_MINUTE,
} from "@/lib/config";
import { formatUsd } from "@/lib/pricing";
import { preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

export const GET = v1(async () => ({
  body: {
    object: "list",
    default_model: DEFAULT_MODEL,
    data: MODELS.map((m) => ({
      id: m.id,
      object: "model",
      name: m.name,
      default: m.id === DEFAULT_MODEL,
      description: m.description,
      components: m.components,
      rerank_options: m.rerank,
      default_rerank: m.defaultRerank,
      controls: m.supportsControls
        ? Object.fromEntries(
            controlsSpecForModel(m.id).map((c) => [
              c.key,
              { default: c.default, min: c.min, max: c.max, step: c.step, label: c.label, description: c.description },
            ]),
          )
        : null,
      difficulties: DIFFICULTIES,
      pricing: {
        per_audio_minute_per_chart: formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE),
        currency: "USD",
        min_billed_seconds: MIN_BILLED_SECONDS,
      },
    })),
  },
}));
