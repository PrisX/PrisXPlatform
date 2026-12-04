"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import ui from "@/app/ui.module.css";
import { ArrowRight } from "@/components/console/Icons";
import { errorMessage } from "@/components/console/types";
import styles from "../auth.module.css";

/**
 * Compact invite / referral code redemption form shown on /no-access for non-suspended users.
 * On success, unlocks closed-beta access and navigates directly to /dashboard.
 */
export function ReferralForm() {
  const router = useRouter();
  const id = useId();
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clean = code.trim();
    if (!clean) {
      setError("Enter an invite code first.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/console/referral/redeem", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: clean }),
      });
      const body = (await res.json().catch(() => null)) as unknown;
      if (!res.ok) {
        setError(errorMessage(body, "Couldn't redeem that invite code."));
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Couldn't reach the platform. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.referral} onSubmit={onSubmit} noValidate>
      <label htmlFor={id} className={styles.referralLabel}>
        <strong>Have an invite code?</strong>
        <span>Enter a referral code from the PrisX team to unlock closed-beta access right away.</span>
      </label>
      <div className={styles.referralRow}>
        <input
          id={id}
          className={`field ${styles.referralInput}`}
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="INV-XXXX-XXXX"
          maxLength={40}
          autoComplete="off"
          spellCheck={false}
          disabled={submitting}
        />
        <button
          type="submit"
          className={`${ui.pill} ${ui.pillLight} ${styles.referralBtn}`}
          disabled={submitting || !code.trim()}
          aria-busy={submitting || undefined}
        >
          {submitting ? "Checking…" : "Unlock"}
          {!submitting && <ArrowRight size={14} />}
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
