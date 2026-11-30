import { NextResponse, type NextRequest } from "next/server";

/**
 * One Worker, two hosts:
 *  - api.prisx.tech serves only /v1/* (route handlers under src/app/v1). Anything else there gets
 *    a JSON 404, and the bare host sends people to the docs.
 *  - platform.prisx.tech serves the console. /v1 also answers there, which keeps local dev on one
 *    origin (http://localhost:3000/v1/...).
 *
 * /v1 and /api/console are excluded from the matcher on purpose: Proxy buffers request bodies
 * (10 MB by default), and audio uploads must reach the route handlers whole.
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  if (!host.startsWith("api.")) return NextResponse.next();

  const platform = process.env.PLATFORM_URL ?? "https://platform.prisx.tech";
  if (request.nextUrl.pathname === "/") return NextResponse.redirect(`${platform}/docs`, 302);
  return NextResponse.json(
    { type: "error", error: { type: "not_found_error", message: "Not found. The API lives under /v1." } },
    { status: 404 },
  );
}

export const config = {
  matcher: ["/((?!v1(?:/|$)|api/console(?:/|$)|_next/static|_next/image|icon.svg|og.png|favicon.ico).*)"],
};
