import {
  DEFAULT_MODEL,
  DIFFICULTIES,
  MIN_BILLED_SECONDS,
  MODELS,
  MPR22_CONTROLS,
  MPR30_CHARTERS,
  MPR30_CONTROLS,
  MPR30_ERAS,
  MPR30_RHYTHM_MODES,
  MPR30_VERSIONS,
  PRICE_CENTS_PER_AUDIO_MINUTE,
} from "@/lib/config";
import { formatUsd } from "@/lib/pricing";
import { preflight, v1 } from "@/lib/v1";

export const dynamic = "force-dynamic";
export const OPTIONS = preflight;

function modelControlsSpec(modelId: (typeof MODELS)[number]["id"]) {
  if (modelId === "mpr-3.0") {
    return {
      rhythm_mode: {
        default: "locked",
        options: MPR30_RHYTHM_MODES.map((m) => m.id),
        label: "Rhythm mode",
        description: "Locked Precision (default) or Expressive Joint autoregressive phrasing.",
      },
      ...Object.fromEntries(
        MPR30_CONTROLS.map((c) => [
          c.key,
          { default: c.default, min: c.min, max: c.max, step: c.step, label: c.label, description: c.description },
        ]),
      ),
      era: { default: "auto", options: MPR30_ERAS.map((e) => e.id), label: "Era" },
      version: { default: "auto", options: [...MPR30_VERSIONS], label: "Version" },
      charter: { default: "auto", options: [...MPR30_CHARTERS], label: "Official charter" },
    };
  }
  if (modelId === "mpr-2.2") {
    return Object.fromEntries(
      MPR22_CONTROLS.map((c) => [
        c.key,
        { default: c.default, min: c.min, max: c.max, step: c.step, label: c.label, description: c.description },
      ]),
    );
  }
  return null;
}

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
      controls: modelControlsSpec(m.id),
      difficulties: DIFFICULTIES,
      pricing: {
        per_audio_minute_per_chart: formatUsd(PRICE_CENTS_PER_AUDIO_MINUTE),
        currency: "USD",
        min_billed_seconds: MIN_BILLED_SECONDS,
      },
    })),
  },
}));
