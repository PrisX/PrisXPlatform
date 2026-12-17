"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { DownloadButton } from "@/components/console/DownloadButton";
import { ArrowLeft, CheckIcon, PlayIcon, UploadIcon } from "@/components/console/Icons";
import { type ChartObject, errorMessage } from "@/components/console/types";
import {
  COVER_EXTENSIONS,
  MAX_COVER_BYTES,
  MAX_VIDEO_BYTES,
  VIDEO_EXTENSIONS,
  modelDisplayName,
} from "@/lib/config";
import type {
  OriginChartTimeline,
  OriginRewriteProposal,
  OriginRewriteRegionResult,
} from "@/lib/origin";
import { extractChartZip, type ExtractedChartZip } from "@/lib/zip-read";
import styles from "./studio.module.css";

const DIFF_TO_SLOT: Record<string, number> = {
  BASIC: 2,
  ADVANCED: 3,
  EXPERT: 4,
  MASTER: 5,
  "Re:MASTER": 6,
};

function initialSlotFor(chart: ChartObject): number {
  const slots = chart.charts
    .map((x) => DIFF_TO_SLOT[x.difficulty])
    .filter((n): n is number => typeof n === "number");
  if (!slots.length) return 5;
  return slots.includes(5) ? 5 : Math.max(...slots);
}

function fmtTime(sec: number): string {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const rem = s - m * 60;
  return `${m}:${rem < 10 ? "0" : ""}${rem.toFixed(1)}`;
}

function fmtDelta(v: number): string {
  if (v === 0) return "";
  return v > 0 ? `+${v}` : `${v}`;
}

type PresetItem = {
  label: string;
  prompt: string;
  density_bias?: number;
  slide_bias?: number;
  touch_bias?: number;
  level_delta?: number;
  keep_slides?: boolean;
};

const PRESETS: PresetItem[] = [
  { label: "密集 Tap · 少滑星", prompt: "這段改成密集 tap，滑星少一點", density_bias: 0.7, slide_bias: -1.8, keep_slides: false },
  { label: "無滑星純散打", prompt: "不要滑星，寫成密集交互和散打", density_bias: 0.85, slide_bias: -3.6, keep_slides: false },
  { label: "豐富滑星", prompt: "多一點流暢的滑星配置", density_bias: 0, slide_bias: 0.9, keep_slides: false },
  { label: "鎖定滑星重配 Tap", prompt: "保留原本的滑星，只重新編排 tap", density_bias: 0.25, slide_bias: 0, keep_slides: true },
  { label: "拉高定數 +0.8", prompt: "這段再難一點，提高密度", density_bias: 0.55, level_delta: 0.8, keep_slides: false },
  { label: "留白放鬆 -0.6", prompt: "稍微疏一點，不要太滿", density_bias: -0.55, level_delta: -0.6, keep_slides: false },
  { label: "增加 DX Touch", prompt: "加入多一點 Touch 變化", touch_bias: 1.1, keep_slides: false },
];

