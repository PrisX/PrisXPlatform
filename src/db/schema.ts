import { boolean, index, integer, jsonb, pgTable, real, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

// ---------------------------------------------------------------- Better Auth core tables
// Column names follow Better Auth's defaults; extra columns on `user` are declared as
// additionalFields in src/lib/auth.ts.

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  /** Credit balance in US cents. Never negative (enforced by every charge). */
  balanceCents: integer("balance_cents").notNull().default(0),
  /** Result of the last Discord server/role check. */
  accessGranted: boolean("access_granted").notNull().default(false),
  accessCheckedAt: timestamp("access_checked_at"),
  /** Why access was refused the last time: not_member | missing_role | discord_error. */
  accessReason: text("access_reason"),
  /** Set once, the first time access is granted, so the beta grant is given only once. */
  grantedAt: timestamp("granted_at"),
  /** Set while an admin has suspended the account: every request is refused (reason "suspended"). */
  blockedAt: timestamp("blocked_at"),
  /** The admin's reason for the suspension. Internal: never shown to the user. */
  blockedReason: text("blocked_reason"),
  /** Set when access was granted via a referral invite code; bypasses daily Discord rechecks. */
  referralCodeId: text("referral_code_id"),
  referralGrantedAt: timestamp("referral_granted_at"),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [index("account_user_idx").on(t.userId)],
);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ---------------------------------------------------------------- Platform tables

export const apiKey = pgTable(
  "api_key",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    /** First characters of the key, shown in the console to tell keys apart (e.g. "prx-a1b2c3"). */
    hint: text("hint").notNull(),
    /** SHA-256 of the full key, hex. The key itself is shown once and never stored. */
    hash: text("hash").notNull().unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    lastUsedAt: timestamp("last_used_at"),
    revokedAt: timestamp("revoked_at"),
  },
  (t) => [index("api_key_user_idx").on(t.userId)],
);

/** Every change to a balance. Sum of amountCents per user equals user.balanceCents. */
export const creditLedger = pgTable(
  "credit_ledger",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    /** Positive for grants, refunds and RLHF rewards; negative for charges. */
    amountCents: integer("amount_cents").notNull(),
    kind: text("kind", { enum: ["grant", "charge", "refund", "adjust", "rlhf_reward"] }).notNull(),
    jobId: text("job_id"),
    note: text("note"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("credit_ledger_user_idx").on(t.userId, t.createdAt)],
);

export type ChartSpec = { difficulty: string; level: number };

