import "server-only";
import { and, desc, eq, notInArray, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import type { RlhfClip } from "@/db/schema";
import {
  modelDisplayName,
  RLHF_EDIT_REWARD_CENTS,
  RLHF_MIN_LISTEN_SECONDS,
  RLHF_REWRITE_REWARD_CENTS,
  RLHF_VOTE_REWARD_CENTS,
} from "./config";
import { ApiError } from "./errors";
import { newId } from "./ids";
import { runInBackground } from "./kv";
import { originRlhfGenerateOne, originRlhfPool, originRlhfValidateEdit, type OriginEditAudit, type OriginRlhfClip } from "./origin";
import {
  assembleClipMaidata,
  filterValidReasons,
  type RlhfEditMode,
  validateSimaiSnippetBasic,
} from "./rlhf-simai";

/*
 * RLHF Arena domain logic:
 * - Stateless HMAC-signed clip assignment tokens (prevents forging swap state or clip ids).
 * - Tiered credit rewards with NO daily cap:
 *     1x = $1.00 (100 cents) for blind A/B preference vote
 *     5x = $5.00 (500 cents) for verified edit starting from A or B
 *     10x = $10.00 (1000 cents) for verified scratch rewrite
 * - Single-statement Neon CTE atomic insert + clip counter bump + credit grant + ledger row.
 */

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

type Rows<T> = { rows: T[] };
async function exec<T>(query: ReturnType<typeof sql>): Promise<T[]> {
  const result = (await db().execute(query)) as unknown as Rows<T>;
  return result.rows;
}

// ---------------------------------------------------------------- HMAC assignment token

type AssignmentPayload = {
  u: string;
  c: string;
  s: boolean;
  t: number;
};

function signingSecret(): string {
  return process.env.BETTER_AUTH_SECRET || process.env.ORIGIN_SECRET || "dev-rlhf-secret";
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmacSign(message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(signingSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

export async function signAssignmentToken(payload: AssignmentPayload): Promise<string> {
  const body = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = await hmacSign(body);
  return `${body}.${sig}`;
}

export async function verifyAssignmentToken(token: string, expectedUserId: string): Promise<AssignmentPayload> {
  const dot = token.indexOf(".");
  if (dot <= 0) throw new ApiError("invalid_request_error", "Invalid RLHF session token.");
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expectedSig = await hmacSign(body);
  if (sig.length !== expectedSig.length) {
    throw new ApiError("invalid_request_error", "Invalid RLHF session token.");
  }
  let mismatch = 0;
  for (let i = 0; i < sig.length; i++) mismatch |= sig.charCodeAt(i) ^ expectedSig.charCodeAt(i);
  if (mismatch !== 0) throw new ApiError("invalid_request_error", "Invalid RLHF session token.");

  let parsed: AssignmentPayload;
  try {
    parsed = JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as AssignmentPayload;
  } catch {
    throw new ApiError("invalid_request_error", "Malformed RLHF session token.");
  }
  if (parsed.u !== expectedUserId) {
    throw new ApiError("permission_error", "This RLHF assignment belongs to another session.");
  }
  if (Date.now() - parsed.t > TOKEN_TTL_MS) {
    throw new ApiError("invalid_request_error", "This RLHF clip expired. Load a fresh clip to continue.");
  }
  return parsed;
}

// ---------------------------------------------------------------- user stats & next clip

export type UserRlhfStats = {
  totalSubmissions: number;
  votes: number;
  edits: number;
  rewrites: number;
  earnedCents: number;
  remainingClips: number;
};

export async function getUserRlhfStats(userId: string): Promise<UserRlhfStats> {
  const [subRow] = await exec<{
    total: number;
    votes: number;
    edits: number;
    rewrites: number;
    earned: number;
  }>(sql`
    select
      count(*)::int as total,
      count(*) filter (where edit_mode = 'none')::int as votes,
      count(*) filter (where edit_mode in ('edit_a', 'edit_b'))::int as edits,
      count(*) filter (where edit_mode = 'rewrite')::int as rewrites,
      coalesce(sum(reward_cents), 0)::int as earned
    from rlhf_submission
    where user_id = ${userId}
  `);

  const [remRow] = await exec<{ remaining: number }>(sql`
    select count(*)::int as remaining
    from rlhf_clip c
    where c.active = true
      and not exists (
        select 1 from rlhf_submission s
        where s.clip_id = c.id and s.user_id = ${userId}
      )
  `);

  return {
    totalSubmissions: Number(subRow?.total ?? 0),
    votes: Number(subRow?.votes ?? 0),
    edits: Number(subRow?.edits ?? 0),
    rewrites: Number(subRow?.rewrites ?? 0),
    earnedCents: Number(subRow?.earned ?? 0),
    remainingClips: Number(remRow?.remaining ?? 0),
  };
}

export type BlindClipAssignment = {
  token: string;
  clip: {
    id: string;
    songTitle: string;
    songArtist: string | null;
    difficulty: string;
    level: number;
    slot: number;
    bpm: number;
    firstSec: number;
    durationSec: number;
    barStart: number;
    barEnd: number;
    audioUrl: string;
    headerTemplate: string;
    left: { label: "A"; maidata: string; snippet: string };
    right: { label: "B"; maidata: string; snippet: string };
  };
  rewards: {
    voteCents: number;
    editCents: number;
    rewriteCents: number;
    minListenSeconds: number;
  };
  stats: UserRlhfStats;
};

async function buildAssignment(userId: string, chosen: RlhfClip, stats: UserRlhfStats): Promise<BlindClipAssignment> {
  const swapped = Math.random() < 0.5;
  const token = await signAssignmentToken({
    u: userId,
    c: chosen.id,
    s: swapped,
    t: Date.now(),
  });

  const leftMaidata = swapped ? chosen.maidataB : chosen.maidataA;
  const rightMaidata = swapped ? chosen.maidataA : chosen.maidataB;
  const leftSnippet = swapped ? chosen.snippetB : chosen.snippetA;
  const rightSnippet = swapped ? chosen.snippetA : chosen.snippetB;

  return {
    token,
    clip: {
      id: chosen.id,
      songTitle: chosen.songTitle,
      songArtist: chosen.songArtist,
      difficulty: chosen.difficulty,
      level: chosen.level,
      slot: chosen.slot,
      bpm: chosen.bpm,
      firstSec: chosen.firstSec,
      durationSec: chosen.durationSec,
      barStart: chosen.barStart,
      barEnd: chosen.barEnd,
      audioUrl: `/api/console/rlhf/clips/${encodeURIComponent(chosen.id)}/audio`,
      headerTemplate: chosen.headerTemplate,
      left: { label: "A", maidata: leftMaidata, snippet: leftSnippet },
      right: { label: "B", maidata: rightMaidata, snippet: rightSnippet },
    },
    rewards: {
      voteCents: RLHF_VOTE_REWARD_CENTS,
      editCents: RLHF_EDIT_REWARD_CENTS,
      rewriteCents: RLHF_REWRITE_REWARD_CENTS,
      minListenSeconds: RLHF_MIN_LISTEN_SECONDS,
    },
    stats,
  };
}

export async function upsertOriginClip(c: OriginRlhfClip): Promise<{ clip: RlhfClip; inserted: boolean }> {
  const id = newId("clip");
  const rows = await exec<{ id: string }>(sql`
    INSERT INTO rlhf_clip (
      id, origin_clip_id, song_title, song_artist, song_hash,
      difficulty, level, slot, bpm, first_sec, duration_sec,
      bar_start, bar_end, model_a, model_b, maidata_a, maidata_b,
      snippet_a, snippet_b, header_template, meta_a, meta_b,
      is_calibration, calibration_expected, active
    )
    VALUES (
      ${id}, ${c.clip_id}, ${c.song_title}, ${c.song_artist ?? null}, ${c.song_hash},
      ${c.difficulty}, ${Number(c.level)}, ${Number(c.slot)}, ${Number(c.bpm)},
      ${Number(c.first_sec)}, ${Number(c.duration_sec)},
      ${Number(c.bar_start)}, ${Number(c.bar_end)},
      ${c.model_a}, ${c.model_b}, ${c.maidata_a}, ${c.maidata_b},
      ${c.snippet_a}, ${c.snippet_b}, ${c.header_template},
      ${JSON.stringify(c.meta_a ?? {})}::jsonb,
      ${JSON.stringify(c.meta_b ?? {})}::jsonb,
      ${Boolean(c.is_calibration)}, ${c.calibration_expected ?? null}, true
    )
    ON CONFLICT (origin_clip_id) DO NOTHING
    RETURNING id
  `);
  const [clip] = await db()
    .select()
    .from(schema.rlhfClip)
    .where(eq(schema.rlhfClip.originClipId, c.clip_id))
    .limit(1);
  if (!clip) throw new ApiError("api_error", "Could not persist generated RLHF clip.");
  return { clip, inserted: rows.length > 0 };
}

/** Generates a brand-new 4-bar blind comparison clip in real time on the GPU origin and assigns it immediately. */
export async function generateFreshClipForUser(userId: string): Promise<{
  assignment: BlindClipAssignment;
  stats: UserRlhfStats;
}> {
  const rawClip = await originRlhfGenerateOne({ bars: 4 });
  const { clip } = await upsertOriginClip(rawClip);
  const stats = await getUserRlhfStats(userId);
  const assignment = await buildAssignment(userId, clip, stats);
  return { assignment, stats };
}

export async function getNextClipForUser(userId: string): Promise<{
  assignment: BlindClipAssignment | null;
  stats: UserRlhfStats;
}> {
  const stats = await getUserRlhfStats(userId);
  if (stats.remainingClips === 0) {
    return { assignment: null, stats };
  }

  const seenRows = await db()
    .select({ clipId: schema.rlhfSubmission.clipId })
    .from(schema.rlhfSubmission)
    .where(eq(schema.rlhfSubmission.userId, userId));
  const seenIds = seenRows.map((r) => r.clipId);

  // Pull a small candidate pool with lowest vote counts so every clip gathers multi-rater consensus.
  const candidates = await db()
    .select()
    .from(schema.rlhfClip)
    .where(
      seenIds.length > 0
        ? and(eq(schema.rlhfClip.active, true), notInArray(schema.rlhfClip.id, seenIds))
        : eq(schema.rlhfClip.active, true),
    )
    .orderBy(schema.rlhfClip.voteCount, desc(schema.rlhfClip.createdAt))
    .limit(12);

  if (candidates.length === 0) {
    return { assignment: null, stats };
  }

  // Silently warm-generate 1 fresh clip in the background when the user is nearly through ready clips.
  if (stats.remainingClips <= 2) {
    runInBackground(
      originRlhfGenerateOne({ bars: 4 })
        .then((c) => upsertOriginClip(c))
        .catch(() => undefined),
    );
  }

  // Randomly sample from the least-voted candidates to diversify songs across sessions.
  const chosen: RlhfClip = candidates[Math.floor(Math.random() * candidates.length)];
  const assignment = await buildAssignment(userId, chosen, stats);
  return { stats, assignment };
}

// ---------------------------------------------------------------- submit & atomic reward

export type SubmitRlhfInput = {
  userId: string;
  token: string;
  /** UI-space choice ("left" = displayed Version A, "right" = displayed Version B, "tie", "both_bad"). */
  uiChoice: "left" | "right" | "tie" | "both_bad";
  reasons?: unknown;
  /** UI-space edit mode ("none" | "edit_left" | "edit_right" | "rewrite"). */
  uiEditMode?: "none" | "edit_left" | "edit_right" | "rewrite";
  editedSnippet?: string | null;
  comment?: string | null;
  listenLeftSec?: number;
  listenRightSec?: number;
};

export type SubmitRlhfResult = {
  submissionId: string;
  rewardCents: number;
  rewardTier: "vote" | "edit" | "rewrite" | "calibration_missed";
  newBalanceCents: number;
  reveal: {
    leftModel: string;
    rightModel: string;
    isCalibration: boolean;
    calibrationPassed: boolean | null;
  };
  editAudit: OriginEditAudit | null;
};

export async function submitRlhfFeedback(input: SubmitRlhfInput): Promise<SubmitRlhfResult> {
  const payload = await verifyAssignmentToken(input.token, input.userId);
  const dwellSec = Math.max(0, (Date.now() - payload.t) / 1000);

  const [clip] = await db()
    .select()
    .from(schema.rlhfClip)
    .where(eq(schema.rlhfClip.id, payload.c))
    .limit(1);
  if (!clip) throw new ApiError("not_found_error", "RLHF clip no longer exists.");

  const listenLeft = Number.isFinite(input.listenLeftSec) ? Math.max(0, Number(input.listenLeftSec)) : 0;
  const listenRight = Number.isFinite(input.listenRightSec) ? Math.max(0, Number(input.listenRightSec)) : 0;

  if (listenLeft < RLHF_MIN_LISTEN_SECONDS || listenRight < RLHF_MIN_LISTEN_SECONDS) {
    throw new ApiError(
      "invalid_request_error",
      `Please watch at least ${RLHF_MIN_LISTEN_SECONDS}s of both Version A and Version B before submitting.`,
    );
  }
  if (dwellSec < RLHF_MIN_LISTEN_SECONDS) {
    throw new ApiError("invalid_request_error", "Please review both versions before submitting.");
  }

  // Un-swap UI-space labels into canonical clip A / B coordinates.
  const swapped = payload.s;
  let canonicalChoice: "a" | "b" | "tie" | "both_bad";
  if (input.uiChoice === "left") canonicalChoice = swapped ? "b" : "a";
  else if (input.uiChoice === "right") canonicalChoice = swapped ? "a" : "b";
  else canonicalChoice = input.uiChoice;

  const uiEditMode = input.uiEditMode ?? "none";
  let canonicalEditMode: RlhfEditMode = "none";
  if (uiEditMode === "edit_left") canonicalEditMode = swapped ? "edit_b" : "edit_a";
  else if (uiEditMode === "edit_right") canonicalEditMode = swapped ? "edit_a" : "edit_b";
  else if (uiEditMode === "rewrite") canonicalEditMode = "rewrite";

  const listenASec = swapped ? listenRight : listenLeft;
  const listenBSec = swapped ? listenLeft : listenRight;
  const reasons = filterValidReasons(input.reasons);
  const comment = typeof input.comment === "string" && input.comment.trim() ? input.comment.trim().slice(0, 500) : null;

  let editedSnippet: string | null = null;
  let editedMaidata: string | null = null;
  let editAudit: OriginEditAudit | null = null;

  if (canonicalEditMode !== "none") {
    const rawSnippet = typeof input.editedSnippet === "string" ? input.editedSnippet.trim() : "";
    const basic = validateSimaiSnippetBasic(rawSnippet, canonicalEditMode, clip.snippetA, clip.snippetB);
    if (!basic.ok) {
      throw new ApiError("invalid_request_error", basic.error ?? "Invalid simai edit.");
    }
    editedSnippet = rawSnippet;
    editedMaidata = assembleClipMaidata(clip.headerTemplate, clip.slot, rawSnippet);

    // Run real CPU HandSim 3.0 + Strict Slide Auditor check on the origin when online.
    editAudit = await originRlhfValidateEdit(editedMaidata, clip.slot);
    if (editAudit && !editAudit.ok) {
      throw new ApiError("invalid_request_error", editAudit.error ?? "Origin rejected the simai chart syntax.");
    }
  }

  // Calibration verification (non-punitive to honest players; blocks random clickers on gold traps).
  let calibrationPassed: boolean | null = null;
  if (clip.isCalibration && (clip.calibrationExpected === "a" || clip.calibrationExpected === "b")) {
    calibrationPassed = canonicalChoice === clip.calibrationExpected || canonicalEditMode !== "none";
  }

  let rewardCents = RLHF_VOTE_REWARD_CENTS;
  let rewardTier: SubmitRlhfResult["rewardTier"] = "vote";
  let ledgerNote = `RLHF vote: ${clip.songTitle}`;

  if (calibrationPassed === false) {
    rewardCents = 0;
    rewardTier = "calibration_missed";
  } else if (canonicalEditMode === "rewrite") {
    rewardCents = RLHF_REWRITE_REWARD_CENTS;
    rewardTier = "rewrite";
    ledgerNote = `RLHF scratch rewrite (10x): ${clip.songTitle}`;
  } else if (canonicalEditMode === "edit_a" || canonicalEditMode === "edit_b") {
    rewardCents = RLHF_EDIT_REWARD_CENTS;
    rewardTier = "edit";
    ledgerNote = `RLHF chart edit (5x): ${clip.songTitle}`;
  }

  const submissionId = newId("rlhf");
  const ledgerId = rewardCents > 0 ? newId("led") : null;
  const isEdited = canonicalEditMode !== "none";
  const editAuditJson = editAudit ? JSON.stringify(editAudit) : null;

  const rows = await exec<{ id: string; balance_cents: number }>(sql`
    WITH ins AS (
      INSERT INTO rlhf_submission (
        id, clip_id, user_id, swapped, choice, reasons, edit_mode,
        edited_snippet, edited_maidata, edit_audit, comment,
        listen_a_sec, listen_b_sec, dwell_sec, calibration_passed,
        reward_cents, ledger_id
      )
      VALUES (
        ${submissionId}, ${clip.id}, ${input.userId}, ${swapped}, ${canonicalChoice},
        ${JSON.stringify(reasons)}::jsonb, ${canonicalEditMode},
        ${editedSnippet}, ${editedMaidata}, ${editAuditJson}::jsonb, ${comment},
        ${listenASec}, ${listenBSec}, ${Math.round(dwellSec * 10) / 10}, ${calibrationPassed},
        ${rewardCents}, ${ledgerId}
      )
      ON CONFLICT (clip_id, user_id) DO NOTHING
      RETURNING id, clip_id, user_id, reward_cents, ledger_id
    ),
    bump_clip AS (
      UPDATE rlhf_clip
      SET vote_count = vote_count + 1,
          edit_count = edit_count + ${isEdited ? 1 : 0}
      FROM ins
      WHERE rlhf_clip.id = ins.clip_id
      RETURNING rlhf_clip.id
    ),
    bump_user AS (
      UPDATE "user"
      SET balance_cents = "user".balance_cents + ins.reward_cents,
          updated_at = now()
      FROM ins
      WHERE "user".id = ins.user_id
      RETURNING "user".balance_cents
    ),
    led AS (
      INSERT INTO credit_ledger (id, user_id, amount_cents, kind, note)
      SELECT ins.ledger_id, ins.user_id, ins.reward_cents, 'rlhf_reward', ${ledgerNote}
      FROM ins
      WHERE ins.reward_cents > 0 AND ins.ledger_id IS NOT NULL
      RETURNING id
    )
    SELECT ins.id, bump_user.balance_cents
    FROM ins
    JOIN bump_user ON true
  `);

  if (!rows.length) {
    throw new ApiError("conflict_error", "You have already submitted feedback for this clip.");
  }

function formatRevealLabel(rawModel: string, rawMeta: unknown): string {
  if (rawModel === "calibration-degraded") return "Calibration check (degraded)";
  const baseName = modelDisplayName(rawModel);
  if (rawMeta && typeof rawMeta === "object") {
    const m = rawMeta as Record<string, unknown>;
    const prof = typeof m.profile_label === "string" && m.profile_label.trim() ? m.profile_label.trim() : null;
    const notes = typeof m.notes === "number" ? m.notes : null;
    const slides = typeof m.slides === "number" ? m.slides : null;
    const stats =
      notes !== null
        ? slides !== null
          ? ` (${notes} notes · ${slides} slides)`
          : ` (${notes} notes)`
        : "";
    if (prof) return `${baseName} · ${prof}${stats}`;
  }
  return baseName;
}

  const leftRawModel = swapped ? clip.modelB : clip.modelA;
  const rightRawModel = swapped ? clip.modelA : clip.modelB;
  const leftMeta = swapped ? clip.metaB : clip.metaA;
  const rightMeta = swapped ? clip.metaA : clip.metaB;

  return {
    submissionId: rows[0].id,
    rewardCents,
    rewardTier,
    newBalanceCents: Number(rows[0].balance_cents),
    reveal: {
      leftModel: formatRevealLabel(leftRawModel, leftMeta),
      rightModel: formatRevealLabel(rightRawModel, rightMeta),
      isCalibration: clip.isCalibration,
      calibrationPassed,
    },
    editAudit,
  };
}

// ---------------------------------------------------------------- origin sync & admin analytics

export async function syncClipsFromOrigin(limit = 200): Promise<{
  fetched: number;
  inserted: number;
  totalActive: number;
}> {
  const { clips } = await originRlhfPool(limit);
  let inserted = 0;

  for (const c of clips) {
    const res = await upsertOriginClip(c);
    if (res.inserted) inserted += 1;
  }

  const [cnt] = await exec<{ n: number }>(sql`select count(*)::int as n from rlhf_clip where active = true`);
  return { fetched: clips.length, inserted, totalActive: Number(cnt?.n ?? 0) };
}

export async function getAdminRlhfSummary() {
  const [poolRow] = await exec<{
    total_clips: number;
    active_clips: number;
    calibration_clips: number;
  }>(sql`
    select
      count(*)::int as total_clips,
      count(*) filter (where active = true)::int as active_clips,
      count(*) filter (where is_calibration = true)::int as calibration_clips
    from rlhf_clip
  `);

  const [subRow] = await exec<{
    total_subs: number;
    votes: number;
    edits: number;
    rewrites: number;
    total_rewards_cents: number;
    cal_total: number;
    cal_passed: number;
  }>(sql`
    select
      count(*)::int as total_subs,
      count(*) filter (where edit_mode = 'none')::int as votes,
      count(*) filter (where edit_mode in ('edit_a', 'edit_b'))::int as edits,
      count(*) filter (where edit_mode = 'rewrite')::int as rewrites,
      coalesce(sum(reward_cents), 0)::int as total_rewards_cents,
      count(*) filter (where calibration_passed is not null)::int as cal_total,
      count(*) filter (where calibration_passed = true)::int as cal_passed
    from rlhf_submission
  `);

  const matchupRows = await exec<{
    model_a: string;
    model_b: string;
    a_wins: number;
    b_wins: number;
    ties: number;
    both_bad: number;
  }>(sql`
    select
      coalesce(c.meta_a->>'profile_label', c.model_a) as model_a,
      coalesce(c.meta_b->>'profile_label', c.model_b) as model_b,
      count(*) filter (where s.choice = 'a')::int as a_wins,
      count(*) filter (where s.choice = 'b')::int as b_wins,
      count(*) filter (where s.choice = 'tie')::int as ties,
      count(*) filter (where s.choice = 'both_bad')::int as both_bad
    from rlhf_submission s
    join rlhf_clip c on c.id = s.clip_id
    where c.is_calibration = false
    group by 1, 2
    order by (count(*)) desc
  `);

  const raterRows = await exec<{
    user_id: string;
    name: string;
    total: number;
    edits: number;
    rewrites: number;
    earned_cents: number;
    cal_total: number;
    cal_passed: number;
  }>(sql`
    select
      s.user_id,
      u.name,
      count(*)::int as total,
      count(*) filter (where s.edit_mode in ('edit_a', 'edit_b'))::int as edits,
      count(*) filter (where s.edit_mode = 'rewrite')::int as rewrites,
      coalesce(sum(s.reward_cents), 0)::int as earned_cents,
      count(*) filter (where s.calibration_passed is not null)::int as cal_total,
      count(*) filter (where s.calibration_passed = true)::int as cal_passed
    from rlhf_submission s
    join "user" u on u.id = s.user_id
    group by s.user_id, u.name
    order by count(*) desc
    limit 25
  `);

  const recentSubs = await exec<{
    id: string;
    song_title: string;
    difficulty: string;
    level: number;
    user_name: string;
    choice: string;
    edit_mode: string;
    reward_cents: number;
    calibration_passed: boolean | null;
    created_at: string;
  }>(sql`
    select
      s.id,
      c.song_title,
      c.difficulty,
      c.level,
      u.name as user_name,
      s.choice,
      s.edit_mode,
      s.reward_cents,
      s.calibration_passed,
      s.created_at
    from rlhf_submission s
    join rlhf_clip c on c.id = s.clip_id
    join "user" u on u.id = s.user_id
    order by s.created_at desc
    limit 30
  `);

  return {
    pool: {
      totalClips: Number(poolRow?.total_clips ?? 0),
      activeClips: Number(poolRow?.active_clips ?? 0),
      calibrationClips: Number(poolRow?.calibration_clips ?? 0),
    },
    submissions: {
      total: Number(subRow?.total_subs ?? 0),
      votes: Number(subRow?.votes ?? 0),
      edits: Number(subRow?.edits ?? 0),
      rewrites: Number(subRow?.rewrites ?? 0),
      totalRewardsCents: Number(subRow?.total_rewards_cents ?? 0),
      calibrationTotal: Number(subRow?.cal_total ?? 0),
      calibrationPassed: Number(subRow?.cal_passed ?? 0),
    },
    matchups: matchupRows.map((m) => ({
      modelA: m.model_a,
      modelB: m.model_b,
      aWins: Number(m.a_wins),
      bWins: Number(m.b_wins),
      ties: Number(m.ties),
      bothBad: Number(m.both_bad),
    })),
    raters: raterRows.map((r) => ({
      userId: r.user_id,
      name: r.name,
      total: Number(r.total),
      edits: Number(r.edits),
      rewrites: Number(r.rewrites),
      earnedCents: Number(r.earned_cents),
      calibrationTotal: Number(r.cal_total),
      calibrationPassed: Number(r.cal_passed),
    })),
    recent: recentSubs.map((r) => ({
      id: r.id,
      songTitle: r.song_title,
      difficulty: r.difficulty,
      level: Number(r.level),
      userName: r.user_name,
      choice: r.choice,
      editMode: r.edit_mode,
      rewardCents: Number(r.reward_cents),
      calibrationPassed: r.calibration_passed,
      createdAt: new Date(r.created_at).toISOString(),
    })),
  };
}

export async function exportRlhfDatasetJsonl(): Promise<string> {
  const rows = await exec<Record<string, unknown>>(sql`
    WITH rater_acc AS (
      SELECT
        user_id,
        count(*) FILTER (WHERE calibration_passed IS NOT NULL)::int AS cal_n,
        count(*) FILTER (WHERE calibration_passed = true)::int AS cal_ok
      FROM rlhf_submission
      GROUP BY user_id
    )
    SELECT
      s.id AS submission_id,
      s.created_at,
      s.user_id,
      s.choice,
      s.reasons,
      s.edit_mode,
      s.edited_snippet,
      s.edited_maidata,
      s.edit_audit,
      s.comment,
      s.listen_a_sec,
      s.listen_b_sec,
      s.dwell_sec,
      s.calibration_passed,
      s.reward_cents,
      c.id AS clip_id,
      c.origin_clip_id,
      c.song_title,
      c.song_artist,
      c.song_hash,
      c.difficulty,
      c.level,
      c.slot,
      c.bpm,
      c.first_sec,
      c.duration_sec,
      c.bar_start,
      c.bar_end,
      c.model_a,
      c.model_b,
      c.meta_a,
      c.meta_b,
      c.snippet_a,
      c.snippet_b,
      c.is_calibration,
      c.calibration_expected,
      coalesce(ra.cal_n, 0)::int AS rater_cal_n,
      coalesce(ra.cal_ok, 0)::int AS rater_cal_ok
    FROM rlhf_submission s
    JOIN rlhf_clip c ON c.id = s.clip_id
    LEFT JOIN rater_acc ra ON ra.user_id = s.user_id
    ORDER BY s.created_at ASC
  `);

  return rows.map((row) => JSON.stringify(row)).join("\n") + (rows.length ? "\n" : "");
}
