import "server-only";
import { and, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { cache } from "react";
import { db, schema } from "@/db";
import { requireUserContext } from "./session";

/**
 * The admin gate. An admin is a user whose Discord account id is listed in ADMIN_DISCORD_IDS
 * (comma-separated). Everyone else gets a plain 404 from /admin, so the area is never revealed.
 */

function adminDiscordIds(): Set<string> {
  return new Set(
    (process.env.ADMIN_DISCORD_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
}

/** The Discord user id behind a platform user, or null. */
export const discordIdOf = cache(async (userId: string): Promise<string | null> => {
  const [row] = await db()
    .select({ accountId: schema.account.accountId })
    .from(schema.account)
    .where(and(eq(schema.account.userId, userId), eq(schema.account.providerId, "discord")))
    .limit(1);
  return row?.accountId ?? null;
});

export const isAdmin = cache(async (userId: string): Promise<boolean> => {
  const ids = adminDiscordIds();
  if (ids.size === 0) return false;
  const discordId = await discordIdOf(userId);
  return discordId !== null && ids.has(discordId);
});

/**
 * For every admin page, server action and route: the signed-in, allowed user who is an admin.
 * Reuses the single LEFT JOIN query from requireUserContext (zero extra DB round trips).
 */
export async function requireAdmin() {
  const { user, isAdmin: allowed } = await requireUserContext();
  if (!allowed) notFound();
  return user;
}
