"use client";

import { useActionState, useEffect, useId, useRef, useState, useTransition } from "react";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { CopyButton } from "@/components/console/CopyButton";
import { createKeyAction, revokeKeyAction, type CreateKeyState } from "./actions";
import styles from "./keys.module.css";

const IDLE: CreateKeyState = { status: "idle" };
const OPEN_EVENT = "prisx:create-key";

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

/**
 * The "Create key" button and its dialog. Mounted once, in the page header, so the dialog (and a
 * freshly created key on screen) survives the page re-rendering around it. Other buttons open it
 * with <OpenCreateKey />. The dialog names the key, then shows the full key once.
 */
export function CreateKey({ activeCount, max }: { activeCount: number; max: number }) {
  const uid = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const reveal = useRef<HTMLHeadingElement>(null);
  const [state, formAction, pending] = useActionState(createKeyAction, IDLE);
  const [dismissed, setDismissed] = useState<string | null>(null);
  const full = activeCount >= max;
  const created = state.status === "created" && state.id !== dismissed ? state : null;

  useEffect(() => {
    const open = () => {
      if (!dialog.current || dialog.current.open) return;
      dialog.current.showModal();
      nameInput.current?.focus();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  // A new key: move focus to the warning so screen readers hear it first.
  useEffect(() => {
    if (state.status === "created") reveal.current?.focus();
  }, [state]);

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className={`${ui.pill} ${ui.pillLight} ${c.btnLight}`}
        onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
        disabled={full}
        aria-describedby={full ? `${uid}-full` : undefined}
        aria-haspopup="dialog"
      >
        <PlusIcon />
        Create key
      </button>
      {full && (
        <p id={`${uid}-full`} className={`${c.small} ${c.faint} ${styles.fullNote}`}>
          {max} of {max} keys active. Revoke one to create another.
        </p>
      )}

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={`${uid}-title`}
        onClose={() => {
          // Once the dialog closes, a shown key is gone for good; the next open starts a new form.
          if (state.status === "created") setDismissed(state.id);
        }}
        onClick={(e) => {
          // A click on the backdrop closes the form, but never a shown key: that needs "I've saved it".
          if (e.target === e.currentTarget && !created) close();
        }}
      >
        {created ? (
          <div className={styles.dialogBody}>
            <h2 id={`${uid}-title`} ref={reveal} tabIndex={-1} className={styles.dialogTitle}>
              Copy your new key now.
              <span> It won&apos;t be shown again.</span>
            </h2>
            <p className={`${c.small} ${c.muted}`}>
              We only keep a fingerprint of <strong className={styles.strong}>{created.name}</strong>, so we can&apos;t show
              it to you later. Store it somewhere safe, like a password manager or your app&apos;s secret settings.
            </p>
            <div className={styles.keyBox}>
              <code className={styles.key}>{created.key}</code>
              <CopyButton text={created.key} label="Copy key" />
            </div>
            <div className={styles.dialogActions}>
              <button type="button" className={`${ui.pill} ${ui.pillLight} ${c.btnLight}`} onClick={close}>
                I&apos;ve saved it
              </button>
            </div>
          </div>
        ) : (
          <form action={formAction} className={styles.dialogBody}>
            <h2 id={`${uid}-title`} className={styles.dialogTitle}>
              Create a key.
              <span> Name it after the app that will use it.</span>
            </h2>
            <label className={styles.nameLabel}>
              Name
              <input
                ref={nameInput}
                name="name"
                className="field"
                placeholder="e.g. My chart bot"
                maxLength={64}
                autoComplete="off"
                disabled={pending}
              />
            </label>
            <p className={`${c.small} ${c.faint}`}>
              {activeCount} of {max} active. A key acts as you, and jobs made with it use your credits.
            </p>
            {state.status === "error" && (
              <p className={c.error} role="alert">
                {state.message}
              </p>
            )}
            <div className={styles.dialogActions}>
              <button
                type="button"
                className={`${ui.pill} ${ui.pillDark} ${c.btnGhost}`}
                onClick={close}
                disabled={pending}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`${ui.pill} ${ui.pillLight} ${c.btnLight}`}
                disabled={pending || full}
                aria-busy={pending || undefined}
              >
                {pending ? "Creating…" : "Create key"}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}

/** A second "Create key" button (e.g. in the empty state) that opens the header's dialog. */
export function OpenCreateKey({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight} ${className ?? ""}`}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      aria-haspopup="dialog"
    >
      <PlusIcon />
      Create key
    </button>
  );
}

/** Revoke with a confirm step: the first click asks, the second revokes. */
export function RevokeButton({ keyId, name }: { keyId: string; name: string }) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const confirmButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (confirming) confirmButton.current?.focus();
  }, [confirming]);

  if (!confirming) {
    return (
      <div className={styles.confirm}>
        <button
          type="button"
          className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
          onClick={() => {
            setError(null);
            setConfirming(true);
          }}
          aria-label={`Revoke ${name}`}
        >
          Revoke
        </button>
        {error && (
          <p className={c.error} role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={styles.confirm} role="group" aria-label={`Revoke ${name}?`}>
      <span className={`${c.small} ${c.muted}`}>Apps using it will stop working.</span>
      <button
        ref={confirmButton}
        type="button"
        className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
        disabled={pending}
        aria-busy={pending || undefined}
        onClick={() =>
          start(async () => {
            const result = await revokeKeyAction(keyId);
            if (!result.ok) setError(result.message ?? "Couldn't revoke the key.");
            setConfirming(false);
          })
        }
      >
        {pending ? "Revoking…" : "Revoke key"}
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
  );
}
