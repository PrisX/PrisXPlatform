"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import ui from "@/app/ui.module.css";
import { cancelJobAction, type ActionResult } from "@/app/(admin)/admin/actions";
import c from "@/components/console/console.module.css";
import styles from "./admin.module.css";

/** Cancel a queued or running job as an admin, with a confirm step. It is refunded in full. */
export function CancelJob({ jobId, cost }: { jobId: string; cost: string }) {
  const [confirming, setConfirming] = useState(false);
  const [result, setResult] = useState<ActionResult>({ status: "idle" });
  const [pending, start] = useTransition();
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (confirming) confirmRef.current?.focus();
  }, [confirming]);

  return (
    <div className={styles.buttons}>
      {confirming ? (
        <div className={styles.confirm} role="group" aria-label="Confirm cancelling this job">
          <span>
            Cancel this job? The origin stops it and the owner gets <span className="num">${cost}</span> back.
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
                  setResult(await cancelJobAction(jobId));
                  setConfirming(false);
                })
              }
            >
              {pending ? "Cancelling…" : "Cancel job"}
            </button>
            <button
              type="button"
              className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
              onClick={() => setConfirming(false)}
              disabled={pending}
            >
              Keep running
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
          onClick={() => {
            setResult({ status: "idle" });
            setConfirming(true);
          }}
        >
          Cancel job…
        </button>
      )}
      {result.status === "error" && (
        <p className={c.error} role="alert">
          {result.message}
        </p>
      )}
      {result.status === "ok" && (
        <p className={styles.result} role="status">
          {result.message}
        </p>
      )}
    </div>
  );
}
