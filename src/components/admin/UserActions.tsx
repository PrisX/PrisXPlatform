"use client";

import { useActionState, useEffect, useId, useRef, useState, useTransition } from "react";
import ui from "@/app/ui.module.css";
import {
  adjustCreditsAction,
  recheckAccessAction,
  revokeKeysAction,
  suspendAction,
  unsuspendAction,
  type ActionResult,
} from "@/app/(admin)/admin/actions";
import c from "@/components/console/console.module.css";
import { RefreshIcon } from "@/components/console/Icons";
import { LocalTime } from "@/components/console/LocalTime";
import { MAX_ADJUST_CENTS, parseAdjustAmount } from "@/lib/admin-amount";
import { formatUsd } from "@/lib/pricing";
import styles from "./admin.module.css";

const IDLE: ActionResult = { status: "idle" };
const MAX_REASON = 300;

const usd = (cents: number) => `${cents < 0 ? "−" : ""}$${formatUsd(Math.abs(cents))}`;

/** The outcome of the last action in a group: a quiet status line, or an alert. */
function Outcome({ result }: { result: ActionResult }) {
  if (result.status === "idle") return null;
  if (result.status === "error") {
    return (
      <p className={c.error} role="alert">
        {result.message}
      </p>
    );
  }
  return (
    <p className={styles.result} role="status">
      {result.message}
    </p>
  );
}

/** Moves focus to the confirm step's first button when it opens. */
function useFocusOnOpen(open: boolean) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);
  return ref;
}

// ---------------------------------------------------------------- credits

function AdjustCredits({ userId, name, balanceCents }: { userId: string; name: string; balanceCents: number }) {
  const uid = useId();
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(async (previous: ActionResult, form: FormData) => {
    const result = await adjustCreditsAction(previous, form);
    setConfirming(false);
    if (result.status === "ok") {
      setAmount("");
      setReason("");
    }
    return result;
  }, IDLE);
  const confirmRef = useFocusOnOpen(confirming);

  const parsed = amount.trim() ? parseAdjustAmount(amount) : null;
  const cents = parsed?.ok ? parsed.cents : null;
  const after = cents === null ? null : balanceCents + cents;
  const belowZero = after !== null && after < 0;
  const ready = cents !== null && !belowZero && reason.trim().length > 0;
  const removing = cents !== null && cents < 0;

  return (
    <form action={formAction} className={styles.action} aria-labelledby={`${uid}-title`}>
      <input type="hidden" name="userId" value={userId} />
      <div className={styles.actionHead}>
        <h3 id={`${uid}-title`} className={styles.actionTitle}>
          Credits
        </h3>
        <span className={styles.actionMeta}>Up to {usd(MAX_ADJUST_CENTS)} either way</span>
      </div>
      <p className={`${styles.balance} num`} aria-label={`Balance ${usd(balanceCents)} credits`}>
        {usd(balanceCents)}
      </p>
      <div className={styles.formRow}>
        <label className={styles.label}>
          Amount ($)
          <input
            name="amount"
            className="field num"
            inputMode="decimal"
            placeholder="+5.00 or -2.50"
            autoComplete="off"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setConfirming(false);
            }}
            aria-describedby={`${uid}-preview`}
            aria-invalid={parsed !== null && (!parsed.ok || belowZero) ? true : undefined}
            disabled={pending}
            required
          />
        </label>
        <label className={styles.label}>
          Reason
          <input
            name="reason"
            className="field"
            placeholder="Shown in the ledger as “Admin: …”"
            autoComplete="off"
            maxLength={MAX_REASON}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            disabled={pending}
            required
          />
        </label>
      </div>
      <p id={`${uid}-preview`} className={styles.preview} data-invalid={parsed && (!parsed.ok || belowZero) ? "" : undefined} aria-live="polite">
        {parsed === null ? (
          "Enter a positive amount to add credits or a negative one to remove them."
        ) : !parsed.ok ? (
          parsed.message
        ) : belowZero ? (
          `That would leave ${usd(after!)}. The balance can't go below $0.00.`
        ) : (
          <>
            New balance <strong className="num">{usd(after!)}</strong>
            <span className="num">
              ({usd(balanceCents)} {cents! > 0 ? "+" : "−"} {usd(Math.abs(cents!))})
            </span>
          </>
        )}
      </p>

      {confirming && removing ? (
        <div className={styles.confirm} role="group" aria-label="Confirm removing credits">
          <span>
            Remove <strong className="num">{usd(Math.abs(cents!))}</strong> from {name}? Their balance becomes{" "}
            <strong className="num">{usd(after!)}</strong>.
          </span>
          <div className={styles.buttons}>
            <button
              ref={confirmRef}
              type="submit"
              className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
              disabled={pending}
              aria-busy={pending || undefined}
            >
              {pending ? "Removing…" : "Remove credits"}
            </button>
            <button
              type="button"
              className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
              onClick={() => setConfirming(false)}
              disabled={pending}
            >
              Keep
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.buttons}>
          <button
            type={removing ? "button" : "submit"}
            onClick={removing ? () => ready && setConfirming(true) : undefined}
            className={`${ui.pill} ${removing ? ui.pillDark : ui.pillLight} ${ui.pillSm} ${removing ? c.btnGhost : c.btnLight}`}
            disabled={!ready || pending}
            aria-busy={pending || undefined}
          >
            {pending
              ? "Saving…"
              : cents === null
                ? "Adjust credits"
                : removing
                  ? `Remove ${usd(Math.abs(cents))}…`
                  : `Add ${usd(cents)}`}
          </button>
        </div>
      )}
      <Outcome result={state} />
    </form>
  );
}

