"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ui from "@/app/ui.module.css";
import { extractChartZip, type ExtractedChartZip } from "@/lib/zip-read";
import styles from "./ChartPlayerDialog.module.css";
import consoleStyles from "./console.module.css";
import { CloseIcon, PlayIcon } from "./Icons";
import { errorMessage } from "./types";

const DIFFICULTY_TO_SLOT: Record<string, number> = {
  BASIC: 2,
  ADVANCED: 3,
  EXPERT: 4,
  MASTER: 5,
  "Re:MASTER": 6,
};

function preferredSlotFor(difficulties?: string[]): number {
  if (!difficulties?.length) return 5;
  const slots = difficulties
    .map((d) => DIFFICULTY_TO_SLOT[d])
    .filter((n): n is number => typeof n === "number");
  if (!slots.length) return 5;
  // Prefer MASTER (5) when present, otherwise highest generated difficulty.
  return slots.includes(5) ? 5 : Math.max(...slots);
}

type PlayerDialogProps = {
  jobId: string;
  title: string;
  artist?: string | null;
  difficulties?: string[];
  src?: string;
  onClose: () => void;
};

/**
 * Isolated modal dialog hosting our own KuruMai player (GPL-3.0) inside an iframe.
 * Fetches the chart zip from the authenticated console route, unpacks `maidata.txt` + audio
 * + optional cover art & PV video client-side, and passes them across the same-origin `postMessage` bridge.
 */
export function ChartPlayerDialog({ jobId, title, artist, difficulties, src, onClose }: PlayerDialogProps) {
  const titleId = useId();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [playerReady, setPlayerReady] = useState(false);
  const [chartLoaded, setChartLoaded] = useState(false);
  const [zipData, setZipData] = useState<ExtractedChartZip | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sentRef = useRef(false);

  const preferredSlot = preferredSlotFor(difficulties);
  const contentUrl = src ?? `/api/console/charts/${encodeURIComponent(jobId)}/content`;

  // Lock page scroll & handle Escape while modal is open.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const frame = iframeRef.current;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      try {
        frame?.contentWindow?.postMessage({ type: "mpr-pause" }, window.location.origin);
      } catch {
        // ignore cross-frame teardown errors
      }
    };
  }, [onClose]);

  // Listen for iframe lifecycle events.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      const msg = event.data;
      if (!msg || typeof msg !== "object") return;
      if (msg.type === "mpr-player-ready") {
        setPlayerReady(true);
      } else if (msg.type === "mpr-chart-loaded") {
        setChartLoaded(true);
      } else if (msg.type === "mpr-chart-error") {
        setError(typeof msg.message === "string" ? msg.message : "Could not load the chart preview.");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Fetch and unpack the chart zip once.
  useEffect(() => {
    const controller = new AbortController();
    sentRef.current = false;

    (async () => {
      try {
        const response = await fetch(contentUrl, { signal: controller.signal });
        if (!response.ok) {
          const body = await response.json().catch(() => null);
          setError(errorMessage(body, "Could not fetch the chart zip. It may have expired."));
          return;
        }
        const buf = await response.arrayBuffer();
        if (controller.signal.aborted) return;
        const extracted = await extractChartZip(buf);
        if (controller.signal.aborted) return;
        setZipData(extracted);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Could not load the chart preview.");
      }
    })();

    return () => controller.abort();
  }, [contentUrl]);

  // Hand off maidata + audio buffer once both the zip and iframe player are ready.
  useEffect(() => {
    if (!playerReady || !zipData || sentRef.current) return;
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    sentRef.current = true;
    const audioCopy = zipData.audioBuffer.slice(0);
    const transfers: Transferable[] = [audioCopy];
    const bgCopy = zipData.bgBuffer ? zipData.bgBuffer.slice(0) : null;
    if (bgCopy) transfers.push(bgCopy);
    const videoCopy = zipData.videoBuffer ? zipData.videoBuffer.slice(0) : null;
    if (videoCopy) transfers.push(videoCopy);
    win.postMessage(
      {
        type: "mpr-load-chart",
        maidata: zipData.maidata,
        audioBuffer: audioCopy,
        audioMime: zipData.audioMime,
        ...(bgCopy ? { bgBuffer: bgCopy, bgMime: zipData.bgMime } : {}),
        ...(videoCopy ? { videoBuffer: videoCopy, videoMime: zipData.videoMime } : {}),
        preferredDifficulty: preferredSlot,
      },
      window.location.origin,
      transfers,
    );
  }, [playerReady, zipData, preferredSlot]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className={styles.backdrop}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className={styles.head}>
          <div className={styles.titleWrap}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            {artist && <span className={styles.artist}>{artist}</span>}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close chart player"
          >
            <CloseIcon size={16} />
          </button>
        </header>

        <div className={styles.stage}>
          <iframe
            ref={iframeRef}
            src="/kurumai/embed.html?mode=player&lang=en&playable=on&controlsStyle=docked&controlsLayout=center"
            title={`KuruMai chart preview: ${title}`}
            className={styles.frame}
            allow="autoplay; fullscreen"
          />
          {(error || !chartLoaded) && (
            <div className={styles.overlay} role={error ? "alert" : "status"}>
              <div className={styles.overlayBox}>
                {error ? (
                  <>
                    <p className={styles.errorText}>{error}</p>
                    <div>
                      <button
                        type="button"
                        className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${consoleStyles.btnGhost}`}
                        onClick={onClose}
                      >
                        Close
                      </button>
                    </div>
                  </>
                ) : (
                  <p className={styles.statusText}>
                    {zipData ? "Starting chart player…" : "Loading chart and audio…"}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <footer className={styles.foot}>
          <div className={styles.hints}>
            <span>
              <kbd>Space</kbd> Play / Pause
            </span>
            <span>
              <kbd>←</kbd> <kbd>→</kbd> ±5s
            </span>
            <span>
              <kbd>F</kbd> Fullscreen
            </span>
          </div>
          <div className={styles.credit}>
            Player by{" "}
            <a href="https://github.com/owenliu0924/KuruMai" target="_blank" rel="noreferrer">
              KuruMai
            </a>{" "}
            ·{" "}
            <a href="/kurumai/LICENSE" target="_blank" rel="noreferrer">
              GPL-3.0
            </a>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  );
}

/** Button that opens the embedded KuruMai preview dialog for a finished chart job. */
export function ChartPlayerButton({
  jobId,
  title,
  artist,
  difficulties,
  src,
  large = false,
}: {
  jobId: string;
  title: string;
  artist?: string | null;
  difficulties?: string[];
  src?: string;
  large?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`${ui.pill} ${ui.pillDark} ${consoleStyles.btnGhost} ${large ? ui.pillLg : ""}`}
        onClick={() => setOpen(true)}
      >
        <PlayIcon size={14} />
        Preview chart
      </button>
      {open && (
        <ChartPlayerDialog
          jobId={jobId}
          title={title}
          artist={artist}
          difficulties={difficulties}
          src={src}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
