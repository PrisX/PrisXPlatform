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
 * Models offered by the API. The latest MPR 2.0 pairing only.
 * HandSim 2.0 reranking is opt-in: its soft-penalty version has not been evaluated on the dev set
 * yet (Maiperatorinator journal 61 §3.3), so it is not the default.
 */
export const MODELS = [
  {
    id: "mpr-2.0",
    name: "MPR 2.0",
    description:
      "MPR Aria 2.0 (when notes happen) with MPR Sonata 2.0 v2.1 (what and where each note is). Optional HandSim 2.0 reranking.",
    components: { aria: "2.0", sonata: "2.0-v2.1", handsim: "2.0" },
    rerank: ["none", "handsim2"] as const,
    defaultRerank: "none" as const,
  },
] as const;
export type ModelId = (typeof MODELS)[number]["id"];
export type Rerank = "none" | "handsim2";
export const DEFAULT_MODEL: ModelId = "mpr-2.0";

export const KEY_PREFIX = "prx-";