// ---------------------------------------------------------------- access

function Recheck({ userId, suspended }: { userId: string; suspended: boolean }) {
  const uid = useId();
  const [result, setResult] = useState<ActionResult>(IDLE);
  const [pending, start] = useTransition();
  return (
    <section className={styles.action} aria-labelledby={`${uid}-title`}>
      <div className={styles.actionHead}>
        <h3 id={`${uid}-title`} className={styles.actionTitle}>
          Discord access
        </h3>
      </div>
      <p className={`${c.small} ${c.muted}`}>
        {suspended
          ? "Suspended accounts aren't checked with Discord. Lift the suspension to check again."
          : "Asks Discord about the server and the beta role now, as at sign-in. A first grant gives the beta credits."}
      </p>
      <div className={styles.buttons}>
        <button
          type="button"
          className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
          disabled={pending || suspended}
          aria-busy={pending || undefined}
          onClick={() => start(async () => setResult(await recheckAccessAction(userId)))}
        >
          <RefreshIcon size={14} />
          {pending ? "Checking…" : "Re-check now"}
        </button>
      </div>
      <Outcome result={result} />
    </section>
  );
}

// ---------------------------------------------------------------- suspension

function Suspension({
  userId,
  name,
  suspended,
  isSelf,
}: {
  userId: string;
  name: string;
  suspended: { at: string; reason: string | null } | null;
  isSelf: boolean;
}) {
  const uid = useId();
  const [reason, setReason] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(async (previous: ActionResult, form: FormData) => {
    const result = await (suspended ? unsuspendAction : suspendAction)(previous, form);
    setConfirming(false);
    if (result.status === "ok") setReason("");
    return result;
  }, IDLE);
  const confirmRef = useFocusOnOpen(confirming);
  const ready = reason.trim().length > 0;

  return (
    <form action={formAction} className={styles.action} aria-labelledby={`${uid}-title`}>
      <input type="hidden" name="userId" value={userId} />
      <div className={styles.actionHead}>
        <h3 id={`${uid}-title`} className={styles.actionTitle}>
          {suspended ? "Suspended" : "Suspend"}
        </h3>
        {suspended && (
          <span className={styles.actionMeta}>
            Since <LocalTime iso={suspended.at} />
          </span>
        )}
      </div>
      <p className={`${c.small} ${c.muted}`}>
        {suspended
          ? `Reason: ${suspended.reason ?? "none given"}. Lifting it lets the Discord check decide again.`
          : isSelf
            ? "You can't suspend your own account."
            : "Refuses every console and API request from their next one on. Sessions, keys, charts and credits are kept."}
      </p>
      {!isSelf || suspended ? (
        <>
          <label className={styles.label}>
            Reason
            <input
              name="reason"
              className="field"
              placeholder={suspended ? "Why it's lifted" : "Why, for the activity log (not shown to them)"}
              autoComplete="off"
              maxLength={MAX_REASON}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              disabled={pending}
              required
            />
          </label>
          {confirming && !suspended ? (
            <div className={styles.confirm} role="group" aria-label={`Confirm suspending ${name}`}>
              <span>Suspend {name}? They&apos;ll see a &ldquo;suspended&rdquo; page and the API will refuse their keys.</span>
              <div className={styles.buttons}>
                <button
                  ref={confirmRef}
                  type="submit"
                  className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
                  disabled={pending}
                  aria-busy={pending || undefined}
                >
                  {pending ? "Suspending…" : "Suspend account"}
                </button>
                <button
                  type="button"
                  className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                  onClick={() => setConfirming(false)}
                  disabled={pending}
                >
                  Keep access
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.buttons}>
              {suspended ? (
                <button
                  type="submit"
                  className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
                  disabled={!ready || pending}
                  aria-busy={pending || undefined}
                >
                  {pending ? "Lifting…" : "Lift suspension"}
                </button>
              ) : (
                <button
                  type="button"
                  className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                  disabled={!ready || pending}
                  onClick={() => setConfirming(true)}
                >
                  Suspend…
                </button>
              )}
            </div>
          )}
        </>
      ) : null}
      <Outcome result={state} />
    </form>
  );
}

