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
 * Player-tunable generation controls for MPR 3.0 "Maestro".
 * Bounds and recommended defaults match `mpr_service.py` on the origin 1:1.
 */
export const MPR30_CONTROLS = [
  {
    key: "inner_muri_penalty",
    label: "Inner-ring comfort",
    short: "Anti-inner-muri guard (tap/hold)",
    description:
      "Discourages awkward taps/holds inside active slide paths without suppressing slides. 0.55 is the Gold sweet spot; lower allows denser classic inner-ring patterns.",
    lowLabel: "Classic / dense",
    highLabel: "Ultra-clean hands",
    default: 0.55,
    min: 0.0,
    max: 1.5,
    step: 0.05,
  },
  {
    key: "prior_logit_bias",
    label: "Note density",
    short: "Overall note volume",
    description:
      "Controls how densely the chart follows the audio in both Locked Precision and Expressive Joint modes. Raise for denser phrasing; lower for breathing room.",
    lowLabel: "Lighter",
    highLabel: "Denser",
    default: 1.1,
    min: 0.2,
    max: 1.8,
    step: 0.05,
  },
  {
    key: "type_prior_scale",
    label: "Slides & DX touch",
    short: "Note-type expressiveness",
    description:
      "Adjusts how eagerly Sonata 3.0 places slides, double-slides, holds, breaks and DX touch notes instead of plain taps.",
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
  {
    key: "rhythm_temperature",
    label: "Rhythm variety",
    short: "Syncopation in Joint mode",
    description:
      "Controls rhythmic freedom in Expressive Joint mode. Lower stays tight to Aria 4.1's beat structure; higher allows freer syncopation.",
    lowLabel: "Tighter",
    highLabel: "Freer",
    default: 0.82,
    min: 0.55,
    max: 1.15,
    step: 0.02,
  },
  {
    key: "climax_gain",
    label: "Chorus climax contrast",
    short: "Self-predicted Δlevel wave",
    description:
      "Amplifies dynamic contrast between calm verses and high-energy choruses using Aria 4.1's bar-level intensity curve. 0 keeps natural pure-audio balance.",
    lowLabel: "Natural",
    highLabel: "Dramatic climax",
    default: 0.0,
    min: 0.0,
    max: 1.5,
    step: 0.1,
  },
  {
    key: "cfg_scale",
    label: "Style guidance (CFG)",
    short: "Era / charter adherence",
    description:
      "Classifier-free guidance strength for Sonata 3.0. Keep at 1.0 for pure audio; raise to 1.2–1.5 when steering toward a specific Era, Version, or Official Charter.",
    lowLabel: "Subtle",
    highLabel: "Strong style",
    default: 1.0,
    min: 0.8,
    max: 2.0,
    step: 0.05,
  },
] as const;

export type Mpr30NumericControlKey = (typeof MPR30_CONTROLS)[number]["key"];

export const MPR30_RHYTHM_MODES = [
  {
    id: "locked",
    label: "Locked Precision",
    note: "Zero rhythm leak from Aria 4.1 + 4.0 v2, 0% infeasible, sharpest 16th streams & double-slides.",
  },
  {
    id: "joint",
    label: "Expressive Joint",
    note: "Full autoregressive rhythm phrasing, longest 16th streams, official-matched NPS & ultra-clean touch.",
  },
] as const;
export type Mpr30RhythmMode = (typeof MPR30_RHYTHM_MODES)[number]["id"];

export const MPR30_ERAS = [
  { id: "auto", label: "Auto (Pure Audio)" },
  { id: "shin_chou_geki", label: "真超檄 · maimai ~ GreeN+" },
  { id: "orange_pink", label: "橙桃 · ORANGE ~ PiNK+" },
  { id: "murasaki_finale", label: "紫白雪輝 · MURASAKi ~ FiNALE" },
  { id: "dx_splash", label: "熊華爽煌 · DX ~ Splash+" },
  { id: "universe_festival", label: "宙星祭祝 · UNiVERSE ~ FESTiVAL+" },
  { id: "modern_dx", label: "双宴鏡彩圓+ · BUDDiES ~ CiRCLE+" },
] as const;
export type Mpr30Era = (typeof MPR30_ERAS)[number]["id"];

export const MPR30_VERSIONS = [
  "auto",
  "00 maimai",
  "01 PLUS",
  "02 GreeN",
  "03 GreeN PLUS",
  "04 ORANGE",
  "05 ORANGE PLUS",
  "06 PiNK",
  "07 PiNK PLUS",
  "08 MURASAKi",
  "09 MURASAKi PLUS",
  "10 MiLK",
  "11 MiLK PLUS",
  "12 FiNALE",
  "13 DX",
  "14 DX PLUS",
  "15 Splash",
  "16 Splash PLUS",
  "17 UNiVERSE",
  "18 UNiVERSE PLUS",
  "19 FESTiVAL",
  "20 FESTiVAL PLUS",
  "21 BUDDiES",
  "22 BUDDiES PLUS",
  "23 PRiSM",
  "24 PRiSM PLUS",
  "25 CiRCLE",
  "26 CiRCLE PLUS",
] as const;
export type Mpr30Version = (typeof MPR30_VERSIONS)[number];

export const MPR30_CHARTERS = [
  "auto",
  "はっぴー",
  "サファ太",
  "Jack",
  "Luxizhel",
  "某S氏",
  "mai-Star",
  "小鳥遊さん",
  "譜面-100号",
  "鳩ホルダー",
  "翠楼屋",
  "ロシェ@ペンギン",
  "ニャイン",
  "シチミヘルツ",
  "rioN",
  "ぴちネコ",
  "隅田川星人",
  "アマリリス",
  "華火職人",
  "玉子豆腐",
  "緑風 犬三郎",
  "じゃこレモン",
  "LabiLabi",
  "チャン@DP皆伝",
  "Techno Kitchen",
  "カマボコ君",
  "みそかつ侍",
  "Revo@LC",
  "しろいろ",
  "maimai TEAM",
  "すきやき奉行",
] as const;
export type Mpr30Charter = (typeof MPR30_CHARTERS)[number];

export type Mpr30ChartControls = Record<Mpr30NumericControlKey, number> & {
  rhythm_mode: Mpr30RhythmMode;
  era: Mpr30Era;
  version: Mpr30Version;
  charter: Mpr30Charter;
};

export const MPR30_CONTROL_DEFAULTS: Mpr30ChartControls = {
  rhythm_mode: "locked",
  inner_muri_penalty: 0.55,
  prior_logit_bias: 1.1,
  type_prior_scale: 1.5,
  tap_jack_penalty: 0.9,
  rhythm_temperature: 0.82,
  climax_gain: 0.0,
  cfg_scale: 1.0,
  era: "auto",
  version: "auto",
  charter: "auto",
};

export const MPR30_PRESETS: readonly {
  id: string;
  label: string;
  note: string;
  values: Mpr30ChartControls;
}[] = [
  {
    id: "gold-precision",
    label: "Gold Precision",
    note: "Verified MPR 3.0 flagship default: 0% infeasible, crisp onset lock & expressive slides.",
    values: { ...MPR30_CONTROL_DEFAULTS },
  },
  {
    id: "expressive-flow",
    label: "Expressive Flow",
    note: "Joint autoregressive rhythm mode with longer 16th streams and official-matched density.",
    values: {
      ...MPR30_CONTROL_DEFAULTS,
      rhythm_mode: "joint",
    },
  },
  {
    id: "extra-slides",
    label: "Extra Slides",
    note: "Boosts slide & DX touch variety with a lighter inner-ring guard for rich star choreography.",
    values: {
      ...MPR30_CONTROL_DEFAULTS,
      inner_muri_penalty: 0.25,
      type_prior_scale: 1.9,
    },
  },
  {
    id: "chorus-climax",
    label: "Chorus Climax",
    note: "Adds Aria 4.1 bar-level climax contrast so drops and choruses hit noticeably harder.",
    values: {
      ...MPR30_CONTROL_DEFAULTS,
      climax_gain: 0.7,
      prior_logit_bias: 1.2,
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
export type AnyChartControls = Record<string, number | string>;

export const ALL_CONTROL_LABELS: Record<string, string> = {
  ...Object.fromEntries(MPR22_CONTROLS.map((c) => [c.key, c.label])),
  ...Object.fromEntries(MPR30_CONTROLS.map((c) => [c.key, c.label])),
  rhythm_mode: "Rhythm mode",
  era: "Era",
  version: "Version",
  charter: "Charter",
};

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
 * Models offered by the API. MPR 3.0 Maestro is the new flagship default; MPR 2.2 and MPR 2.0 remain selectable.
 */
export const MODELS = [
  {
    id: "mpr-3.0",
    name: "MPR 3.0 Maestro",
    badge: "Flagship",
    description:
      "Aria 4.1 + 4.0 v2 ensemble (200 Hz transients + RoFormer) paired with Embodied Sonata 3.0 Flagship (98.6M, 88-dim HandCanvasV2, Locked/Joint rhythm & Era/Charter controls).",
    components: { aria: "4.1+4.0v2", sonata: "3.0-flagship-98m" },
    rerank: ["none"] as const,
    defaultRerank: "none" as const,
    supportsControls: true,
  },
  {
    id: "mpr-2.2",
    name: "MPR 2.2",
    badge: "Previous",
    description:
      "Aria Next v3 (Mel-Band-RoFormer vocals, 49M) paired with Embodied Sonata Next v2 (causal two-hand comfort field, 55M) and tunable chart controls.",
    components: { aria: "next-v3-soup", sonata: "next-v2" },
    rerank: ["none"] as const,
    defaultRerank: "none" as const,
    supportsControls: true,
  },
  {
    id: "mpr-2.0",
    name: "MPR 2.0",
    badge: "Legacy",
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
export const DEFAULT_MODEL: ModelId = "mpr-3.0";

export const KEY_PREFIX = "prx-";
