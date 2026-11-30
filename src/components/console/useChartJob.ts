"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { errorMessage, type ChartObject } from "./types";

export const POLL_MS = 4000;

export const isTerminalStatus = (status: string) =>
  status === "succeeded" || status === "failed" || status === "cancelled";

/**
 * Keeps a chart job fresh while it is queued or running: polls /api/console/charts/{id} every
 * 4 seconds and stops once it settles. When it settles the router refreshes, so the balance in the
 * sidebar picks up a refund. Network errors and 5xx keep polling; other 4xx stop it.
 */
export function useChartJob(initial: ChartObject | null) {
  const router = useRouter();
  const [job, setJob] = useState<ChartObject | null>(initial);
  const [pollError, setPollError] = useState<string | null>(null);
  const [halted, setHalted] = useState(false);
  const [retry, setRetry] = useState(0);
  const [cancelling, setCancelling] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (!job || halted || isTerminalStatus(job.status)) return;
    let live = true;
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/console/charts/${encodeURIComponent(job.id)}`, { cache: "no-store" });
        const body: unknown = await response.json().catch(() => null);
        if (!live) return;
        if (!response.ok) {
          setPollError(errorMessage(body, "Couldn't refresh the job status."));
          if (response.status >= 400 && response.status < 500 && response.status !== 429) setHalted(true);
          else setRetry((n) => n + 1);
          return;
        }
        const next = body as ChartObject;
        setPollError(null);
        setJob(next);
        if (isTerminalStatus(next.status)) router.refresh();
      } catch {
        if (!live) return;
        setPollError("Lost the connection. Still trying…");
        setRetry((n) => n + 1);
      }
    }, POLL_MS);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [job, halted, retry, router]);

  const cancel = useCallback(async () => {
    if (!job) return;
    setCancelling(true);
    setActionError(null);
    try {
      const response = await fetch(`/api/console/charts/${encodeURIComponent(job.id)}/cancel`, { method: "POST" });
      const body: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        setActionError(errorMessage(body, "Couldn't cancel the job."));
      } else {
        setJob(body as ChartObject);
        router.refresh();
      }
    } catch {
      setActionError("Couldn't reach the platform to cancel. Try again.");
    } finally {
      setCancelling(false);
    }
  }, [job, router]);

  return { job, setJob, pollError, cancel, cancelling, actionError };
}
