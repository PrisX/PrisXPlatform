/**
 * Platform constants. Prices and grants are in US cents (integers). Credits are a usage quota,
 * not money: they cannot be bought, sold, transferred or exchanged.
 */

/**
 * Closed beta: a Discord user gets in by holding DISCORD_ROLE_ID in DISCORD_GUILD_ID (the PrisX
 * server), or by being a member of any server in DISCORD_OPEN_GUILD_IDS (no role needed).
 */
export const DISCORD_GUILD_ID = "1120284154957930588";
export const DISCORD_ROLE_ID = "1395690495765909524";
export const DISCORD_OPEN_GUILD_IDS = ["935028085101850624"] as const;

/** How long a successful server/role check is trusted before it is asked again. */
export const ACCESS_RECHECK_MS = 24 * 60 * 60 * 1000;

/**
 * One-time beta grant, given the first time a user passes the check: about ten MASTER charts of
 * three-minute songs. Raised from $10.00 on 2026-11-30; users granted before keep what they got.
 */
export const BETA_GRANT_CENTS = 3000;

/** $1.00 per minute of audio, per chart (difficulty), billed by the second. */
export const PRICE_CENTS_PER_AUDIO_MINUTE = 100;
/** Shorter songs are billed as this many seconds. */
export const MIN_BILLED_SECONDS = 30;
/** Longest song accepted, in seconds. */
export const MAX_AUDIO_SECONDS = 8 * 60;
/** Largest upload accepted (Workers accept up to 100 MB on the free plan). */
export const MAX_AUDIO_BYTES = 40 * 1024 * 1024;
export const AUDIO_EXTENSIONS = [".mp3", ".wav", ".flac", ".ogg", ".m4a"] as const;

/** One GPU: each user may have this many jobs queued or running at once. */
export const MAX_ACTIVE_JOBS_PER_USER = 1;
/** At most this many charts (difficulties) per request. */
export const MAX_CHARTS_PER_JOB = 5;
/** Finished zips are kept this long. */
export const RESULT_TTL_SECONDS = 7 * 24 * 60 * 60;
export const MAX_API_KEYS_PER_USER = 5;

