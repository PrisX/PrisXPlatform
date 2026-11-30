"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { jobLogAction } from "@/app/(admin)/admin/actions";
import c from "@/components/console/console.module.css";
import { RefreshIcon } from "@/components/console/Icons";
import { LocalTime } from "@/components/console/LocalTime";
import styles from "./admin.module.css";

/**
 * The origin's generation log for a job (the tail, up to ~20 KB), in mono, scrolled to the end.
 * Refresh asks the origin again. Null means the origin couldn't give one.
 */
export function JobLog({
  jobId,
  initial,
  fetchedAt,
  reachedOrigin,
}: {
  jobId: string;
  initial: string | null;
  fetchedAt: string;
  reachedOrigin: boolean;
}) {
  const [log, setLog] = useState(initial);
  const [at, setAt] = useState(fetchedAt);
  const [pending, start] = useTransition();
  const pre = useRef<HTMLPreElement>(null);

  // The newest lines are the ones that matter: keep the view at the bottom after each fetch.
  useEffect(() => {
    if (pre.current) pre.current.scrollTop = pre.current.scrollHeight;
  }, [log, at]);

  return (
    <div className={styles.log}>
      <div className={styles.logBar}>
        <span>
          {reachedOrigin ? (
            <>
              Fetched <LocalTime iso={at} />
            </>
          ) : (
            "Never reached the origin"
          )}
        </span>
        {reachedOrigin && (
          <button
            type="button"
            className={c.copy}
            disabled={pending}
            aria-busy={pending || undefined}
            onClick={() =>
              start(async () => {
                const next = await jobLogAction(jobId);
                setLog(next.log);
                setAt(new Date(next.at).toISOString());
              })
            }
          >
            <RefreshIcon size={13} />
            {pending ? "Refreshing…" : "Refresh"}
          </button>
        )}
      </div>
      {log ? (
        <pre ref={pre} tabIndex={0} aria-label="Generation log">
          {log}
        </pre>
      ) : (
        <div className={styles.logEmpty} role="status">
          <strong>{log === "" ? "The log is empty." : "Log not available."}</strong>
          <span>
            {!reachedOrigin
              ? "This job was never handed to the origin, so there is no generation log."
              : log === ""
                ? "The origin has this job but hasn't written anything for it yet."
                : "The origin is offline, no longer has this job, or doesn't serve logs yet. Try Refresh in a moment."}
          </span>
        </div>
      )}
    </div>
  );
}