export function RegionStudio({ chart }: { chart: ChartObject }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [slot, setSlot] = useState<number>(() => initialSlotFor(chart));
  const [zipData, setZipData] = useState<ExtractedChartZip | null>(null);
  const [workingMaidata, setWorkingMaidata] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<OriginChartTimeline | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Media (cover art for timeline backdrop + player, optional video for player)
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [pendingVideoFile, setPendingVideoFile] = useState<File | null>(null);
  const [hasVideo, setHasVideo] = useState(false);
  const [dirtyMaidata, setDirtyMaidata] = useState(false);

  // Player bridge state
  const [playerReady, setPlayerReady] = useState(false);
  const [chartLoaded, setChartLoaded] = useState(false);
  const [playheadSec, setPlayheadSec] = useState(0);
  const sentInitialRef = useRef(false);

  // Timeline selection [barStart, barEnd)
  const [barStart, setBarStart] = useState(8);
  const [barEnd, setBarEnd] = useState(12);
  const dragAnchorRef = useRef<number | null>(null);
  const draggedRef = useRef(false);

  // Rewrite controls
  const [prompt, setPrompt] = useState("");
  const [densityBias, setDensityBias] = useState(0);
  const [slideBias, setSlideBias] = useState(0);
  const [touchBias, setTouchBias] = useState(0);
  const [levelDelta, setLevelDelta] = useState(0);
  const [keepSlides, setKeepSlides] = useState(false);
  const [temperature, setTemperature] = useState(1.0);

  // Rewrite results & previewing
  const [rewriting, setRewriting] = useState(false);
  const [rewriteError, setRewriteError] = useState<string | null>(null);
  const [rewriteResult, setRewriteResult] = useState<OriginRewriteRegionResult | null>(null);
  const [previewProposalId, setPreviewProposalId] = useState<string | null>(null);

  // Save state
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const activeProposal = useMemo(
    () => rewriteResult?.proposals.find((p) => p.id === previewProposalId) ?? null,
    [rewriteResult, previewProposalId],
  );

  // Revoke cover object URL on cleanup/change
  useEffect(() => {
    return () => {
      if (coverUrl) URL.revokeObjectURL(coverUrl);
    };
  }, [coverUrl]);

  // Listen to Web mai Chart X iframe messages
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
      } else if (msg.type === "mpr-playback" && typeof msg.time === "number") {
        setPlayheadSec(msg.time);
      } else if (msg.type === "mpr-chart-error" && typeof msg.message === "string") {
        setLoadError(msg.message);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const fetchTimeline = useCallback(
    async (maidataText: string, targetSlot: number, resetSelection = false) => {
      const res = await fetch(`/api/console/charts/${encodeURIComponent(chart.id)}/inspect`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ maidata: maidataText, slot: targetSlot }),
      });
      const data = (await res.json().catch(() => null)) as OriginChartTimeline | null;
      if (!res.ok || !data?.ok) {
        throw new Error(errorMessage(data, "Could not inspect chart timeline."));
      }
      setTimeline(data);
      setSlot(data.slot);
      if (resetSelection && data.total_bars > 0) {
        const start = Math.min(Math.max(0, Math.floor((data.total_bars * 0.25) / 4) * 4), Math.max(0, data.total_bars - 4));
        setBarStart(start);
        setBarEnd(Math.min(data.total_bars, start + 4));
      }
      return data;
    },
    [chart.id],
  );

  // Load chart zip & inspect timeline on mount
  useEffect(() => {
    const controller = new AbortController();
    sentInitialRef.current = false;

    (async () => {
      try {
        const res = await fetch(`/api/console/charts/${encodeURIComponent(chart.id)}/content`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          setLoadError(errorMessage(body, "Could not load chart zip."));
          return;
        }
        const buf = await res.arrayBuffer();
        if (controller.signal.aborted) return;
        const extracted = await extractChartZip(buf);
        if (controller.signal.aborted) return;
        setZipData(extracted);
        setWorkingMaidata(extracted.maidata);
        if (extracted.bgBuffer) {
          const blob = new Blob([extracted.bgBuffer], { type: extracted.bgMime || "image/png" });
          setCoverUrl(URL.createObjectURL(blob));
        }
        if (extracted.videoBuffer) {
          setHasVideo(true);
        }
        await fetchTimeline(extracted.maidata, initialSlotFor(chart), true);
      } catch (err) {
        if (controller.signal.aborted) return;
        setLoadError(err instanceof Error ? err.message : "Could not load Region Studio.");
      }
    })();

    return () => controller.abort();
  }, [chart, fetchTimeline]);

  // Initial load into iframe player
  useEffect(() => {
    if (!playerReady || !zipData || !workingMaidata || sentInitialRef.current) return;
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    sentInitialRef.current = true;
    const audioCopy = zipData.audioBuffer.slice(0);
    const transfers: Transferable[] = [audioCopy];
    const bgCopy = zipData.bgBuffer ? zipData.bgBuffer.slice(0) : null;
    if (bgCopy) transfers.push(bgCopy);
    const videoCopy = zipData.videoBuffer ? zipData.videoBuffer.slice(0) : null;
    if (videoCopy) transfers.push(videoCopy);
    win.postMessage(
      {
        type: "mpr-load-chart",
        maidata: workingMaidata,
        audioBuffer: audioCopy,
        audioMime: zipData.audioMime,
        ...(bgCopy ? { bgBuffer: bgCopy, bgMime: zipData.bgMime } : {}),
        ...(videoCopy ? { videoBuffer: videoCopy, videoMime: zipData.videoMime } : {}),
        preferredDifficulty: slot,
      },
      window.location.origin,
      transfers,
    );
  }, [playerReady, zipData, workingMaidata, slot]);

  const selectionLeadInSec = useMemo(() => {
    if (!timeline || !timeline.bars.length) return 0;
    const b0 = timeline.bars[Math.min(barStart, timeline.bars.length - 1)];
    const prev = barStart > 0 ? timeline.bars[barStart - 1] : null;
    if (prev) return prev.start_sec;
    return Math.max(0, b0.start_sec - 1.2);
  }, [timeline, barStart]);

  const selectionTiming = useMemo(() => {
    if (!timeline || !timeline.bars.length) return { startSec: 0, endSec: 0, notes: 0, taps: 0, slides: 0 };
    let notes = 0;
    let taps = 0;
    let slides = 0;
    const sIdx = Math.max(0, Math.min(timeline.bars.length - 1, barStart));
    const eIdx = Math.max(sIdx + 1, Math.min(timeline.bars.length, barEnd));
    for (let i = sIdx; i < eIdx; i++) {
      notes += timeline.bars[i].notes;
      taps += timeline.bars[i].taps;
      slides += timeline.bars[i].slides;
    }
    return {
      startSec: timeline.bars[sIdx].start_sec,
      endSec: timeline.bars[eIdx - 1].end_sec,
      notes,
      taps,
      slides,
    };
  }, [timeline, barStart, barEnd]);

  const pushMaidataToPlayer = useCallback(
    (maidataText: string, targetSlot: number, seekToSec?: number, autoplay = false) => {
      const win = iframeRef.current?.contentWindow;
      if (!win || !playerReady) return;
      win.postMessage(
        {
          type: "mpr-update-maidata",
          maidata: maidataText,
          preferredDifficulty: targetSlot,
          ...(typeof seekToSec === "number" ? { seekToSec } : {}),
          autoplay,
        },
        window.location.origin,
      );
    },
    [playerReady],
  );

  const seekPlayer = useCallback(
    (sec: number, autoplay = true) => {
      const win = iframeRef.current?.contentWindow;
      if (!win || !playerReady) return;
      win.postMessage({ type: "mpr-seek", timeSec: Math.max(0, sec), autoplay }, window.location.origin);
    },
    [playerReady],
  );

  // Switch difficulty slot
  async function handleSlotChange(nextSlot: number) {
    if (nextSlot === slot || !workingMaidata) return;
    setRewriteResult(null);
    setPreviewProposalId(null);
    try {
      const tl = await fetchTimeline(workingMaidata, nextSlot, false);
      pushMaidataToPlayer(workingMaidata, tl.slot, selectionLeadInSec, false);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Could not switch difficulty.");
    }
  }

  // Cover art / PV video upload inside Studio
  async function handlePickCover(file: File | null) {
    if (!file) return;
    const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!(COVER_EXTENSIONS as readonly string[]).includes(ext)) {
      setSaveError(`Cover image must be ${COVER_EXTENSIONS.join(", ")}.`);
      return;
    }
    if (file.size > MAX_COVER_BYTES) {
      setSaveError(`Cover image is limited to ${Math.round(MAX_COVER_BYTES / 1024 / 1024)} MB.`);
      return;
    }
    setSaveError(null);
    setSaveNotice(null);
    setPendingCoverFile(file);
    const buf = await file.arrayBuffer();
    const mime = file.type || "image/png";
    setCoverUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(new Blob([buf], { type: mime }));
    });
    const win = iframeRef.current?.contentWindow;
    if (win && playerReady) {
      const copy = buf.slice(0);
      win.postMessage({ type: "mpr-set-media", bgBuffer: copy, bgMime: mime }, window.location.origin, [copy]);
    }
  }

  async function handlePickVideo(file: File | null) {
    if (!file) return;
    const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!(VIDEO_EXTENSIONS as readonly string[]).includes(ext)) {
      setSaveError(`Video must be ${VIDEO_EXTENSIONS.join(", ")}.`);
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      setSaveError(`Video is limited to ${Math.round(MAX_VIDEO_BYTES / 1024 / 1024)} MB.`);
      return;
    }
    setSaveError(null);
    setSaveNotice(null);
    setPendingVideoFile(file);
    setHasVideo(true);
    const buf = await file.arrayBuffer();
    const mime = file.type || "video/mp4";
    const win = iframeRef.current?.contentWindow;
    if (win && playerReady) {
      const copy = buf.slice(0);
      win.postMessage({ type: "mpr-set-media", videoBuffer: copy, videoMime: mime }, window.location.origin, [copy]);
    }
  }

  // Timeline drag selection handlers
  const totalBars = timeline?.total_bars ?? 1;
  const maxBarNotes = useMemo(() => {
    if (!timeline?.bars.length) return 1;
    return Math.max(4, ...timeline.bars.map((b) => b.notes));
  }, [timeline]);

  function onBarPointerDown(barIdx: number) {
    dragAnchorRef.current = barIdx;
    draggedRef.current = false;
    setBarStart(barIdx);
    setBarEnd(Math.min(totalBars, barIdx + 1));
  }

  function onBarPointerEnter(barIdx: number) {
    const anchor = dragAnchorRef.current;
    if (anchor === null) return;
    if (barIdx !== anchor) draggedRef.current = true;
    let lo = Math.min(anchor, barIdx);
    let hi = Math.max(anchor, barIdx) + 1;
    if (hi - lo > 12) {
      if (barIdx >= anchor) hi = lo + 12;
      else lo = hi - 12;
    }
    setBarStart(Math.max(0, lo));
    setBarEnd(Math.min(totalBars, hi));
  }

  useEffect(() => {
    const onPointerUp = () => {
      const anchor = dragAnchorRef.current;
      if (anchor === null) return;
      dragAnchorRef.current = null;
      if (!draggedRef.current && timeline) {
        // Single click snaps to that 4-bar phrase and seeks the player smoothly
        const phraseStart = Math.floor(anchor / 4) * 4;
        const phraseEnd = Math.min(timeline.total_bars, phraseStart + 4);
        setBarStart(phraseStart);
        setBarEnd(phraseEnd);
        const leadBar = phraseStart > 0 ? timeline.bars[phraseStart - 1] : timeline.bars[phraseStart];
        if (leadBar) seekPlayer(leadBar.start_sec, false);
      }
    };
    window.addEventListener("pointerup", onPointerUp);
    return () => window.removeEventListener("pointerup", onPointerUp);
  }, [timeline, seekPlayer]);

  function adjustRange(dStart: number, dEnd: number) {
    let nextS = Math.max(0, Math.min(totalBars - 1, barStart + dStart));
    let nextE = Math.max(nextS + 1, Math.min(totalBars, barEnd + dEnd));
    if (nextE - nextS > 12) {
      if (dStart !== 0) nextE = nextS + 12;
      else nextS = nextE - 12;
    }
    setBarStart(nextS);
    setBarEnd(nextE);
  }

  function snapToPhrase() {
    const s = Math.floor(barStart / 4) * 4;
    const len = Math.max(4, Math.min(12, Math.ceil((barEnd - s) / 4) * 4));
    setBarStart(s);
    setBarEnd(Math.min(totalBars, s + len));
  }

  function applyPreset(p: PresetItem) {
    setPrompt(p.prompt);
    setDensityBias(p.density_bias ?? 0);
    setSlideBias(p.slide_bias ?? 0);
    setTouchBias(p.touch_bias ?? 0);
    setLevelDelta(p.level_delta ?? 0);
    setKeepSlides(Boolean(p.keep_slides));
  }

  async function runRewrite() {
    if (!workingMaidata || rewriting) return;
    setRewriting(true);
    setRewriteError(null);
    setSaveNotice(null);
    try {
      const res = await fetch(`/api/console/charts/${encodeURIComponent(chart.id)}/rewrite`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          maidata: workingMaidata,
          slot,
          bar_start: barStart,
          bar_end: barEnd,
          prompt,
          density_bias: densityBias,
          slide_bias: slideBias,
          touch_bias: touchBias,
          level_delta: levelDelta,
          keep_slides: keepSlides,
          temperature,
          num_proposals: 3,
        }),
      });
      const body = (await res.json().catch(() => null)) as OriginRewriteRegionResult | null;
      if (!res.ok || !body?.ok) {
        setRewriteError(errorMessage(body, "Region rewrite failed."));
        return;
      }
      setRewriteResult(body);
      // Automatically preview top proposal with 1-bar lead-in!
      if (body.proposals.length > 0) {
        const first = body.proposals[0];
        setPreviewProposalId(first.id);
        pushMaidataToPlayer(first.maidata, slot, selectionLeadInSec, true);
      }
    } catch (err) {
      setRewriteError(err instanceof Error ? err.message : "Could not reach Origin for region rewrite.");
    } finally {
      setRewriting(false);
    }
  }

  function previewProposal(prop: OriginRewriteProposal) {
    setPreviewProposalId(prop.id);
    pushMaidataToPlayer(prop.maidata, slot, selectionLeadInSec, true);
  }

  function previewOriginal() {
    setPreviewProposalId(null);
    pushMaidataToPlayer(workingMaidata, slot, selectionLeadInSec, true);
  }

  async function applyProposal(prop: OriginRewriteProposal) {
    setHistory((prev) => [...prev.slice(-19), workingMaidata]);
    setWorkingMaidata(prop.maidata);
    setDirtyMaidata(true);
    setPreviewProposalId(null);
    setRewriteResult(null);
    setSaveNotice(null);
    pushMaidataToPlayer(prop.maidata, slot, selectionLeadInSec, false);
    try {
      await fetchTimeline(prop.maidata, slot, false);
    } catch {
      // keep existing timeline if inspect hiccups
    }
  }

  async function handleUndo() {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setWorkingMaidata(prev);
    setDirtyMaidata(true);
    setPreviewProposalId(null);
    setSaveNotice(null);
    pushMaidataToPlayer(prev, slot, selectionLeadInSec, false);
    try {
      await fetchTimeline(prev, slot, false);
    } catch {
      // ignore
    }
  }

  async function handleSaveToZip() {
    if (saving || (!dirtyMaidata && !pendingCoverFile && !pendingVideoFile)) return;
    setSaving(true);
    setSaveError(null);
    setSaveNotice(null);
    try {
      let res: Response;
      if (pendingCoverFile || pendingVideoFile) {
        const form = new FormData();
        form.append("maidata", workingMaidata);
        if (pendingCoverFile) form.append("cover", pendingCoverFile);
        if (pendingVideoFile) form.append("video", pendingVideoFile);
        res = await fetch(`/api/console/charts/${encodeURIComponent(chart.id)}/save`, {
          method: "POST",
          body: form,
        });
      } else {
        res = await fetch(`/api/console/charts/${encodeURIComponent(chart.id)}/save`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ maidata: workingMaidata }),
        });
      }
      const body = (await res.json().catch(() => null)) as { ok?: boolean; bytes?: number } | null;
      if (!res.ok || !body?.ok) {
        setSaveError(errorMessage(body, "Could not save changes to ZIP."));
        return;
      }
      setDirtyMaidata(false);
      setPendingCoverFile(null);
      setPendingVideoFile(null);
      const mb = body.bytes ? `${(body.bytes / 1024 / 1024).toFixed(1)} MB` : "";
      setSaveNotice(`Saved to result.zip${mb ? ` (${mb})` : ""}`);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save chart.");
    } finally {
      setSaving(false);
    }
  }

  const hasUnsaved = dirtyMaidata || Boolean(pendingCoverFile) || Boolean(pendingVideoFile);
  const selLeftPct = (barStart / Math.max(1, totalBars)) * 100;
  const selWidthPct = ((barEnd - barStart) / Math.max(1, totalBars)) * 100;
  const playheadPct =
    timeline && timeline.duration_sec > 0
      ? Math.max(0, Math.min(100, (playheadSec / timeline.duration_sec) * 100))
      : 0;

  return (
    <div className={styles.wrap}>
      <div className={styles.topBar}>
        <div className={styles.topLeft}>
          <Link href={`/charts/${encodeURIComponent(chart.id)}`} className={styles.backLink}>
            <ArrowLeft size={14} />
            Back to chart details
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.songTitle}>{chart.title}</h1>
            {chart.artist && <span className={styles.songArtist}>{chart.artist}</span>}
            <span className={styles.betaTag}>Region Studio V1 · {modelDisplayName(chart.model)}</span>
          </div>
        </div>

        <div className={styles.topActions}>
          {timeline && timeline.available_slots.length > 1 && (
            <div className={styles.slotBar} role="tablist" aria-label="Difficulty slot">
              {timeline.available_slots.map((item) => (
                <button
                  key={item.slot}
                  type="button"
                  role="tab"
                  aria-selected={item.slot === slot}
                  data-active={item.slot === slot}
                  className={styles.slotBtn}
                  onClick={() => handleSlotChange(item.slot)}
                >
                  {item.difficulty} <span className="num">{item.level.toFixed(1)}</span>
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            className={`${ui.pill} ${ui.pillDark} ${c.btnGhost}`}
            onClick={handleUndo}
            disabled={!history.length}
          >
            Undo{history.length ? ` (${history.length})` : ""}
          </button>

          <button
            type="button"
            className={`${ui.pill} ${hasUnsaved ? ui.pillLight : ui.pillDark}`}
            onClick={handleSaveToZip}
            disabled={saving || !hasUnsaved}
          >
            <CheckIcon size={14} />
            {saving ? "Saving…" : hasUnsaved ? "Save to ZIP" : "Saved"}
          </button>

          <DownloadButton jobId={chart.id} />
        </div>
      </div>

      {loadError && <div className={styles.errBox} role="alert">{loadError}</div>}
      {saveError && <div className={styles.errBox} role="alert">{saveError}</div>}
      {saveNotice && <div className={styles.saveNotice}>{saveNotice}</div>}

      {/* Hidden media pickers */}
      <input
        ref={coverInputRef}
        type="file"
        accept={COVER_EXTENSIONS.join(",")}
        className={styles.hiddenInput}
        onChange={(e) => handlePickCover(e.target.files?.[0] ?? null)}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept={VIDEO_EXTENSIONS.join(",")}
        className={styles.hiddenInput}
        onChange={(e) => handlePickVideo(e.target.files?.[0] ?? null)}
      />

      {/* Interactive Cover-Art Timeline */}
      <section className={styles.timelineCard} aria-label="Interactive cover-art timeline">
        {coverUrl ? (
          <div className={styles.timelineBg} style={{ backgroundImage: `url(${coverUrl})` }} />
        ) : (
          <div className={styles.timelineBgFallback} />
        )}
        <div className={styles.timelineScrim} />

        <div className={styles.timelineInner}>
          <div className={styles.timelineHead}>
            <div className={styles.timelineMeta}>
              {coverUrl && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={coverUrl} alt="" className={styles.coverThumb} />
              )}
              <span className={styles.rangeBadge}>
                <strong className="num">
                  Bars {barStart + 1}–{barEnd}
                </strong>
                <span>·</span>
                <span className="num">
                  {fmtTime(selectionTiming.startSec)} – {fmtTime(selectionTiming.endSec)}
                </span>
                <span>·</span>
                <span className="num">{barEnd - barStart} bars</span>
              </span>
              {timeline && (
                <span className={styles.timelineStats}>
                  <span className="num">{timeline.bpm}</span> BPM · Region:{" "}
                  <span className="num">{selectionTiming.taps}</span> tap /{" "}
                  <span className="num">{selectionTiming.slides}</span> slide (
                  <span className="num">{selectionTiming.notes}</span> total)
                </span>
              )}
            </div>

            <div className={styles.timelineTools}>
              <button
                type="button"
                className={styles.miniBtn}
                onClick={() => seekPlayer(selectionLeadInSec, true)}
                disabled={!chartLoaded}
              >
                <PlayIcon size={12} /> Play selection
              </button>
              <button type="button" className={styles.miniBtn} onClick={snapToPhrase}>
                Snap 4-bar
              </button>
              <button
                type="button"
                className={styles.miniBtn}
                onClick={() => coverInputRef.current?.click()}
              >
                <UploadIcon size={12} /> {coverUrl ? "換曲繪" : "上傳曲繪"}
              </button>
              <button
                type="button"
                className={styles.miniBtn}
                onClick={() => videoInputRef.current?.click()}
              >
                <UploadIcon size={12} /> {hasVideo ? "換 PV 影片" : "上傳 PV 影片"}
              </button>
            </div>
          </div>

          <div className={styles.barsViewport} title="拖曳框選區間（1–12 小節），或單點快速選取 4 小節樂句">
            <div
              className={styles.selectionOverlay}
              style={{ left: `${selLeftPct}%`, width: `${selWidthPct}%` }}
            />
            {timeline && timeline.duration_sec > 0 && (
              <div className={styles.playhead} style={{ left: `${playheadPct}%` }} />
            )}

            <div className={styles.barsGrid}>
              {(timeline?.bars ?? []).map((b) => {
                const selected = b.bar >= barStart && b.bar < barEnd;
                const tapLike = b.taps + b.holds + b.touches;
                const tapPct = Math.round((tapLike / maxBarNotes) * 100);
                const slidePct = Math.round((b.slides / maxBarNotes) * 100);
                const showTick = b.bar % 4 === 0 && (totalBars <= 72 || b.bar % 8 === 0);
                return (
                  <div
                    key={b.bar}
                    className={styles.barCol}
                    data-selected={selected}
                    data-phrase-start={b.bar % 4 === 0}
                    onPointerDown={() => onBarPointerDown(b.bar)}
                    onPointerEnter={() => onBarPointerEnter(b.bar)}
                    title={`Bar ${b.bar + 1} (${fmtTime(b.start_sec)}) · ${b.taps} tap · ${b.slides} slide`}
                  >
                    <div className={styles.barStack} style={{ height: `${Math.min(100, tapPct + slidePct)}%` }}>
                      {tapLike > 0 && (
                        <div
                          className={styles.barTap}
                          style={{ flex: `${tapLike} 0 0` }}
                        />
                      )}
                      {b.slides > 0 && (
                        <div
                          className={styles.barSlide}
                          style={{ flex: `${b.slides} 0 0` }}
                        />
                      )}
                    </div>
                    {showTick && <span className={`${styles.barLabel} num`}>{b.bar + 1}</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.timelineFoot}>
            <div className={styles.legend}>
              <span className={styles.legendItem}>
                <span className={styles.swatchTap} /> Tap / Hold / Touch
              </span>
              <span className={styles.legendItem}>
                <span className={styles.swatchSlide} /> Slide
              </span>
              <span>拖曳時間軸框選區間，或單點跳轉 4 小節樂句</span>
            </div>

            <div className={styles.nudgers}>
              <span>起點</span>
              <button type="button" className={styles.miniBtn} onClick={() => adjustRange(-1, 0)}>
                −1
              </button>
              <button type="button" className={styles.miniBtn} onClick={() => adjustRange(1, 0)}>
                +1
              </button>
              <span>終點</span>
              <button type="button" className={styles.miniBtn} onClick={() => adjustRange(0, -1)}>
                −1
              </button>
              <button type="button" className={styles.miniBtn} onClick={() => adjustRange(0, 1)}>
                +1
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Workspace */}
      <div className={styles.workspace}>
        {/* Left: Live Web mai Chart X Player */}
        <section className={styles.playerPanel} aria-label="Live chart player">
          <div className={styles.playerBanner}>
            <span className={styles.playerStatusPill} data-preview={Boolean(activeProposal)}>
              {activeProposal
                ? `Previewing #${activeProposal.rank}: ${activeProposal.label}`
                : "Playing working chart"}
            </span>
            <div className={styles.proposalActions}>
              {activeProposal && (
                <>
                  <button type="button" className={styles.miniBtn} onClick={previewOriginal}>
                    Hear original
                  </button>
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillLight}`}
                    onClick={() => applyProposal(activeProposal)}
                  >
                    Apply #{activeProposal.rank}
                  </button>
                </>
              )}
            </div>
          </div>

          <div className={styles.iframeShell}>
            <iframe
              ref={iframeRef}
              src="/player/_play/index.html?embed=1"
              className={styles.iframe}
              title="Web mai Chart X region preview"
            />
            {!chartLoaded && <div className={styles.iframeLoading}>Loading Web mai Chart X preview…</div>}
          </div>
        </section>

        {/* Right: AI Region Rewrite Controls & Proposals */}
        <section className={styles.rewritePanel} aria-label="Sonata 4.1 region rewrite controls">
          <div className={styles.panelHeading}>
            <h2>AI 區段重寫建議 (Sonata 4.1)</h2>
            <span className={`${c.small} ${c.faint} num`}>
              Bars {barStart + 1}–{barEnd}
            </span>
          </div>

          <textarea
            className={styles.promptBox}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="輸入修改方向，例如：這段改成密集 tap、滑星少一點 / 保留原滑星只重配 tap / 拉高定數"
          />

          <div className={styles.presets}>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={styles.presetChip}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className={styles.toggleRow}>
            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                checked={keepSlides}
                onChange={(e) => setKeepSlides(e.target.checked)}
              />
              <span>保留原本滑星軌跡（Slide-Lock，只重寫 Tap / Hold / Touch）</span>
            </label>
          </div>

          <details className={styles.advancedDetails}>
            <summary>進階微調滑桿（密度 / 滑星 / Touch / 定數偏移 / 溫度）</summary>
            <div className={styles.sliderGrid}>
              <label className={styles.sliderItem}>
                <span className={styles.sliderHead}>
                  <span>Tap 密度偏移</span>
                  <span className="num">{densityBias.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={-1.5}
                  max={1.5}
                  step={0.05}
                  value={densityBias}
                  onChange={(e) => setDensityBias(Number(e.target.value))}
                />
              </label>

              <label className={styles.sliderItem}>
                <span className={styles.sliderHead}>
                  <span>滑星比例偏移</span>
                  <span className="num">{slideBias.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={-4.0}
                  max={1.5}
                  step={0.1}
                  value={slideBias}
                  onChange={(e) => setSlideBias(Number(e.target.value))}
                />
              </label>

              <label className={styles.sliderItem}>
                <span className={styles.sliderHead}>
                  <span>Touch 比例偏移</span>
                  <span className="num">{touchBias.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={-2.5}
                  max={1.8}
                  step={0.1}
                  value={touchBias}
                  onChange={(e) => setTouchBias(Number(e.target.value))}
                />
              </label>

              <label className={styles.sliderItem}>
                <span className={styles.sliderHead}>
                  <span>區段定數偏移</span>
                  <span className="num">{levelDelta >= 0 ? `+${levelDelta.toFixed(1)}` : levelDelta.toFixed(1)}</span>
                </span>
                <input
                  type="range"
                  min={-2.0}
                  max={2.0}
                  step={0.1}
                  value={levelDelta}
                  onChange={(e) => setLevelDelta(Number(e.target.value))}
                />
              </label>

              <label className={styles.sliderItem}>
                <span className={styles.sliderHead}>
                  <span>創意溫度</span>
                  <span className="num">{temperature.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={0.82}
                  max={1.2}
                  step={0.02}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                />
              </label>
            </div>
          </details>

          <button
            type="button"
            className={`${ui.pill} ${ui.pillLight} ${styles.proposeBtn}`}
            onClick={runRewrite}
            disabled={rewriting || !workingMaidata}
            aria-busy={rewriting || undefined}
          >
            {rewriting ? "Sonata 4.1 產生 3 個提案與 HandSim 3.0 接縫審核中…" : "產生 3 個區段改寫提案"}
          </button>

          {rewriteError && <div className={styles.errBox} role="alert">{rewriteError}</div>}

          {rewriteResult && (
            <>
              <div className={styles.resultsMeta}>
                <span>
                  原本區段：<strong className="num">{rewriteResult.original.taps}</strong> Tap ·{" "}
                  <strong className="num">{rewriteResult.original.slides}</strong> Slide ·{" "}
                  <strong className="num">{rewriteResult.original.notes}</strong> Total
                </span>
                <span className="num">
                  Lv {rewriteResult.base_level.toFixed(1)} → {rewriteResult.effective_level.toFixed(1)} ·{" "}
                  {rewriteResult.elapsed_sec}s
                </span>
              </div>

              {rewriteResult.interpreted.interpreted_tags.length > 0 && (
                <div className={styles.tagRow}>
                  {rewriteResult.interpreted.interpreted_tags.map((tag) => (
                    <span key={tag} className={styles.interpTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className={styles.proposalList}>
                {rewriteResult.proposals.map((prop) => {
                  const isPreviewing = previewProposalId === prop.id;
                  const hasWarn =
                    prop.stitch_audit.infeasible > 0 ||
                    prop.stitch_audit.overload > 0 ||
                    prop.stitch_audit.strict_defects > 0;
                  return (
                    <div key={prop.id} className={styles.proposalCard} data-preview={isPreviewing}>
                      <div className={styles.proposalHead}>
                        <span className={styles.proposalTitle}>
                          #{prop.rank} · {prop.label}
                        </span>
                        <span className={styles.auditBadge} data-warn={hasWarn}>
                          {hasWarn
                            ? `無理 ${prop.stitch_audit.infeasible} · ovl ${prop.stitch_audit.overload} · def ${prop.stitch_audit.strict_defects}`
                            : `0 無理 · Awk ${prop.stitch_audit.awkward_mean.toFixed(2)}`}
                        </span>
                      </div>

                      <div className={`${styles.metricRow} num`}>
                        <span>
                          Tap {prop.region_metrics.taps}
                          {prop.delta.taps !== 0 && (
                            <span className={prop.delta.taps > 0 ? styles.deltaPos : styles.deltaNeg}>
                              ({fmtDelta(prop.delta.taps)})
                            </span>
                          )}
                        </span>
                        <span>
                          Slide {prop.region_metrics.slides}
                          {prop.delta.slides !== 0 && (
                            <span className={prop.delta.slides > 0 ? styles.deltaPos : styles.deltaNeg}>
                              ({fmtDelta(prop.delta.slides)})
                            </span>
                          )}
                        </span>
                        <span>
                          Total {prop.region_metrics.notes}
                          {prop.delta.notes !== 0 && (
                            <span className={prop.delta.notes > 0 ? styles.deltaPos : styles.deltaNeg}>
                              ({fmtDelta(prop.delta.notes)})
                            </span>
                          )}
                        </span>
                        {prop.region_metrics.touches > 0 && (
                          <span>Touch {prop.region_metrics.touches}</span>
                        )}
                      </div>

                      <div className={styles.proposalActions}>
                        <button
                          type="button"
                          className={styles.miniBtn}
                          onClick={() => previewProposal(prop)}
                        >
                          <PlayIcon size={12} /> {isPreviewing ? "Replay" : "Preview"}
                        </button>
                        <button
                          type="button"
                          className={`${ui.pill} ${ui.pillLight}`}
                          onClick={() => applyProposal(prop)}
                        >
                          <CheckIcon size={13} /> Apply to chart
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
