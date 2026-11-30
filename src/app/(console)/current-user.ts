import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { requireUser } from "@/lib/session";

/**
 * requireUser() once per request. The layout and the page render in parallel and both need the
 * user (the page must check on its own: a layout never guards the page below it), so this keeps
 * the session and Discord-gate lookups to one round per request.
 */
export const currentUser = cache(async () => {
  // Opt into request-time rendering before anything touches the database, so a build never
  // tries to prerender a signed-in page.
  await connection();
  return requireUser();
});

/** Where the public API lives, for chart objects' result URLs and code samples. */
export function apiBase(): string {
  return (process.env.API_URL ?? "https://api.prisx.tech").replace(/\/+$/, "");
}
