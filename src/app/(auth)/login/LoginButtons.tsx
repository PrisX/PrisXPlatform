"use client";

import { useState } from "react";
import { DiscordMark, GoogleMark } from "@/components/console/Icons";
import { signIn } from "@/lib/auth-client";
import styles from "../auth.module.css";

type Provider = "discord" | "google";

/**
 * Discord and Google social sign-in buttons. Discord checks server membership automatically;
 * Google signs into the same email-linked account system and prompts for an invite code when
 * the user doesn't yet have beta access.
 */
export function LoginButtons({ googleEnabled }: { googleEnabled: boolean }) {
  const [busy, setBusy] = useState<Provider | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startOAuth(provider: Provider) {
    if (provider === "google" && !googleEnabled) {
      setError("Google sign-in isn't enabled on this deployment yet. Please sign in with Discord or try again soon.");
      return;
    }
    setBusy(provider);
    setError(null);
    const label = provider === "discord" ? "Discord" : "Google";
    try {
      const result = await signIn.social({
        provider,
        callbackURL: "/auth/continue",
        errorCallbackURL: "/login",
      });
      // On success the browser is already navigating to the OAuth provider.
      if (result?.error) {
        setError(result.error.message || `Could not start ${label} sign-in. Try again.`);
        setBusy(null);
      }
    } catch {
      setError(`Could not start ${label} sign-in. Check your connection and try again.`);
      setBusy(null);
    }
  }

  return (
    <div className={styles.actions}>
      <button
        type="button"
        className={`${styles.provider} ${styles.providerPrimary}`}
        onClick={() => startOAuth("discord")}
        disabled={busy !== null}
        aria-busy={busy === "discord" || undefined}
      >
        <span className={styles.providerMain}>
          <DiscordMark />
          <span>{busy === "discord" ? "Opening Discord…" : "Continue with Discord"}</span>
        </span>
        <span className={styles.providerHint}>Auto beta check</span>
      </button>

      <button
        type="button"
        className={`${styles.provider} ${styles.providerSecondary}`}
        onClick={() => startOAuth("google")}
        disabled={busy !== null}
        aria-busy={busy === "google" || undefined}
      >
        <span className={styles.providerMain}>
          <GoogleMark size={17} />
          <span>{busy === "google" ? "Opening Google…" : "Continue with Google"}</span>
        </span>
        <span className={styles.providerHint}>Invite code</span>
      </button>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
