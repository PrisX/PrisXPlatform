"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { CheckIcon } from "@/components/console/Icons";
import { errorMessage } from "@/components/console/types";
import { formatUsd } from "@/lib/pricing";
import styles from "./billing.module.css";

type RedeemBody = {
  ok: true;
  code: string;
  amount_cents: number;
  balance_cents: number;
};

/** Compact credit-code redemption bar on /billing. */
export function RedeemCodeBox() {
  const router = useRouter();
  const id = useId();
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ code: string; amountCents: number } | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clean = code.trim();
    if (!clean) {
      setError("Enter a code first.");
      return;
    }
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch("/api/console/credits/redeem", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: clean }),
      });
      const body = (await res.json().catch(() => null)) as unknown;
      if (!res.ok) {
        setError(errorMessage(body, "Couldn't redeem that code."));
        return;
      }
      const data = body as RedeemBody;
      setCode("");
      setSuccess({ code: data.code, amountCents: data.amount_cents });
      router.refresh();
    } catch {
      setError("Couldn't reach the platform. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="redeem" className={`${c.panel} ${styles.redeem}`} aria-labelledby={`${id}-title`}>
      <div className={styles.redeemCopy}>
        <h2 id={`${id}-title`} className={styles.redeemTitle}>
          Redeem a code.<span> Add extra beta credits.</span>
        </h2>
        <p className={`${c.small} ${c.muted}`}>
          Have a credit code from the PrisX team or a community event? Each account can redeem a given code once.
        </p>
      </div>
      <form className={styles.redeemForm} onSubmit={onSubmit} noValidate>
        <label htmlFor={id} className="visually-hidden">
          Credit code
        </label>
        <input
          id={id}
          className={`field ${styles.redeemInput}`}
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="CR-XXXX-XXXX"
          maxLength={40}
          autoComplete="off"
          spellCheck={false}
          disabled={submitting}
        />
        <button
          type="submit"
          className={`${ui.pill} ${ui.pillLight} ${c.btnLight} ${styles.redeemBtn}`}
          disabled={submitting || !code.trim()}
          aria-busy={submitting || undefined}
        >
          {submitting ? "Redeeming…" : "Redeem"}
        </button>
      </form>
      {error && (
        <p className={`${c.error} ${styles.redeemMsg}`} role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className={`${styles.redeemOk} ${styles.redeemMsg}`} role="status">
          <CheckIcon size={15} />
          <span>
            Redeemed <code className={c.mono}>{success.code}</code> —{" "}
            <strong className="num">+${formatUsd(success.amountCents)}</strong> credits added to your balance.
          </span>
        </p>
      )}
    </section>
  );
}