export const DIFFICULTIES = ["BASIC", "ADVANCED", "EXPERT", "MASTER", "Re:MASTER"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/** Default chart level per difficulty when a request leaves `level` out. */
export const DEFAULT_LEVEL: Record<Difficulty, number> = {
  BASIC: 5,
  ADVANCED: 8,
  EXPERT: 11.5,
  MASTER: 13.7,
  "Re:MASTER": 14.5,
};

/**
 * Player-tunable generation controls for MPR 2.5 (ChoreoBase v2 Flagship).
 * Bounds and recommended defaults match `mpr_service.py` on the origin 1:1.
 */
export const MPR25_CONTROLS = [
  {
    key: "prior_logit_bias",
    label: "Note density",
    short: "Overall onset recall",
    description:
      "Adjusts how densely ChoreoBase v2 follows Aria 4.1 onsets. Raise slightly for packed choruses and rapid fills; lower for more breathing room.",
    lowLabel: "Lighter",
    highLabel: "Denser",
    default: 0.0,
    min: -0.6,
    max: 0.8,
    step: 0.05,
  },
  {
    key: "rhythm_temperature",
    label: "Rhythm variety",
    short: "Subdivision & syncopation",
    description:
      "Controls how closely timing sticks to the top onset path versus exploring syncopated 1/16 and offbeat rhythms.",
    lowLabel: "Tighter",
    highLabel: "Freer",
    default: 0.85,
    min: 0.65,
    max: 1.1,
    step: 0.05,
  },
  {
    key: "temperature",
    label: "Pattern creativity",
    short: "Slide & placement variety",
    description:
      "Controls diversity in slide shapes, button flow and hand choreography. Lower is steadier; higher takes bolder geometric risks.",
    lowLabel: "Steadier",
    highLabel: "Bolder",
    default: 0.98,
    min: 0.8,
    max: 1.15,
    step: 0.02,
  },
  {
    key: "graze_penalty",
    label: "Slide anti-graze",
    short: "Crossing & accidental brush guard",
    description:
      "Discourages placing notes across an active slide path or awkwardly brushing adjacent sensors while sweeping.",
    lowLabel: "Relaxed",
    highLabel: "Strict",
    default: 0.75,
    min: 0.0,
    max: 1.5,
    step: 0.05,
  },
  {
    key: "skip_penalty",
    label: "Sensor skip guard",
    short: "Active-zone conflict protection",
    description:
      "Protects active slide sensors from being skipped by simultaneous taps or touch hits on the 17-sensor arcade layout.",
    lowLabel: "Relaxed",
    highLabel: "Strict",
    default: 0.9,
    min: 0.0,
    max: 1.5,
    step: 0.05,
  },
  {
    key: "pre6f_penalty",
    label: "6-frame inner-muri guard",
    short: "Pre-slide sensor clearance",
    description:
      "Reduces taps landing within the 6-frame (100 ms) pre-judgment window of a slide start sensor on real cabinets.",
    lowLabel: "Relaxed",
    highLabel: "Strict",
    default: 0.5,
    min: 0.0,
    max: 1.2,
    step: 0.05,
  },
] as const;

export type Mpr25ControlKey = (typeof MPR25_CONTROLS)[number]["key"];
export type Mpr25Controls = Record<Mpr25ControlKey, number>;

export const MPR25_CONTROL_DEFAULTS: Mpr25Controls = {
  prior_logit_bias: 0.0,
  rhythm_temperature: 0.85,
  temperature: 0.98,
  graze_penalty: 0.75,
  skip_penalty: 0.9,
  pre6f_penalty: 0.5,
};

export const MPR25_PRESETS: readonly {
  id: string;
  label: string;
  note: string;
  values: Mpr25Controls;
}[] = [
  {
    id: "recommended",
    label: "Recommended",
    note: "Calibrated MPR 2.5 default (Step 10k decoupled dense prior, balanced real-cabinet flow).",
    values: { ...MPR25_CONTROL_DEFAULTS },
  },
  {
    id: "dense-chorus",
    label: "Dense chorus",
    note: "Higher onset recall for fast, high-energy choruses and dense 1/16 runs.",
    values: {
      prior_logit_bias: 0.3,
      rhythm_temperature: 0.82,
      temperature: 0.98,
      graze_penalty: 0.75,
      skip_penalty: 0.9,
      pre6f_penalty: 0.5,
    },
  },
  {
    id: "arcade-clean",
    label: "Arcade clean",
    note: "Stricter 17-sensor anti-graze, active-skip and 6-frame pre-slide protection.",
    values: {
      prior_logit_bias: -0.1,
      rhythm_temperature: 0.8,
      temperature: 0.92,
      graze_penalty: 1.1,
      skip_penalty: 1.2,
      pre6f_penalty: 0.85,
    },
  },
  {
    id: "expressive-flow",
    label: "Expressive flow",
    note: "Freer rhythmic phrasing and bolder slide choreography with slightly denser notes.",
    values: {
      prior_logit_bias: 0.1,
      rhythm_temperature: 0.95,
      temperature: 1.06,
      graze_penalty: 0.6,
      skip_penalty: 0.8,
      pre6f_penalty: 0.45,
    },
  },
] as const;

/**
 * Player-tunable generation controls for MPR 2.2.
 * Bounds and recommended defaults match `mpr_service.py` on the origin 1:1.
 */
export const MPR22_CONTROLS = [
  {
    key: "prior_logit_bias",
    label: "Note density",
    short: "Overall note volume",
    description:
      "Controls how densely the chart follows the audio. Raise it to capture subtler vocals and layers; lower it for more breathing room.",
    lowLabel: "Lighter",
    highLabel: "Denser",
    default: 1.1,
    min: 0.2,
    max: 1.8,
    step: 0.05,
  },
  {
    key: "fine_subdivision_bias",
    label: "Fine rhythm detail",
    short: "1/16, 1/12 & 1/32 accents",
    description:
      "Boosts or trims rapid sub-beat notes (1/16, 1/12, 1/32) without spamming silence. Great for dense choruses and fast vocal runs.",
    lowLabel: "Coarser beats",
    highLabel: "More 1/16 & 1/32",
    default: 0.0,
    min: -0.8,
    max: 1.2,
    step: 0.05,
  },
  {
    key: "prior_gamma",
    label: "Onset sharpness",
    short: "Attack contrast",
    description:
      "Sharpens the gap between strong attacks and quiet ticks. Higher locks tightly onto crisp transients; lower lets phrasing flow more freely.",
    lowLabel: "Softer",
    highLabel: "Crisper",
    default: 1.0,
    min: 0.7,
    max: 1.4,
    step: 0.05,
  },
  {
    key: "rhythm_temperature",
    label: "Rhythm variety",
    short: "Syncopation & freedom",
    description:
      "How closely rhythm follows the single most likely beat pattern. Lower stays tight and predictable; higher allows bolder syncopation.",
    lowLabel: "Tighter",
    highLabel: "Freer",
    default: 0.82,
    min: 0.55,
    max: 1.15,
    step: 0.02,
  },
  {
    key: "type_prior_scale",
    label: "Slides & DX touch",
    short: "Note-type expressiveness",
    description:
      "Adjusts how eagerly the model places slides, holds, breaks and DX touch notes instead of plain taps.",
    lowLabel: "More taps",
    highLabel: "More slides & touch",
    default: 1.5,
    min: 0.5,
    max: 2.5,
    step: 0.1,
  },
  {
    key: "tap_jack_penalty",
    label: "Jack guard",
    short: "Fast same-button protection",
    description:
      "Discourages rapid consecutive taps on the exact same button. Higher enforces alternating two-hand flow; 0 allows raw jacks.",
    lowLabel: "Allow jacks",
    highLabel: "Strict alternating",
    default: 0.9,
    min: 0.0,
    max: 1.8,
    step: 0.1,
  },
] as const;

export type ControlKey = (typeof MPR22_CONTROLS)[number]["key"];
export type ChartControls = Record<ControlKey, number>;

export const MPR22_CONTROL_DEFAULTS: ChartControls = {
  prior_logit_bias: 1.1,
  fine_subdivision_bias: 0.0,
  prior_gamma: 1.0,
  rhythm_temperature: 0.82,
  type_prior_scale: 1.5,
  tap_jack_penalty: 0.9,
};

export const MPR22_PRESETS: readonly {
  id: string;
  label: string;
  note: string;
  values: ChartControls;
}[] = [
  {
    id: "recommended",
    label: "Recommended",
    note: "Balanced MPR 2.2 default calibrated across all difficulties.",
    values: { ...MPR22_CONTROL_DEFAULTS },
  },
  {
    id: "dense-crisp",
    label: "Dense & crisp",
    note: "More 1/16 & 1/32 detail for energetic choruses and fast vocals.",
    values: {
      prior_logit_bias: 1.25,
      fine_subdivision_bias: 0.55,
      prior_gamma: 1.15,
      rhythm_temperature: 0.8,
      type_prior_scale: 1.5,
      tap_jack_penalty: 1.0,
    },
  },
  {
    id: "smooth-clean",
    label: "Smooth & clean",
    note: "Readable phrasing with fewer micro-subdivisions and extra jack comfort.",
    values: {
      prior_logit_bias: 0.85,
      fine_subdivision_bias: -0.35,
      prior_gamma: 0.95,
      rhythm_temperature: 0.76,
      type_prior_scale: 1.4,
      tap_jack_penalty: 1.2,
    },
  },
  {
    id: "expressive-dx",
    label: "Expressive DX",
    note: "Richer slides, touch accents and freer rhythmic syncopation.",
    values: {
      prior_logit_bias: 1.1,
      fine_subdivision_bias: 0.15,
      prior_gamma: 1.0,
      rhythm_temperature: 0.92,
      type_prior_scale: 2.0,
      tap_jack_penalty: 0.8,
    },
  },
] as const;

/**
 * Models offered by the API. MPR 2.5 is the new default; MPR 2.2 and MPR 2.0 remain selectable.
 */
export const MODELS = [
  {
    id: "mpr-2.5",
    name: "MPR 2.5",
    badge: "Default",
    tagline: "ChoreoBase v2 Flagship · balanced 2-Bar Slide-First & 17-sensor arcade physics",
    description:
      "Aria 4.1 (200 Hz Transients + Mel-Band-RoFormer) paired with clean-slate ChoreoBase v2 Flagship (60M, 2-Bar Slide-First, explicit L/R & SWEEP hand tokens, and 17-sensor 6-frame real-cabinet physics).",
    components: { aria: "4.1", choreobase: "v2-flagship" },
    rerank: ["none"] as const,
    defaultRerank: "none" as const,
    supportsControls: true,
  },
  {
    id: "mpr-2.5-sft",
    name: "MPR 2.5 SFT",
    badge: "SFT v1",
    tagline: "Experimental Stage-2 SFT · richer curved/compound slides & stronger Re:MASTER separation",
    description:
      "First Stage-2 SFT fine-tune of ChoreoBase v2 on curated 04–PRiSM+ official & gold charts. Richer curved/compound slides, sharper EXPERT/MASTER/Re:MASTER separation, and lower pre-6F graze; Touch notes are currently lighter.",
    components: { aria: "4.1", choreobase: "v2-sft-v1" },
    rerank: ["none"] as const,
    defaultRerank: "none" as const,
    supportsControls: true,
  },
  {
    id: "mpr-2.2",
    name: "MPR 2.2",
    badge: "Previous",
    tagline: "Embodied Sonata Next v2 · causal two-hand comfort field & tunable knobs",
    description:
      "Aria Next v3 (Mel-Band-RoFormer vocals, 49M) paired with Embodied Sonata Next v2 (built-in causal two-hand comfort field, 55M) and tunable chart controls.",
    components: { aria: "next-v3-soup", sonata: "next-v2" },
    rerank: ["none"] as const,
    defaultRerank: "none" as const,
    supportsControls: true,
  },
  {
    id: "mpr-2.0",
    name: "MPR 2.0",
    badge: "Legacy",
    tagline: "Aria 2.0 + Sonata 2.0 v2.1 · optional HandSim 2.0 reranking",
    description:
      "MPR Aria 2.0 (when notes happen) with MPR Sonata 2.0 v2.1 (what and where each note is). Optional HandSim 2.0 reranking.",
    components: { aria: "2.0", sonata: "2.0-v2.1", handsim: "2.0" },
    rerank: ["none", "handsim2"] as const,
    defaultRerank: "none" as const,
    supportsControls: false,
  },
] as const;
export type ModelId = (typeof MODELS)[number]["id"];
export type Rerank = "none" | "handsim2";
export const DEFAULT_MODEL: ModelId = "mpr-2.5";

export type ControlSpec = {
  readonly key: string;
  readonly label: string;
  readonly short: string;
  readonly description: string;
  readonly lowLabel: string;
  readonly highLabel: string;
  readonly default: number;
  readonly min: number;
  readonly max: number;
  readonly step: number;
};

export function controlsSpecForModel(modelId: string): readonly ControlSpec[] {
  if (modelId === "mpr-2.5" || modelId === "mpr-2.5-sft") return MPR25_CONTROLS;
  if (modelId === "mpr-2.2") return MPR22_CONTROLS;
  return [];
}

export function controlLabel(modelId: string, key: string): string {
  return (
    controlsSpecForModel(modelId).find((c) => c.key === key)?.label ??
    MPR25_CONTROLS.find((c) => c.key === key)?.label ??
    MPR22_CONTROLS.find((c) => c.key === key)?.label ??
    key
  );
}

export const KEY_PREFIX = "prx-";
