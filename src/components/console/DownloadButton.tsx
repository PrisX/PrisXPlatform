"use client";

import { useState } from "react";
import ui from "@/app/ui.module.css";
import styles from "./console.module.css";
import { DownloadIcon } from "./Icons";
import { errorMessage } from "./types";

function filenameFrom(disposition: string | null, fallback: string): string {
  const match = disposition?.match(/filename="?([^";]+)"?/i);
  return match?.[1] ?? fallback;
}

/**
 * Downloads a finished chart zip through the session-authenticated console route (or `src`, e.g.
 * the admin download route). Fetching first (instead of a plain link) lets an expired or
 * unavailable result show its message here.
 */
export function DownloadButton({ jobId, large = false, src }: { jobId: string; large?: boolean; src?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function download() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(src ?? `/api/console/charts/${encodeURIComponent(jobId)}/content`);
      if (!response.ok) {
        setError(errorMessage(await response.json().catch(() => null), "The download failed. Try again."));
        return;
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filenameFrom(response.headers.get("content-disposition"), `${jobId}.zip`);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setError("Couldn't reach the platform. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className={`${ui.pill} ${ui.pillLight} ${styles.btnLight} ${large ? ui.pillLg : ""}`}
        onClick={download}
        disabled={busy}
        aria-busy={busy || undefined}
      >
        <DownloadIcon size={15} />
        {busy ? "Downloading…" : "Download zip"}
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </>
  );
}
