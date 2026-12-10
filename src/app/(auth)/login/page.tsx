import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getSession, isGoogleAuthConfigured } from "@/lib/auth";
import { AuthFrame } from "../AuthFrame";
import styles from "../auth.module.css";
import { LoginButtons } from "./LoginButtons";

export const metadata: Metadata = { title: "Sign in" };

/** Better Auth sends people back here with ?error=… when an OAuth round trip fails. */
function errorText(code: string | undefined): string | null {
  if (!code) return null;
  if (code === "access_denied") return "Sign-in was cancelled. You can try again whenever you like.";
  if (code === "account_not_linked") {
    return "An account with this email already exists under another sign-in method. Sign in with your original provider or check that your email is verified.";
  }
  return "Sign-in didn't finish. Try again, and if it keeps failing, let us know on the PrisX Discord server.";
}

const LOGIN_SPECS = [
  { label: "Models", value: "MPR 2.5 · 2.2 · 2.0" },
  { label: "Output", value: "simai · maidata.txt" },
  { label: "Access", value: "Discord or Invite" },
];

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  // Signed in already: go on to the console (which sends anyone the gate refuses to /no-access).
  // The check is best-effort, so this page still renders when the database is unreachable.
  await connection(); // request-time only, so the try/catch below never swallows a prerender bailout
  let signedIn = false;
  try {
    signedIn = Boolean(await getSession());
  } catch {
    signedIn = false;
  }
  if (signedIn) redirect("/dashboard");

  const { error } = await searchParams;
  const message = errorText(typeof error === "string" ? error : undefined);
  const googleEnabled = isGoogleAuthConfigured();

  return (
    <AuthFrame
      art={{ motif: "choreo", tone: "coral" }}
      plate={{ kicker: "PLATE · MPR 2.5", tag: "CHOREOBASE V2", specs: LOGIN_SPECS }}
    >
      <section className={styles.card} aria-labelledby="login-title">
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          Closed beta
        </div>

        <h1 className={styles.title} id="login-title">
          <span className="hl-lead">Turn any song into a playable chart.</span>
          <span className="hl-rest"> Sign in to the PrisX AI Platform.</span>
        </h1>

        {message && (
          <p className={styles.error} role="alert">
            {message}
          </p>
        )}

        <LoginButtons googleEnabled={googleEnabled} />

        <dl className={styles.accessGuide}>
          <div className={styles.guideRow}>
            <dt className={styles.guideKey}>Discord</dt>
            <dd>
              Automatic access for PrisX beta testers and partner community members. We never read messages or list
              other servers.
            </dd>
          </div>
          <div className={styles.guideRow}>
            <dt className={styles.guideKey}>Google</dt>
            <dd>
              Sign in with any Google account, then enter an invite code to unlock beta access. Accounts sharing a
              verified email link automatically.
            </dd>
          </div>
        </dl>

        <p className={styles.fine}>
          <strong>PrisX AI is a non-commercial research lab.</strong> Credits are a free closed-beta quota — they
          cannot be bought, and there is no payment method on the platform.
        </p>
      </section>
    </AuthFrame>
  );
}
