import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Wordmark } from "@/components/Wordmark";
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
      stamp={{
        topLeft: "PLATE · 04",
        topRight: "MPR 2.5",
        bottomLeft: "CHOREOBASE V2",
        bottomRight: "SIMAI",
      }}
    >
      <section className={styles.card} aria-labelledby="login-title">
        <div className={styles.cardHeader}>
          <p className={styles.brand}>
            <Wordmark />
            <span>Platform</span>
          </p>
          <span className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            Closed beta
          </span>
        </div>

        <h1 className={styles.title} id="login-title">
          <span className="hl-lead">Sign in to chart a song.</span>
          <span className="hl-rest"> MPR 2.5 turns audio into a maimai DX chart.</span>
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
              Automatic access for PrisX beta testers and partner server members. We never read messages or list other
              servers.
            </dd>
          </div>
          <div className={styles.guideRow}>
            <dt className={styles.guideKey}>Google</dt>
            <dd>
              Sign in with Google, then unlock access with an invite code. Accounts sharing a verified email link
              automatically.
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