export const chartJob = pgTable(
  "chart_job",
  {
    /** Public id, e.g. "chart_01J…". */
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    /** Null when submitted from the console Playground. */
    apiKeyId: text("api_key_id"),
    originJobId: text("origin_job_id"),
    status: text("status", {
      enum: ["queued", "running", "succeeded", "failed", "cancelled"],
    })
      .notNull()
      .default("queued"),
    /** Human-readable progress from the origin, e.g. "Sonata 2.0: MASTER". */
    stage: text("stage"),
    model: text("model").notNull(),
    rerank: text("rerank").notNull().default("none"),
    title: text("title").notNull(),
    artist: text("artist"),
    filename: text("filename").notNull(),
    audioBytes: integer("audio_bytes").notNull(),
    durationSeconds: real("duration_seconds").notNull(),
    charts: jsonb("charts").$type<ChartSpec[]>().notNull(),
    /** Optional MPR 2.2 decoding controls (null when defaults or mpr-2.0). */
    controls: jsonb("controls").$type<Record<string, number | string> | null>(),
    seed: integer("seed"),
    costCents: integer("cost_cents").notNull(),
    refundedCents: integer("refunded_cents").notNull().default(0),
    error: text("error"),
    /** KV key of the finished zip, once copied from the origin. */
    resultKey: text("result_key"),
    resultBytes: integer("result_bytes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    startedAt: timestamp("started_at"),
    finishedAt: timestamp("finished_at"),
    expiresAt: timestamp("expires_at"),
  },
  (t) => [index("chart_job_user_idx").on(t.userId, t.createdAt), index("chart_job_status_idx").on(t.status)],
);

/**
 * What happened to an account and who did it: admin actions, access changes and sign-in checks.
 * Credit changes, jobs and sessions have their own tables; the admin timeline merges all four.
 * No foreign keys on purpose: the trail outlives the rows it names.
 */
export const auditEvent = pgTable(
  "audit_event",
  {
    id: text("id").primaryKey(),
    /** The admin who acted, or null for the platform itself (sign-in checks, access changes). */
    actorUserId: text("actor_user_id"),
    /**
     * sign_in_check | access_changed | access_rechecked | credits_adjusted | user_suspended |
     * user_unsuspended | keys_revoked | job_cancelled_by_admin
     */
    action: text("action").notNull(),
    targetUserId: text("target_user_id"),
    targetJobId: text("target_job_id"),
    detail: jsonb("detail").$type<Record<string, unknown>>().notNull().default({}),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    index("audit_event_created_idx").on(t.createdAt),
    index("audit_event_target_user_idx").on(t.targetUserId, t.createdAt),
  ],
);

/** Admin-issued invite / referral codes that unlock closed-beta access on /no-access. */
export const referralCode = pgTable("referral_code", {
  id: text("id").primaryKey(),
  /** Uppercase normalized code string, e.g. "PRX-BETA-2026". */
  code: text("code").notNull().unique(),
  note: text("note"),
  /** Null means unlimited redemptions. */
  maxUses: integer("max_uses"),
  usedCount: integer("used_count").notNull().default(0),
  /** Null means the code does not expire. */
  expiresAt: timestamp("expires_at"),
  revokedAt: timestamp("revoked_at"),
  createdByUserId: text("created_by_user_id").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const referralRedemption = pgTable(
  "referral_redemption",
  {
    id: text("id").primaryKey(),
    codeId: text("code_id")
      .notNull()
      .references(() => referralCode.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("referral_redemption_code_user_uidx").on(t.codeId, t.userId),
    index("referral_redemption_code_idx").on(t.codeId, t.createdAt),
  ],
);

/** Admin-issued credit promo codes redeemable on /billing (once per user per code). */
export const creditCode = pgTable("credit_code", {
  id: text("id").primaryKey(),
  /** Uppercase normalized code string, e.g. "MPR22-LAUNCH". */
  code: text("code").notNull().unique(),
  /** Credits granted on redemption, in US cents (> 0). */
  amountCents: integer("amount_cents").notNull(),
  note: text("note"),
  /** Null means unlimited total redemptions across distinct users. */
  maxUses: integer("max_uses"),
  usedCount: integer("used_count").notNull().default(0),
  /** Null means the code does not expire. */
  expiresAt: timestamp("expires_at"),
  revokedAt: timestamp("revoked_at"),
  createdByUserId: text("created_by_user_id").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const creditCodeRedemption = pgTable(
  "credit_code_redemption",
  {
    id: text("id").primaryKey(),
    codeId: text("code_id")
      .notNull()
      .references(() => creditCode.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    amountCents: integer("amount_cents").notNull(),
    ledgerId: text("ledger_id").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("credit_code_redemption_code_user_uidx").on(t.codeId, t.userId),
    index("credit_code_redemption_code_idx").on(t.codeId, t.createdAt),
  ],
);

export const rlhfClip = pgTable(
  "rlhf_clip",
  {
    id: text("id").primaryKey(),
    /** Clip identifier on the GPU origin (`state/rlhf-pool/<originClipId>`). */
    originClipId: text("origin_clip_id").notNull().unique(),
    songTitle: text("song_title").notNull(),
    songArtist: text("song_artist"),
    songHash: text("song_hash").notNull(),
    difficulty: text("difficulty").notNull(),
    level: real("level").notNull(),
    slot: integer("slot").notNull(),
    bpm: real("bpm").notNull(),
    firstSec: real("first_sec").notNull(),
    durationSec: real("duration_sec").notNull(),
    barStart: integer("bar_start").notNull(),
    barEnd: integer("bar_end").notNull(),
    modelA: text("model_a").notNull(),
    modelB: text("model_b").notNull(),
    maidataA: text("maidata_a").notNull(),
    maidataB: text("maidata_b").notNull(),
    snippetA: text("snippet_a").notNull(),
    snippetB: text("snippet_b").notNull(),
    headerTemplate: text("header_template").notNull(),
    metaA: jsonb("meta_a").$type<Record<string, unknown>>().notNull().default({}),
    metaB: jsonb("meta_b").$type<Record<string, unknown>>().notNull().default({}),
    isCalibration: boolean("is_calibration").notNull().default(false),
    /** Canonical expected winner ("a" | "b") when isCalibration is true. */
    calibrationExpected: text("calibration_expected"),
    active: boolean("active").notNull().default(true),
    voteCount: integer("vote_count").notNull().default(0),
    editCount: integer("edit_count").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    index("rlhf_clip_active_votes_idx").on(t.active, t.voteCount),
    index("rlhf_clip_song_hash_idx").on(t.songHash),
  ],
);

export const rlhfSubmission = pgTable(
  "rlhf_submission",
  {
    id: text("id").primaryKey(),
    clipId: text("clip_id")
      .notNull()
      .references(() => rlhfClip.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    /** True when the UI displayed canonical B on the left and A on the right. */
    swapped: boolean("swapped").notNull().default(false),
    /** Preference in canonical A/B coordinates (already un-swapped). */
    choice: text("choice", { enum: ["a", "b", "tie", "both_bad"] }).notNull(),
    reasons: jsonb("reasons").$type<string[]>().notNull().default([]),
    /** Canonical edit origin: none | edit_a | edit_b | rewrite. */
    editMode: text("edit_mode", { enum: ["none", "edit_a", "edit_b", "rewrite"] }).notNull().default("none"),
    editedSnippet: text("edited_snippet"),
    editedMaidata: text("edited_maidata"),
    editAudit: jsonb("edit_audit").$type<Record<string, unknown> | null>(),
    comment: text("comment"),
    listenASec: real("listen_a_sec").notNull().default(0),
    listenBSec: real("listen_b_sec").notNull().default(0),
    dwellSec: real("dwell_sec").notNull().default(0),
    calibrationPassed: boolean("calibration_passed"),
    rewardCents: integer("reward_cents").notNull().default(0),
    ledgerId: text("ledger_id"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("rlhf_submission_clip_user_uidx").on(t.clipId, t.userId),
    index("rlhf_submission_user_idx").on(t.userId, t.createdAt),
    index("rlhf_submission_clip_idx").on(t.clipId, t.createdAt),
  ],
);

export type User = typeof user.$inferSelect;
export type ApiKey = typeof apiKey.$inferSelect;
export type ChartJob = typeof chartJob.$inferSelect;
export type LedgerEntry = typeof creditLedger.$inferSelect;
export type AuditEvent = typeof auditEvent.$inferSelect;
export type ReferralCode = typeof referralCode.$inferSelect;
export type CreditCode = typeof creditCode.$inferSelect;
export type RlhfClip = typeof rlhfClip.$inferSelect;
export type RlhfSubmission = typeof rlhfSubmission.$inferSelect;
