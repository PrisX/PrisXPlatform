import "server-only";
import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { ACCESS_RECHECK_MS, DISCORD_GUILD_ID, DISCORD_OPEN_GUILD_IDS, DISCORD_ROLE_ID } from "./config";
import { grantBetaOnce } from "./credits";
import { newId } from "./ids";

/**
 * Closed-beta gate: a user may use the platform only while their Discord account either holds
 * DISCORD_ROLE_ID in DISCORD_GUILD_ID, or is a member of a server in DISCORD_OPEN_GUILD_IDS.
 * Checked at sign-in and again once a day after that, using the user's own OAuth token
 * (scope guilds.members.read).
 */

export type AccessReason =
  | "not_member"
  | "missing_role"
  | "discord_error"
  | "no_discord_account"
  | "invite_required"
  | "suspended";
export type AccessResult = { granted: true } | { granted: false; reason: AccessReason };

const DISCORD_API = "https://discord.com/api/v10";

async function discordToken(userId: string): Promise<string | null> {
  const [acct] = await db()
    .select()
    .from(schema.account)
    .where(and(eq(schema.account.userId, userId), eq(schema.account.providerId, "discord")));
  if (!acct?.accessToken) return null;

  const expires = acct.accessTokenExpiresAt?.getTime() ?? Infinity;
  if (expires - Date.now() > 60_000 || !acct.refreshToken) return acct.accessToken;

  // Expired or about to: refresh it with Discord and store the new pair.
  const response = await fetch(`${DISCORD_API}/oauth2/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: acct.refreshToken,
      client_id: process.env.DISCORD_CLIENT_ID ?? "",
      client_secret: process.env.DISCORD_CLIENT_SECRET ?? "",
    }),
  });
  if (!response.ok) return null;
  const token = (await response.json()) as { access_token: string; refresh_token?: string; expires_in: number };
  await db()
    .update(schema.account)
    .set({
      accessToken: token.access_token,
      refreshToken: token.refresh_token ?? acct.refreshToken,
      accessTokenExpiresAt: new Date(Date.now() + token.expires_in * 1000),
      updatedAt: new Date(),
    })
    .where(eq(schema.account.id, acct.id));
  return token.access_token;
}

/** Asks Discord directly. Does not read or write the cached result. */
export async function askDiscord(userId: string): Promise<AccessResult> {
  if (process.env.DEV_SKIP_DISCORD_GATE === "1" && process.env.NODE_ENV !== "production") {
    return { granted: true };
  }
  const token = await discordToken(userId);
  if (!token) {
    const [google] = await db()
      .select({ id: schema.account.id })
      .from(schema.account)
      .where(and(eq(schema.account.userId, userId), eq(schema.account.providerId, "google")))
      .limit(1);
    return { granted: false, reason: google ? "invite_required" : "no_discord_account" };
  }

  // The PrisX server first (role needed), then the open servers (membership is enough). Asked one
  // at a time and stopped at the first pass: this Discord route has a tight per-token rate limit.
  const prisx = await guildMember(token, DISCORD_GUILD_ID);
  if (prisx.kind === "member" && prisx.roles.includes(DISCORD_ROLE_ID)) return { granted: true };
  let discordFailed = prisx.kind === "error";
  for (const guildId of DISCORD_OPEN_GUILD_IDS) {
    const open = await guildMember(token, guildId);
    if (open.kind === "member") return { granted: true };
    if (open.kind === "error") discordFailed = true;
  }
  // Refused. Say what's closest to passing: in the PrisX server without the role, else not in any.
  if (prisx.kind === "member") return { granted: false, reason: "missing_role" };
  return { granted: false, reason: discordFailed ? "discord_error" : "not_member" };
}

type GuildMember = { kind: "member"; roles: string[] } | { kind: "not_member" } | { kind: "error" };

async function guildMember(token: string, guildId: string): Promise<GuildMember> {
  const response = await fetch(`${DISCORD_API}/users/@me/guilds/${guildId}/member`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (response.status === 404 || response.status === 403) return { kind: "not_member" };
  if (!response.ok) return { kind: "error" };
  const member = (await response.json()) as { roles?: string[] };
  return { kind: "member", roles: member.roles ?? [] };
}

/**
 * Writes one audit_event row. Best-effort: a failed audit write is logged and never turns into a
 * refused sign-in.
 */
async function audit(event: {
  action: "sign_in_check" | "access_changed";
  actorUserId: string | null;
  targetUserId: string;
  detail: Record<string, unknown>;
}) {
  try {
    await db().insert(schema.auditEvent).values({ id: newId("evt"), ...event });
  } catch (error) {
    console.error("audit_event insert failed", error);
  }
}

const describe = (result: AccessResult) =>
  result.granted ? { result: "granted" } : { result: "refused", reason: result.reason };

/**
 * The user's access, asking Discord again when the last check is older than a day (or when
 * `force` is set, as right after sign-in). Gives the beta grant the first time access is granted.
 * A Discord outage does not lock out a user who passed recently: their last result stands.
 * A suspended user (blocked_at set) is refused without asking Discord.
 *
 * Audit trail: a forced check without `actorUserId` is a sign-in and writes `sign_in_check`; any
 * change to the stored result (first check, granted ↔ refused, or a new refusal reason) writes
 * `access_changed`, attributed to `actorUserId` when an admin asked for the check.
 */
export async function checkAccess(
  userId: string,
  { force = false, actorUserId = null }: { force?: boolean; actorUserId?: string | null } = {},
): Promise<AccessResult> {
  const [row] = await db()
    .select({
      granted: schema.user.accessGranted,
      checkedAt: schema.user.accessCheckedAt,
      reason: schema.user.accessReason,
      blockedAt: schema.user.blockedAt,
      referralCodeId: schema.user.referralCodeId,
      grantedAt: schema.user.grantedAt,
    })
    .from(schema.user)
    .where(eq(schema.user.id, userId));
  if (!row) return { granted: false, reason: "no_discord_account" };

  return evaluateAccessRow(userId, row, { force, actorUserId });
}

export type AccessRow = {
  granted: boolean;
  checkedAt: Date | null;
  reason: string | null;
  blockedAt: Date | null;
  referralCodeId: string | null;
  grantedAt: Date | null;
};

/** Evaluates access using an already-fetched user row, avoiding redundant Neon round trips. */
export async function evaluateAccessRow(
  userId: string,
  row: AccessRow,
  { force = false, actorUserId = null }: { force?: boolean; actorUserId?: string | null } = {},
): Promise<AccessResult> {
  const signIn = force && !actorUserId;

  if (row.blockedAt) {
    const result: AccessResult = { granted: false, reason: "suspended" };
    if (signIn) await audit({ action: "sign_in_check", actorUserId: null, targetUserId: userId, detail: describe(result) });
    return result;
  }

  // Referral-invited users keep access permanently unless suspended by an admin.
  // Only run grantBetaOnce() when grantedAt is still null (avoids a SQL write CTE on every poll/page load).
  if (row.referralCodeId) {
    if (!row.grantedAt) await grantBetaOnce(userId);
    if (signIn) {
      await audit({
        action: "sign_in_check",
        actorUserId: null,
        targetUserId: userId,
        detail: { result: "granted", via: "referral" },
      });
    }
    return { granted: true };
  }

  const fresh = row.checkedAt && Date.now() - row.checkedAt.getTime() < ACCESS_RECHECK_MS;
  if (fresh && !force) {
    return row.granted ? { granted: true } : { granted: false, reason: (row.reason as AccessReason) ?? "not_member" };
  }

  const result = await askDiscord(userId);
  if (!result.granted && result.reason === "discord_error" && row.granted) {
    if (signIn) {
      await audit({
        action: "sign_in_check",
        actorUserId: null,
        targetUserId: userId,
        detail: { result: "granted", kept_last_result: true, discord: "discord_error" },
      });
    }
    return { granted: true }; // keep the last good result; ask again next time
  }
  await db()
    .update(schema.user)
    .set({
      accessGranted: result.granted,
      accessCheckedAt: new Date(),
      accessReason: result.granted ? null : result.reason,
      updatedAt: new Date(),
    })
    .where(eq(schema.user.id, userId));
  if (result.granted && !row.grantedAt) await grantBetaOnce(userId);

  const newReason = result.granted ? null : result.reason;
  const changed = !row.checkedAt || row.granted !== result.granted || (row.reason ?? null) !== newReason;
  if (signIn) await audit({ action: "sign_in_check", actorUserId: null, targetUserId: userId, detail: describe(result) });
  if (changed) {
    await audit({
      action: "access_changed",
      actorUserId,
      targetUserId: userId,
      detail: {
        ...describe(result),
        previous_result: row.checkedAt ? (row.granted ? "granted" : "refused") : "never_checked",
        previous_reason: row.checkedAt && !row.granted ? row.reason : null,
      },
    });
  }
  return result;
}
