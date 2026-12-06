import "server-only";
import { and, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db, schema } from "@/db";
import { evaluateAccessRow } from "./access";
import { getSession } from "./auth";

function adminDiscordIds(): Set<string> {
  return new Set(
    (process.env.ADMIN_DISCORD_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
}

/**
 * Fetches the signed-in user + Discord account id in ONE SQL LEFT JOIN, evaluates the beta gate
 * without re-querying `user`, and computes admin status in the same round trip.
 * Deduplicated per request via React `cache()`.
 */
export const requireUserContext = cache(async () => {
  const session = await getSession();
  if (!session) redirect("/login");
  const [joined] = await db()
    .select({
      user: schema.user,
      discordAccountId: schema.account.accountId,
    })
    .from(schema.user)
    .leftJoin(
      schema.account,
      and(eq(schema.account.userId, schema.user.id), eq(schema.account.providerId, "discord")),
    )
    .where(eq(schema.user.id, session.user.id))
    .limit(1);
  if (!joined) redirect("/login");

  const u = joined.user;
  const access = await evaluateAccessRow(u.id, {
    granted: u.accessGranted,
    checkedAt: u.accessCheckedAt,
    reason: u.accessReason,
    blockedAt: u.blockedAt,
    referralCodeId: u.referralCodeId,
    grantedAt: u.grantedAt,
  });
  if (!access.granted) redirect(`/no-access?reason=${access.reason}`);

  // If the first-time beta grant just ran during evaluateAccessRow, re-read fresh balance once.
  let user = u;
  if (!u.grantedAt) {
    const [fresh] = await db().select().from(schema.user).where(eq(schema.user.id, u.id)).limit(1);
    if (fresh) user = fresh;
  }

  const admins = adminDiscordIds();
  const isAdmin = joined.discordAccountId !== null && admins.has(joined.discordAccountId);
  return { user, isAdmin };
});

/**
 * For console pages and server actions: the signed-in user who currently passes the Discord
 * gate. Redirects to /login when signed out and to /no-access when the gate refuses.
 */
export async function requireUser() {
  const { user } = await requireUserContext();
  return user;
}
