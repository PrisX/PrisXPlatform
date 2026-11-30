import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Wordmark } from "@/components/Wordmark";
import { getSession } from "@/lib/auth";
import { AuthFrame } from "../AuthFrame";
import styles from "../auth.module.css";
import { LoginButtons } from "./LoginButtons";

export const metadata: Metadata = { title: "Sign in" };

/** Better Auth sends people back here with ?error=… when the Discord round trip fails. */
function errorText(code: string | undefined): string | null {
  if (!code) return null;
  if (code === "access_denied") return "Discord sign-in was cancelled. You can try again whenever you like.";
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

  return (
    <AuthFrame art={{ motif: "ring", tone: "coral" }}>
      <section className={styles.card} aria-labelledby="login-title">
        <p className={styles.brand}>
          <Wordmark />
          <span>Platform</span>
        </p>

        <h1 className={styles.title} id="login-title">
          <span className="hl-lead">Sign in to chart a song.</span>
          <span className="hl-rest"> MPR 2.0 turns audio into a maimai DX chart.</span>
        </h1>

        <div className={styles.notice}>
          <strong>Closed beta</strong>
          <span>
            Only members of the PrisX Discord server who hold the beta-tester role, and members of our partner
            community server, can sign in. We check membership and role with Discord; we don&apos;t read your
            messages or list your other servers.
          </span>
        </div>

        {message && (
          <p className={styles.error} role="alert">
            {message}
          </p>
        )}

        <LoginButtons />

        <p className={styles.fine}>
          <strong>PrisX AI is a non-commercial research lab.</strong> Credits are a free closed-beta quota. They
          cannot be bought, and there is no payment method on the platform.
        </p>
      </section>
    </AuthFrame>
  );
}
