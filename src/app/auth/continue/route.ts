import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/access";
import { getSession } from "@/lib/auth";

/**
 * Where Discord sign-in lands (callbackURL). Asks Discord about server membership and role right
 * away, gives the beta grant on first success, then sends the user on.
 */
export async function GET(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.redirect(new URL("/login", request.url));
  const access = await checkAccess(session.user.id, { force: true });
  const target = access.granted ? "/dashboard" : `/no-access?reason=${access.reason}`;
  return NextResponse.redirect(new URL(target, request.url));
}