// ---------------------------------------------------------------- keys

function RevokeKeys({ userId, name, activeKeys }: { userId: string; name: string; activeKeys: number }) {
  const uid = useId();
  const [confirming, setConfirming] = useState(false);
  const [result, setResult] = useState<ActionResult>(IDLE);
  const [pending, start] = useTransition();
  const confirmRef = useFocusOnOpen(confirming);
  const keys = `${activeKeys} active ${activeKeys === 1 ? "key" : "keys"}`;

  return (
    <section className={styles.action} aria-labelledby={`${uid}-title`}>
      <div className={styles.actionHead}>
        <h3 id={`${uid}-title`} className={styles.actionTitle}>
          API keys
        </h3>
        <span className={`${styles.actionMeta} num`}>{keys}</span>
      </div>
      {confirming ? (
        <div className={styles.confirm} role="group" aria-label={`Confirm revoking ${name}'s keys`}>
          <span>
            Revoke all {keys} of {name}? Apps using them stop working at once. This can&apos;t be undone; they can create
            new keys.
          </span>
          <div className={styles.buttons}>
            <button
              ref={confirmRef}
              type="button"
              className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
              disabled={pending}
              aria-busy={pending || undefined}
              onClick={() =>
                start(async () => {
                  setResult(await revokeKeysAction(userId));
                  setConfirming(false);
                })
              }
            >
              {pending ? "Revoking…" : "Revoke all keys"}
            </button>
            <button
              type="button"
              className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
              onClick={() => setConfirming(false)}
              disabled={pending}
            >
              Keep
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.buttons}>
          <button
            type="button"
            className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
            disabled={activeKeys === 0}
            onClick={() => {
              setResult(IDLE);
              setConfirming(true);
            }}
          >
            Revoke all…
          </button>
        </div>
      )}
      <Outcome result={result} />
    </section>
  );
}

/** The action panel on an admin user profile. Every action asks the server, which re-checks the admin. */
export function UserActions(props: {
  userId: string;
  name: string;
  balanceCents: number;
  suspended: { at: string; reason: string | null } | null;
  activeKeys: number;
  isSelf: boolean;
}) {
  return (
    <aside className={styles.actions} aria-label="Admin actions">
      <AdjustCredits userId={props.userId} name={props.name} balanceCents={props.balanceCents} />
      <Recheck userId={props.userId} suspended={!!props.suspended} />
      <Suspension userId={props.userId} name={props.name} suspended={props.suspended} isSelf={props.isSelf} />
      <RevokeKeys userId={props.userId} name={props.name} activeKeys={props.activeKeys} />
    </aside>
  );
}
