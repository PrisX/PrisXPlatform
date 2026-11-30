import "server-only";
import { and, count, desc, eq, isNull } from "drizzle-orm";
import { db, schema } from "@/db";
import { KEY_PREFIX, MAX_API_KEYS_PER_USER } from "./config";
import { ApiError } from "./errors";
import { newId, randomString, sha256Hex } from "./ids";

/** Keys look like "prx-" + 40 base62 characters. Only their SHA-256 is stored. */

export async function createApiKey(userId: string, name: string): Promise<{ key: string; id: string }> {
  const clean = name.trim().slice(0, 64) || "Untitled key";
  const [{ active }] = await db()
    .select({ active: count() })
    .from(schema.apiKey)
    .where(and(eq(schema.apiKey.userId, userId), isNull(schema.apiKey.revokedAt)));
  if (active >= MAX_API_KEYS_PER_USER) {
    throw new ApiError("invalid_request_error", `You can have at most ${MAX_API_KEYS_PER_USER} active keys.`);
  }
  const key = `${KEY_PREFIX}${randomString(40)}`;
  const id = newId("key");
  await db()
    .insert(schema.apiKey)
    .values({ id, userId, name: clean, hint: `${key.slice(0, 8)}…${key.slice(-4)}`, hash: await sha256Hex(key) });
  return { key, id };
}

export async function listApiKeys(userId: string) {
  return db()
    .select({
      id: schema.apiKey.id,
      name: schema.apiKey.name,
      hint: schema.apiKey.hint,
      createdAt: schema.apiKey.createdAt,
      lastUsedAt: schema.apiKey.lastUsedAt,
      revokedAt: schema.apiKey.revokedAt,
    })
    .from(schema.apiKey)
    .where(eq(schema.apiKey.userId, userId))
    .orderBy(desc(schema.apiKey.createdAt));
}

export async function revokeApiKey(userId: string, keyId: string): Promise<boolean> {
  const rows = await db()
    .update(schema.apiKey)
    .set({ revokedAt: new Date() })
    .where(and(eq(schema.apiKey.id, keyId), eq(schema.apiKey.userId, userId), isNull(schema.apiKey.revokedAt)))
    .returning({ id: schema.apiKey.id });
  return rows.length > 0;
}

/** Reads the key from `x-api-key` or `Authorization: Bearer …`. */
export function keyFromRequest(request: Request): string | null {
  const direct = request.headers.get("x-api-key");
  if (direct) return direct.trim();
  const auth = request.headers.get("authorization");
  const match = auth?.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

/** The key's owner, or an authentication_error. Records when the key was last used (per minute). */
export async function authenticateKey(request: Request): Promise<{ userId: string; keyId: string }> {
  const key = keyFromRequest(request);
  if (!key) {
    throw new ApiError("authentication_error", "Missing API key. Send it as `x-api-key` or `Authorization: Bearer`.");
  }
  if (!key.startsWith(KEY_PREFIX)) throw new ApiError("authentication_error", "Invalid API key.");
  const [row] = await db()
    .select({ id: schema.apiKey.id, userId: schema.apiKey.userId, revokedAt: schema.apiKey.revokedAt, lastUsedAt: schema.apiKey.lastUsedAt })
    .from(schema.apiKey)
    .where(eq(schema.apiKey.hash, await sha256Hex(key)));
  if (!row || row.revokedAt) throw new ApiError("authentication_error", "Invalid API key.");
  if (!row.lastUsedAt || Date.now() - row.lastUsedAt.getTime() > 60_000) {
    await db().update(schema.apiKey).set({ lastUsedAt: new Date() }).where(eq(schema.apiKey.id, row.id));
  }
  return { userId: row.userId, keyId: row.id };
}
