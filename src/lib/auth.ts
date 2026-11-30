import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { db, schema } from "@/db";

function create() {
  const baseURL = process.env.PLATFORM_URL ?? "http://localhost:3000";
  return betterAuth({
    baseURL,
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: [baseURL],
    database: drizzleAdapter(db(), {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    socialProviders: {
      discord: {
        clientId: process.env.DISCORD_CLIENT_ID ?? "",
        clientSecret: process.env.DISCORD_CLIENT_SECRET ?? "",
        // identify + email are the provider defaults; this adds reading our own server membership
        // (roles) without joining or listing any other server.
        scope: ["guilds.members.read"],
      },
      // Google is planned but not open during the closed beta.
    },
    account: {
      accountLinking: { enabled: false },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    advanced: {
      // platform.prisx.tech only; the API host never uses cookies.
      useSecureCookies: baseURL.startsWith("https://"),
    },
    plugins: [nextCookies()],
  });
}

let cached: ReturnType<typeof create> | undefined;

/** Built on first use, so Worker env vars are in place before Better Auth reads them. */
export function auth() {
  cached ??= create();
  return cached;
}

/** The signed-in user's session in a server component, action or route, or null. */
export async function getSession() {
  return auth().api.getSession({ headers: await headers() });
}
