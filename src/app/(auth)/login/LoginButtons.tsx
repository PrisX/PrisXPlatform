"use client";

import { useState } from "react";
import ui from "@/app/ui.module.css";
import { DiscordMark, GoogleMark } from "@/components/console/Icons";
import { signIn } from "@/lib/auth-client";
import styles from "../auth.module.css";

/** Discord sign-in (the only provider during the closed beta) and a disabled Google button. */
export function LoginButtons() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function discord() {
    setBusy(true);
    setError(null);
    try {
      const result = await signIn.social({
        provider: "discord",
        callbackURL: "/auth/continue",
        errorCallbackURL: "/login",
      });
      // On success the browser is already on its way to Discord.
      if (result?.error) {
        setError(result.error.message || "Could not start Discord sign-in. Try again.");
        setBusy(false);
      }
    } catch {
      setError("Could not start Discord sign-in. Check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <div className={styles.actions}>
      <button
        type="button"
        className={`${ui.pill} ${ui.pillLight} ${ui.pillLg} ${styles.provider}`}
        onClick={discord}
        disabled={busy}
        aria-busy={busy || undefined}
      >
        <DiscordMark />
        {busy ? "Opening Discord…" : "Continue with Discord"}
      </button>
      <button
        type="button"
        className={`${ui.pill} ${ui.pillLg} ${styles.provider} ${styles.ghostDisabled}`}
        disabled
        aria-describedby="google-soon"
      >
        <GoogleMark />
        Continue with Google
        <span id="google-soon" className={styles.soon}>
          Coming soon
        </span>
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
