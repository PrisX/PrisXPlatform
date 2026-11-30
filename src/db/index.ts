import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Neon over HTTP: one stateless request per query, which suits Workers (no sockets to keep
 * open between requests). There are no interactive transactions on this driver, so anything that
 * must be atomic is written as a single SQL statement (see src/lib/credits.ts).
 */
function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set (see .env.example)");
  return drizzle(neon(url), { schema });
}

let cached: ReturnType<typeof connect> | undefined;

export function db() {
  cached ??= connect();
  return cached;
}

export { schema };
