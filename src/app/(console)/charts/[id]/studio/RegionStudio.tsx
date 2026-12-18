"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ui from "@/app/ui.module.css";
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
  { label: "Dense taps, fewer slides", prompt: "More dense taps, fewer slides", density_bias: 0.7, slide_bias: -1.8, keep_slides: false },
  { label: "No slides", prompt: "No slides, dense tap streams", density_bias: 0.85, slide_bias: -3.6, keep_slides: false },
  { label: "More slides", prompt: "More flowing slides", density_bias: 0, slide_bias: 0.9, keep_slides: false },
  { label: "Higher density", prompt: "Harder, denser phrasing", density_bias: 0.55, level_delta: 0.8, keep_slides: false },
  { label: "Lighter phrasing", prompt: "Lighter and sparser notes", density_bias: -0.55, level_delta: -0.6, keep_slides: false },
];

type SelectionMode = "box" | "marked" | "playhead";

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

  // Media overrides (cover art + PV video persisted into result.zip on Save)
  const [hasCover, setHasCover] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [pendingVideoFile, setPendingVideoFile] = useState<File | null>(null);
  const [dirtyMaidata, setDirtyMaidata] = useState(false);

  // KuruMai Editor bridge state
  const [editorReady, setEditorReady] = useState(false);
  const [editorLoaded, setEditorLoaded] = useState(false);
  const [playheadSec, setPlayheadSec] = useState(0);
  const sentInitialRef = useRef(false);

  // Unified region targeting (driven directly by KuruMai box-select, Mark In/Out, or Playhead!)
  const [boxRange, setBoxRange] = useState<{ start: number; end: number; count: number } | null>(null);
  const [markedRange, setMarkedRange] = useState<{ start: number; end: number; settingEnd: boolean } | null>(null);
  const [playheadSpan, setPlayheadSpan] = useState<4 | 8 | 16 | 32 | "all">(8);
  const [loopRegion, setLoopRegion] = useState(false);

  // AI Command Dock controls
  const [prompt, setPrompt] = useState("");
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [keepSlides, setKeepSlides] = useState(false);
  const [showTuning, setShowTuning] = useState(false);
  const [densityBias, setDensityBias] = useState(0);
  const [slideBias, setSlideBias] = useState(0);
  const [touchBias, setTouchBias] = useState(0);
  const [levelDelta, setLevelDelta] = useState(0);
  const [temperature, setTemperature] = useState(1.0);

  // Proposals & preview state
  const [rewriting, setRewriting] = useState(false);
  const [rewriteError, setRewriteError] = useState<string | null>(null);
  const [rewriteResult, setRewriteResult] = useState<OriginRewriteRegionResult | null>(null);
  const [previewProposalId, setPreviewProposalId] = useState<string | null>(null);

  // Save state
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Refs for message handler
  const timelineRef = useRef<OriginChartTimeline | null>(null);
  const workingMaidataRef = useRef(workingMaidata);
  const previewProposalIdRef = useRef<string | null>(previewProposalId);
  const markedRangeRef = useRef(markedRange);
  useEffect(() => {
    timelineRef.current = timeline;
  }, [timeline]);
  useEffect(() => {
    workingMaidataRef.current = workingMaidata;
  }, [workingMaidata]);
  useEffect(() => {
    previewProposalIdRef.current = previewProposalId;
  }, [previewProposalId]);
  useEffect(() => {
    markedRangeRef.current = markedRange;
  }, [markedRange]);

  const barIndexAtTime = useCallback((tl: OriginChartTimeline, sec: number): number => {
    const bars = tl.bars;
    if (!bars.length) return 0;
    if (sec <= bars[0].start_sec) return 0;
    for (let i = 0; i < bars.length; i++) {
      if (sec < bars[i].end_sec) return i;
    }
    return bars.length - 1;
  }, []);

  const fetchTimeline = useCallback(
    async (maidataText: string, targetSlot: number) => {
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
      return data;
    },
    [chart.id],
  );

  // Listen to KuruMai Editor iframe events
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      const msg = event.data;
      if (!msg || typeof msg !== "object") return;

      if (msg.type === "mpr-editor-ready") {
        setEditorReady(true);
      } else if (msg.type === "mpr-editor-loaded") {
        setEditorLoaded(true);
      } else if (msg.type === "mpr-editor-error" && typeof msg.message === "string") {
        setLoadError(msg.message);
      } else if (msg.type === "mpr-difficulty-changed" && typeof msg.difficulty === "number") {
        const nextSlot = msg.difficulty;
        setSlot(nextSlot);
        setBoxRange(null);
        setMarkedRange(null);
        setRewriteResult(null);
        setPreviewProposalId(null);
        if (workingMaidataRef.current) {
          void fetchTimeline(workingMaidataRef.current, nextSlot).catch(() => {});
        }
      } else if (msg.type === "mpr-editor-changed" && typeof msg.maidata === "string") {
        // User manually tweaked notes inside KuruMai Editor -> sync straight to working chart!
        if (!previewProposalIdRef.current && msg.maidata !== workingMaidataRef.current) {
          workingMaidataRef.current = msg.maidata;
          setWorkingMaidata(msg.maidata);
          setDirtyMaidata(true);
          setSaveNotice(null);
        }
      } else if (msg.type === "mpr-selection-changed") {
        const tl = timelineRef.current;
        if (!tl || !tl.bars.length || !msg.count || typeof msg.startSec !== "number") {
          setBoxRange(null);
          return;
        }
        const b0 = barIndexAtTime(tl, msg.startSec);
        const endSec = typeof msg.endSec === "number" ? msg.endSec : msg.startSec;
        const b1Raw = barIndexAtTime(tl, Math.max(msg.startSec, endSec - 0.02)) + 1;
        const b1 = Math.max(b0 + 1, Math.min(tl.total_bars, b1Raw));
        setBoxRange({ start: b0, end: b1, count: Number(msg.count) || 0 });
        setMarkedRange(null);
      } else if (msg.type === "mpr-playback") {
        const t =
          typeof msg.currentTime === "number"
            ? msg.currentTime
            : typeof msg.time === "number"
              ? msg.time
              : null;
        if (t === null) return;
        setPlayheadSec(t);
        const mr = markedRangeRef.current;
        const tl = timelineRef.current;
        if (mr?.settingEnd && tl && tl.bars.length) {
          const curBar = barIndexAtTime(tl, t);
          const nextEnd = Math.max(mr.start + 1, Math.min(tl.total_bars, curBar + 1));
          if (nextEnd !== mr.end) {
            setMarkedRange({ start: mr.start, end: nextEnd, settingEnd: true });
          }
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [barIndexAtTime, fetchTimeline]);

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
        if (extracted.bgBuffer) setHasCover(true);
        if (extracted.videoBuffer) setHasVideo(true);
        await fetchTimeline(extracted.maidata, initialSlotFor(chart));
      } catch (err) {
        if (controller.signal.aborted) return;
        setLoadError(err instanceof Error ? err.message : "Could not load Region Studio.");
      }
    })();

    return () => controller.abort();
  }, [chart, fetchTimeline]);

  // Initial load into KuruMai Editor iframe
  useEffect(() => {
    if (!editorReady || !zipData || !workingMaidata || sentInitialRef.current) return;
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
        type: "mpr-editor-load",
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
  }, [editorReady, zipData, workingMaidata, slot]);

  // Resolve active rewrite region [barStart, barEnd) automatically from:
  // 1) KuruMai box-selection on the note timeline -> 2) Mark In/Out -> 3) Playhead position
  const totalBars = timeline?.total_bars ?? 1;
  const playheadBar = useMemo(() => {
    if (!timeline?.bars.length) return 0;
    return barIndexAtTime(timeline, playheadSec);
  }, [timeline, playheadSec, barIndexAtTime]);

  const activeRegion = useMemo((): { mode: SelectionMode; start: number; end: number; selectedNotes: number } => {
    if (boxRange) {
      return { mode: "box", start: boxRange.start, end: boxRange.end, selectedNotes: boxRange.count };
    }
    if (markedRange) {
      return { mode: "marked", start: markedRange.start, end: markedRange.end, selectedNotes: 0 };
    }
    if (playheadSpan === "all") {
      return { mode: "playhead", start: 0, end: totalBars, selectedNotes: 0 };
    }
    const span = Math.min(playheadSpan, totalBars);
    const start = Math.max(0, Math.min(totalBars - span, Math.floor(playheadBar / 4) * 4));
    return { mode: "playhead", start, end: Math.min(totalBars, start + span), selectedNotes: 0 };
  }, [boxRange, markedRange, playheadBar, playheadSpan, totalBars]);

  const { start: barStart, end: barEnd } = activeRegion;

  const regionTiming = useMemo(() => {
    if (!timeline?.bars.length) return { startSec: 0, endSec: 0, leadInSec: 0, taps: 0, slides: 0 };
    const sIdx = Math.max(0, Math.min(timeline.bars.length - 1, barStart));
    const eIdx = Math.max(sIdx + 1, Math.min(timeline.bars.length, barEnd));
    let taps = 0;
    let slides = 0;
    for (let i = sIdx; i < eIdx; i++) {
      taps += timeline.bars[i].taps;
      slides += timeline.bars[i].slides;
    }
    const prev = sIdx > 0 ? timeline.bars[sIdx - 1] : null;
    const leadInSec = prev ? prev.start_sec : Math.max(0, timeline.bars[sIdx].start_sec - 1.0);
    return {
      startSec: timeline.bars[sIdx].start_sec,
      endSec: timeline.bars[eIdx - 1].end_sec,
      leadInSec,
      taps,
      slides,
    };
  }, [timeline, barStart, barEnd]);

  // Sync Loop toggle directly to KuruMai's native WebAudio loop + SeekBar band
  useEffect(() => {
    if (!editorReady || !editorLoaded) return;
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    if (loopRegion && regionTiming.endSec > regionTiming.leadInSec) {
      win.postMessage(
        { type: "mpr-set-loop", startSec: regionTiming.leadInSec, endSec: regionTiming.endSec },
        window.location.origin,
      );
    } else {
      win.postMessage({ type: "mpr-set-loop", startSec: null, endSec: null }, window.location.origin);
    }
  }, [editorReady, editorLoaded, loopRegion, regionTiming.leadInSec, regionTiming.endSec]);

  const pushMaidataToEditor = useCallback(
    (maidataText: string, targetSlot: number, seekToSec?: number, autoplay = false) => {
      const win = iframeRef.current?.contentWindow;
      if (!win || !editorReady) return;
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
    [editorReady],
  );

  function handleMarkStart() {
    if (!timeline) return;
    const b = Math.max(0, Math.min(totalBars - 1, playheadBar));
    setBoxRange(null);
    setMarkedRange({ start: b, end: Math.min(totalBars, b + 4), settingEnd: true });
  }

  function handleMarkEnd() {
    if (!timeline) return;
    const endB = Math.max(1, Math.min(totalBars, playheadBar + 1));
    const startB = markedRange ? markedRange.start : Math.max(0, endB - 8);
    const clampedStart = endB <= startB ? Math.max(0, endB - 4) : startB;
    setBoxRange(null);
    setMarkedRange({ start: clampedStart, end: endB, settingEnd: false });
  }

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
    setHasCover(true);
    const buf = await file.arrayBuffer();
    const win = iframeRef.current?.contentWindow;
    if (win && editorReady) {
      const copy = buf.slice(0);
      win.postMessage(
        { type: "mpr-set-media", bgBuffer: copy, bgMime: file.type || "image/png" },
        window.location.origin,
        [copy],
      );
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
    const win = iframeRef.current?.contentWindow;
    if (win && editorReady) {
      const copy = buf.slice(0);
      win.postMessage(
        { type: "mpr-set-media", videoBuffer: copy, videoMime: file.type || "video/mp4" },
        window.location.origin,
        [copy],
      );
    }
  }

  function applyPreset(p: PresetItem) {
    setActivePreset(p.label);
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
    if (markedRange?.settingEnd) {
      setMarkedRange({ ...markedRange, settingEnd: false });
    }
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
      if (body.proposals.length > 0) {
        const first = body.proposals[0];
        setPreviewProposalId(first.id);
        pushMaidataToEditor(first.maidata, slot, regionTiming.leadInSec, true);
      }
    } catch (err) {
      setRewriteError(err instanceof Error ? err.message : "Could not reach Origin for region rewrite.");
    } finally {
      setRewriting(false);
    }
  }

  function previewProposal(prop: OriginRewriteProposal) {
    setPreviewProposalId(prop.id);
    pushMaidataToEditor(prop.maidata, slot, regionTiming.leadInSec, true);
  }

  function revertToOriginal() {
    setPreviewProposalId(null);
    pushMaidataToEditor(workingMaidata, slot, regionTiming.leadInSec, false);
  }

  async function applyProposal(prop: OriginRewriteProposal) {
    setHistory((prev) => [...prev.slice(-19), workingMaidata]);
    workingMaidataRef.current = prop.maidata;
    setWorkingMaidata(prop.maidata);
    setDirtyMaidata(true);
    setPreviewProposalId(null);
    setRewriteResult(null);
    setSaveNotice(null);
    pushMaidataToEditor(prop.maidata, slot, regionTiming.leadInSec, false);
    try {
      await fetchTimeline(prop.maidata, slot);
    } catch {
      // keep existing bar timing if inspect hiccups
    }
  }

  async function handleUndo() {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    workingMaidataRef.current = prev;
    setWorkingMaidata(prev);
    setDirtyMaidata(true);
    setPreviewProposalId(null);
    setSaveNotice(null);
    pushMaidataToEditor(prev, slot, regionTiming.leadInSec, false);
    try {
      await fetchTimeline(prev, slot);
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

  const activeProposal = useMemo(
    () => rewriteResult?.proposals.find((p) => p.id === previewProposalId) ?? null,
    [rewriteResult, previewProposalId],
  );
  const hasUnsaved = dirtyMaidata || Boolean(pendingCoverFile) || Boolean(pendingVideoFile);

  const sourceLabel =
    activeRegion.mode === "box"
      ? `Timeline selection (${activeRegion.selectedNotes} notes)`
      : activeRegion.mode === "marked"
        ? markedRange?.settingEnd
          ? "Marking end…"
          : "Marked range"
        : "At playhead";

  return (
    <div className={styles.wrap}>
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <Link href={`/charts/${encodeURIComponent(chart.id)}`} className={styles.backLink}>
            <ArrowLeft size={14} />
            Back to chart
          </Link>
          <div className={styles.titleRow}>
            <h1 className={styles.songTitle}>
              <span className="hl-lead">{chart.title}</span>
              {chart.artist && <span className="hl-rest"> {chart.artist}</span>}
            </h1>
            <span className={styles.metaTag}>
              Region Studio · KuruMai · {modelDisplayName(chart.model)}
            </span>
          </div>
        </div>

        <div className={styles.topActions}>
          <button
            type="button"
            className={styles.toolBtn}
            data-active={hasCover}
            onClick={() => coverInputRef.current?.click()}
          >
            <UploadIcon size={12} /> {hasCover ? "Cover" : "+ Cover"}
          </button>

          <button
            type="button"
            className={styles.toolBtn}
            data-active={hasVideo}
            onClick={() => videoInputRef.current?.click()}
          >
            <UploadIcon size={12} /> {hasVideo ? "Video" : "+ PV"}
          </button>

          <button
            type="button"
            className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}
            onClick={handleUndo}
            disabled={!history.length}
          >
            Undo{history.length ? ` (${history.length})` : ""}
          </button>

          <button
            type="button"
            className={`${ui.pill} ${hasUnsaved ? ui.pillLight : ui.pillDark} ${ui.pillSm}`}
            onClick={handleSaveToZip}
            disabled={saving || !hasUnsaved}
          >
            <CheckIcon size={13} />
            {saving ? "Saving…" : hasUnsaved ? "Save ZIP" : "Saved"}
          </button>

          <DownloadButton jobId={chart.id} />
        </div>
      </header>

      {loadError && (
        <div className={styles.errBox} role="alert">
          {loadError}
        </div>
      )}
      {saveError && (
        <div className={styles.errBox} role="alert">
          {saveError}
        </div>
      )}
      {saveNotice && <div className={styles.notice}>{saveNotice}</div>}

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

      {/* Full-width KuruMai Editor: one real timeline, one playfield, manual + AI editing */}
      <section className={styles.editorShell} aria-label="KuruMai Chart Editor">
        {activeProposal && (
          <div className={styles.previewBanner}>
            <span>
              Previewing #{activeProposal.rank} · {activeProposal.label}
            </span>
            <button type="button" className={styles.toolBtn} onClick={revertToOriginal}>
              Original
            </button>
            <button
              type="button"
              className={`${ui.pill} ${ui.pillLight} ${ui.pillSm}`}
              onClick={() => applyProposal(activeProposal)}
            >
              Apply
            </button>
          </div>
        )}
        <iframe
          ref={iframeRef}
          src="/kurumai/embed.html?mode=editor&lang=en&controlsStyle=docked"
          className={styles.iframe}
          title="KuruMai Region Studio"
          allow="autoplay; fullscreen"
        />
        {!editorLoaded && <div className={styles.iframeLoading}>Loading KuruMai editor…</div>}
      </section>

      {/* Cursor-style AI Region Rewrite Command Dock */}
      <section className={styles.commandDock} aria-label="Sonata 4.1 AI region rewrite">
        <div className={styles.dockHead}>
          <div className={styles.targetInfo}>
            <span className={styles.sourcePill} data-locked={activeRegion.mode !== "playhead"}>
              {sourceLabel}
            </span>
            <span className={styles.rangeLabel}>
              Bars {barStart + 1}–{barEnd}
            </span>
            <span className={styles.rangeDetail}>
              {fmtTime(regionTiming.startSec)} – {fmtTime(regionTiming.endSec)} · {barEnd - barStart} bars
              {timeline ? ` · ${regionTiming.taps} tap / ${regionTiming.slides} slide` : ""}
            </span>
          </div>

          <div className={styles.dockControls}>
            {activeRegion.mode === "playhead" && (
              <div className={styles.spanSeg} role="group" aria-label="Default bar span">
                {([4, 8, 16, 32, "all"] as const).map((n) => (
                  <button
                    key={String(n)}
                    type="button"
                    className={styles.spanBtn}
                    data-active={playheadSpan === n}
                    onClick={() => setPlayheadSpan(n)}
                  >
                    {n === "all" ? "All" : `${n}b`}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              className={styles.toolBtn}
              data-active={Boolean(markedRange?.settingEnd)}
              onClick={handleMarkStart}
              disabled={!timeline}
              title="Pin region start to KuruMai playhead"
            >
              Set start
            </button>
            <button
              type="button"
              className={styles.toolBtn}
              onClick={handleMarkEnd}
              disabled={!timeline}
              title="Pin region end to KuruMai playhead"
            >
              Set end
            </button>
            {markedRange && (
              <button type="button" className={styles.toolBtn} onClick={() => setMarkedRange(null)}>
                Clear
              </button>
            )}
            <button
              type="button"
              className={styles.toolBtn}
              data-active={loopRegion}
              onClick={() => setLoopRegion((v) => !v)}
              title="Loop selected bars inside KuruMai"
            >
              Loop
            </button>
          </div>
        </div>

        <form
          className={styles.promptRow}
          onSubmit={(e) => {
            e.preventDefault();
            void runRewrite();
          }}
        >
          <input
            type="text"
            className={styles.promptInput}
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              setActivePreset(null);
            }}
            placeholder={`Box-select notes in KuruMai or scroll playhead, then describe rewrite for Bars ${barStart + 1}–${barEnd}…`}
          />
          <div className={styles.promptActions}>
            <button
              type="button"
              className={styles.toolBtn}
              data-active={keepSlides}
              onClick={() => setKeepSlides((v) => !v)}
              title="Lock existing slides and rewrite tap/hold/touch patterns only"
            >
              Keep slides
            </button>
            <button
              type="button"
              className={styles.toolBtn}
              data-active={showTuning}
              onClick={() => setShowTuning((v) => !v)}
            >
              Tuning
            </button>
            <button
              type="submit"
              className={`${ui.pill} ${ui.pillLight}`}
              disabled={rewriting || !workingMaidata}
              aria-busy={rewriting || undefined}
            >
              {rewriting ? "Rewriting…" : "Rewrite"}
            </button>
          </div>
        </form>

        <div className={styles.presetsRow}>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className={styles.presetChip}
              data-on={activePreset === p.label}
              onClick={() => applyPreset(p)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {showTuning && (
          <div className={styles.sliderGrid}>
            <label className={styles.sliderItem}>
              <span className={styles.sliderHead}>
                <span>Tap density</span>
                <span className="num">{densityBias.toFixed(2)}</span>
              </span>
              <input
                type="range"
                className={styles.rangeInput}
                min={-1.5}
                max={1.5}
                step={0.05}
                value={densityBias}
                onChange={(e) => setDensityBias(Number(e.target.value))}
              />
            </label>
            <label className={styles.sliderItem}>
              <span className={styles.sliderHead}>
                <span>Slide bias</span>
                <span className="num">{slideBias.toFixed(2)}</span>
              </span>
              <input
                type="range"
                className={styles.rangeInput}
                min={-4.0}
                max={1.5}
                step={0.1}
                value={slideBias}
                onChange={(e) => setSlideBias(Number(e.target.value))}
              />
            </label>
            <label className={styles.sliderItem}>
              <span className={styles.sliderHead}>
                <span>Touch bias</span>
                <span className="num">{touchBias.toFixed(2)}</span>
              </span>
              <input
                type="range"
                className={styles.rangeInput}
                min={-2.5}
                max={1.8}
                step={0.1}
                value={touchBias}
                onChange={(e) => setTouchBias(Number(e.target.value))}
              />
            </label>
            <label className={styles.sliderItem}>
              <span className={styles.sliderHead}>
                <span>Level delta</span>
                <span className="num">{levelDelta >= 0 ? `+${levelDelta.toFixed(1)}` : levelDelta.toFixed(1)}</span>
              </span>
              <input
                type="range"
                className={styles.rangeInput}
                min={-2.0}
                max={2.0}
                step={0.1}
                value={levelDelta}
                onChange={(e) => setLevelDelta(Number(e.target.value))}
              />
            </label>
            <label className={styles.sliderItem}>
              <span className={styles.sliderHead}>
                <span>Temperature</span>
                <span className="num">{temperature.toFixed(2)}</span>
              </span>
              <input
                type="range"
                className={styles.rangeInput}
                min={0.82}
                max={1.2}
                step={0.02}
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
              />
            </label>
          </div>
        )}

        {rewriteError && (
          <div className={styles.errBox} role="alert">
            {rewriteError}
          </div>
        )}

        {rewriteResult && (
          <div className={styles.resultsWrap}>
            <div className={styles.resultsMeta}>
              <span className="num">
                Original Bars {rewriteResult.bar_start + 1}–{rewriteResult.bar_end}: {rewriteResult.original.taps} tap ·{" "}
                {rewriteResult.original.slides} slide · {rewriteResult.original.notes} total
              </span>
              <span className="num">
                Lv {rewriteResult.base_level.toFixed(1)} → {rewriteResult.effective_level.toFixed(1)} ·{" "}
                {rewriteResult.elapsed_sec}s
              </span>
            </div>

            <div className={styles.proposalGrid}>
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
                          ? `${prop.stitch_audit.infeasible} inf · ${prop.stitch_audit.overload} ovl`
                          : `0 inf · awk ${prop.stitch_audit.awkward_mean.toFixed(2)}`}
                      </span>
                    </div>

                    <div className={styles.metricRow}>
                      <span>
                        Tap {prop.region_metrics.taps}
                        {prop.delta.taps !== 0 && (
                          <span className={styles.deltaMuted}>({fmtDelta(prop.delta.taps)})</span>
                        )}
                      </span>
                      <span>
                        Slide {prop.region_metrics.slides}
                        {prop.delta.slides !== 0 && (
                          <span className={styles.deltaMuted}>({fmtDelta(prop.delta.slides)})</span>
                        )}
                      </span>
                      <span>
                        Total {prop.region_metrics.notes}
                        {prop.delta.notes !== 0 && (
                          <span className={styles.deltaMuted}>({fmtDelta(prop.delta.notes)})</span>
                        )}
                      </span>
                    </div>

                    <div className={styles.proposalActions}>
                      <button
                        type="button"
                        className={styles.toolBtn}
                        data-active={isPreviewing}
                        onClick={() => previewProposal(prop)}
                      >
                        <PlayIcon size={12} /> {isPreviewing ? "Replay" : "Preview"}
                      </button>
                      <button
                        type="button"
                        className={`${ui.pill} ${ui.pillLight} ${ui.pillSm}`}
                        onClick={() => applyProposal(prop)}
                      >
                        <CheckIcon size={13} /> Apply
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
