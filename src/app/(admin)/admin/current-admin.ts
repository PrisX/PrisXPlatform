import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { requireAdmin } from "@/lib/admin";

/**
 * requireAdmin() once per request, shared by the admin layout and its page (both must check).
 * connection() first, so a build never tries to prerender an admin page.
 */
export const currentAdmin = cache(async () => {
  await connection();
  return requireAdmin();
});
