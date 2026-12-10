import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { db, schema } from "@/db";

/** Whether Google OAuth credentials are configured in this runtime environment. */
export function isGoogleAuthConfigured(): boolean {
  return Boolean(process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim());
}

function create() {
  const baseURL = process.env.PLATFORM_URL ?? "http://localhost:3000";
  const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim() ?? "";
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim() ?? "";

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
      ...(googleClientId && googleClientSecret
        ? {
            google: {
              clientId: googleClientId,
              clientSecret: googleClientSecret,
            },
          }
        : {}),
    },
    account: {
      // Link Discord and Google accounts that share the same verified email into one platform user,
      // keeping charts, credits, API keys, and beta access unified across both sign-in methods.
      accountLinking: {
        enabled: true,
        trustedProviders: ["google", "discord"],
      },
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
