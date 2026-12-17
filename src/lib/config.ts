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
 * One-time beta grant, given the first time a user passes the check: $10.00 credits.
 * Users can earn unlimited additional credits in the RLHF Arena ($1 / $5 / $10 tiers).
 */
export const BETA_GRANT_CENTS = 1000;

/** $1.00 per minute of audio, per chart (difficulty), billed by the second. */
export const PRICE_CENTS_PER_AUDIO_MINUTE = 100;
/** Shorter songs are billed as this many seconds. */
export const MIN_BILLED_SECONDS = 30;
/** Longest song accepted, in seconds. */
export const MAX_AUDIO_SECONDS = 8 * 60;
/** Largest upload accepted (Workers accept up to 100 MB on the free plan). */
export const MAX_AUDIO_BYTES = 40 * 1024 * 1024;
export const AUDIO_EXTENSIONS = [".mp3", ".wav", ".flac", ".ogg", ".m4a"] as const;
/** Optional jacket / cover art bundled into result.zip as bg.<ext>. */
export const MAX_COVER_BYTES = 8 * 1024 * 1024;
export const COVER_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"] as const;
/** Optional PV background video bundled into result.zip as pv.<ext>. */
export const MAX_VIDEO_BYTES = 40 * 1024 * 1024;
export const VIDEO_EXTENSIONS = [".mp4", ".webm"] as const;
/** Combined multipart cap across audio + cover + video (fits Cloudflare Worker 100 MB limit). */
export const MAX_TOTAL_UPLOAD_BYTES = 85 * 1024 * 1024;

/**
 * RLHF Arena tiered credit rewards (no daily cap).
 *  - Blind A/B vote (or tie / both bad): 1x = $1.00
 *  - Verified edit starting from Version A or B: 5x = $5.00
 *  - Verified rewrite written from scratch: 10x = $10.00
 */
export const RLHF_VOTE_REWARD_CENTS = 100;
export const RLHF_EDIT_REWARD_CENTS = 500;
export const RLHF_REWRITE_REWARD_CENTS = 1000;
/** Minimum playback watch time (seconds) on each candidate before submitting a blind vote. */
export const RLHF_MIN_LISTEN_SECONDS = 3;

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
 * Player-tunable generation controls for Sonata 4.1 (SFT & Base).
 * Bounds and recommended defaults match `mpr_service.py` on the origin 1:1.
 */
export const SONATA41_CONTROLS = [
  {
    key: "temperature",
    label: "Pattern creativity",
    short: "Button flow & choreography variety",
    description:
      "Controls diversity in hand choreography, button placement and phrasing. Lower stays conservative; higher explores bolder patterns.",
    lowLabel: "Steadier",
    highLabel: "Bolder",
    default: 1.0,
    min: 0.8,
    max: 1.15,
    step: 0.02,
  },
  {
    key: "rhythm_temperature",
    label: "Rhythm variety",
    short: "Subdivision & syncopation",
    description:
      "Controls how closely timing sticks to the top onset path versus exploring syncopated 1/16 and offbeat accents.",
    lowLabel: "Tighter",
    highLabel: "Freer",
    default: 1.0,
    min: 0.75,
    max: 1.15,
    step: 0.05,
  },
  {
    key: "slide_geom_temperature",
    label: "Slide geometry",
    short: "Curved & compound slide expressiveness",
    description:
      "Adjusts how adventurous Sonata 4.1 is when choosing curved, fan and compound slide shapes during the 4-bar Slide-First pass.",
    lowLabel: "Cleaner",
    highLabel: "More expressive",
    default: 0.84,
    min: 0.65,
    max: 1.05,
    step: 0.02,
  },
  {
    key: "top_p",
    label: "Nucleus top-p",
    short: "Candidate tail cutoff",
    description:
      "Restricts sampling to the highest-probability token mass. Lower trims rare outliers; higher keeps more creative options open.",
    lowLabel: "Focused",
    highLabel: "Open",
    default: 0.94,
    min: 0.85,
    max: 0.99,
    step: 0.01,
  },
] as const;

export type Sonata41ControlKey = (typeof SONATA41_CONTROLS)[number]["key"];
export type Sonata41Controls = Record<Sonata41ControlKey, number>;

export const SONATA41_CONTROL_DEFAULTS: Sonata41Controls = {
  temperature: 1.0,
  rhythm_temperature: 1.0,
  slide_geom_temperature: 0.84,
  top_p: 0.94,
};

