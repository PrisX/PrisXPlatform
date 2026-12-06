import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { requireUserContext } from "@/lib/session";

/**
 * Fetches user + access gate + admin flag once per request in ONE SQL LEFT JOIN.
 * Shared across layout and page via React cache().
 */
export const currentUserContext = cache(async () => {
  await connection();
  return requireUserContext();
});

export const currentUser = cache(async () => {
  const { user } = await currentUserContext();
  return user;
});

/** Where the public API lives, for chart objects' result URLs and code samples. */
export function apiBase(): string {
  return (process.env.API_URL ?? "https://api.prisx.tech").replace(/\/+$/, "");
}
