import "server-only";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db, schema } from "@/db";
import { checkAccess } from "./access";
import { getSession } from "./auth";

/**
 * For console pages and server actions: the signed-in user who currently passes the Discord
 * gate. Redirects to /login when signed out and to /no-access when the gate refuses.
 */
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  const access = await checkAccess(session.user.id);
  if (!access.granted) redirect(`/no-access?reason=${access.reason}`);
  const [row] = await db().select().from(schema.user).where(eq(schema.user.id, session.user.id));
  if (!row) redirect("/login");
  return row;
}