export const SONATA41_PRESETS: readonly {
  id: string;
  label: string;
  note: string;
  values: Sonata41Controls;
}[] = [
  {
    id: "recommended",
    label: "Recommended",
    note: "Calibrated Sonata 4.1 default — balanced onset recall, smooth two-hand flow and zero-muri 33-sensor physics.",
    values: { ...SONATA41_CONTROL_DEFAULTS },
  },
  {
    id: "steady-clean",
    label: "Steady & clean",
    note: "Lower sampling temperature for highly readable, conservative arcade flow and clean slide trajectories.",
    values: {
      temperature: 0.92,
      rhythm_temperature: 0.9,
      slide_geom_temperature: 0.76,
      top_p: 0.9,
    },
  },
  {
    id: "expressive-slides",
    label: "Expressive slides",
    note: "Richer curved and compound slide geometry with slightly freer phrasing for energetic choruses and Re:MASTER charts.",
    values: {
      temperature: 1.04,
      rhythm_temperature: 1.02,
      slide_geom_temperature: 0.96,
      top_p: 0.96,
    },
  },
] as const;

/**
 * Active models offered by the platform and public API.
 * Earlier generations (MPR 2.5 / 2.2 / 2.0) have been retired from new chart creation.
 */
export const MODELS = [
  {
    id: "sonata-4.1-sft",
    name: "Sonata 4.1 SFT",
    badge: "Default",
    tagline: "Curated Stage-2 SFT · sharpest phrasing, lowest awkwardness & 0/16 physics defects",
    description:
      "Aria 4.1 paired with Sonata 4.1 SFT (124M, 4-bar Slide-First, explicit L/R & SWEEP tokens, 33-sensor ArcadeStateV4, HandSim 3.0). Fine-tuned on curated modern DX charts for cleaner slide geometry and smoother two-hand ergonomics.",
    components: { aria: "4.1", sonata: "4.1-sft", physics: "handsim-3.0" },
    rerank: ["none"] as const,
    defaultRerank: "none" as const,
    supportsControls: true,
  },
  {
    id: "sonata-4.1",
    name: "Sonata 4.1",
    badge: "Base",
    tagline: "Pretrained 124M base · broader stylistic variance across eras & chart archetypes",
    description:
      "Aria 4.1 paired with Sonata 4.1 Base (124M, 4-bar Slide-First, 33-sensor ArcadeStateV4 & HandSim 3.0). Useful for side-by-side comparison or when you want looser, pre-SFT stylistic diversity.",
    components: { aria: "4.1", sonata: "4.1-base", physics: "handsim-3.0" },
    rerank: ["none"] as const,
    defaultRerank: "none" as const,
    supportsControls: true,
  },
] as const;

export type ModelId = (typeof MODELS)[number]["id"];
export type Rerank = "none";
export const DEFAULT_MODEL: ModelId = "sonata-4.1-sft";

/** Display names for retired models so historical jobs remain readable in /charts and /admin. */
export const LEGACY_MODEL_NAMES: Record<string, string> = {
  "mpr-2.5": "MPR 2.5 (Retired)",
  "mpr-2.5-sft": "MPR 2.5 SFT (Retired)",
  "mpr-2.2": "MPR 2.2 (Retired)",
  "mpr-2.0": "MPR 2.0 (Retired)",
  "mpr-3.0": "MPR 3.0 (Retired)",
};

export function modelDisplayName(modelId: string): string {
  return MODELS.find((m) => m.id === modelId)?.name ?? LEGACY_MODEL_NAMES[modelId] ?? modelId;
}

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

const LEGACY_CONTROL_LABELS: Record<string, string> = {
  prior_logit_bias: "Note density",
  graze_penalty: "Slide anti-graze",
  skip_penalty: "Sensor skip guard",
  pre6f_penalty: "6-frame inner-muri guard",
  fine_subdivision_bias: "Fine rhythm detail",
  prior_gamma: "Onset sharpness",
  type_prior_scale: "Slides & DX touch",
  tap_jack_penalty: "Jack guard",
};

export function controlsSpecForModel(modelId: string): readonly ControlSpec[] {
  if (modelId === "sonata-4.1-sft" || modelId === "sonata-4.1") return SONATA41_CONTROLS;
  return [];
}

export function controlLabel(modelId: string, key: string): string {
  return (
    controlsSpecForModel(modelId).find((c) => c.key === key)?.label ??
    SONATA41_CONTROLS.find((c) => c.key === key)?.label ??
    LEGACY_CONTROL_LABELS[key] ??
    key
  );
}

export const KEY_PREFIX = "prx-";
