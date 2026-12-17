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

function fmtTimeShort(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const rem = s - m * 60;
  return `${m}:${rem < 10 ? "0" : ""}${rem}`;
}

function fmtDelta(v: number): string {
  if (v === 0) return "";
  return v > 0 ? `+${v}` : `${v}`;
}

/** Extract evenly-spaced lightweight thumbnails from a PV video for the IG-style filmstrip. */
async function extractVideoThumbnails(videoUrl: string, count = 14, signal?: AbortSignal): Promise<string[]> {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = videoUrl;

    const cleanup = () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    };

    const fail = () => {
      cleanup();
      resolve([]);
    };

    if (signal?.aborted) {
      fail();
      return;
    }
    signal?.addEventListener("abort", fail, { once: true });

    video.onerror = fail;
    video.onloadedmetadata = async () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (!dur || !video.videoWidth || !video.videoHeight) {
        fail();
        return;
      }
      const canvas = document.createElement("canvas");
      const h = 84;
      const w = Math.max(64, Math.min(180, Math.round((video.videoWidth / video.videoHeight) * h)));
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        fail();
        return;
      }

      const frames: string[] = [];
      for (let i = 0; i < count; i++) {
        if (signal?.aborted) {
          fail();
          return;
        }
        const t = ((i + 0.5) / count) * dur;
        const ok = await new Promise<boolean>((res) => {
          const onSeeked = () => {
            video.removeEventListener("error", onErr);
            res(true);
          };
          const onErr = () => {
            video.removeEventListener("seeked", onSeeked);
            res(false);
          };
          video.addEventListener("seeked", onSeeked, { once: true });
          video.addEventListener("error", onErr, { once: true });
          try {
            video.currentTime = Math.min(dur - 0.05, Math.max(0, t));
          } catch {
            res(false);
          }
        });
        if (!ok) continue;
        try {
          ctx.drawImage(video, 0, 0, w, h);
          frames.push(canvas.toDataURL("image/jpeg", 0.62));
        } catch {
          // skip tainted frame
        }
      }
      cleanup();
      resolve(frames);
    };
  });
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
  { label: "Keep slides", prompt: "Keep slides, rewrite tap pattern", density_bias: 0.25, slide_bias: 0, keep_slides: true },
  { label: "Higher density", prompt: "Harder, denser phrasing", density_bias: 0.55, level_delta: 0.8, keep_slides: false },
  { label: "Lighter phrasing", prompt: "Lighter and sparser notes", density_bias: -0.55, level_delta: -0.6, keep_slides: false },
];

const TAG_LABELS: Record<string, string> = {
  "鎖定原滑星": "Slide-lock",
  "極少／無滑星": "No slides",
  "減少滑星": "Fewer slides",
  "增加滑星": "More slides",
  "密集 Tap": "Dense taps",
  "降低密度": "Lighter density",
  "拉高定數": "Higher level",
  "減少 Touch": "Fewer touches",
  "增加 Touch": "More touches",
  "減少連打": "Less jacking",
  "更高變化度": "Higher variety",
};

type DragMode = "move" | "trim-left" | "trim-right" | "scrub";

export function RegionStudio({ chart }: { chart: ChartObject }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const scrollShellRef = useRef<HTMLDivElement>(null);
  const trackCanvasRef = useRef<HTMLDivElement>(null);

  const [slot, setSlot] = useState<number>(() => initialSlotFor(chart));
  const [zipData, setZipData] = useState<ExtractedChartZip | null>(null);
  const [workingMaidata, setWorkingMaidata] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<OriginChartTimeline | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Media for filmstrip backdrop + player
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [videoFrames, setVideoFrames] = useState<string[]>([]);
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [pendingVideoFile, setPendingVideoFile] = useState<File | null>(null);
  const [hasVideo, setHasVideo] = useState(false);
  const [dirtyMaidata, setDirtyMaidata] = useState(false);

  // Player bridge state
  const [playerReady, setPlayerReady] = useState(false);
  const [chartLoaded, setChartLoaded] = useState(false);
  const [playheadSec, setPlayheadSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [syncFromPlayer, setSyncFromPlayer] = useState(true);
  const [loopRegion, setLoopRegion] = useState(false);
  const [markingInBar, setMarkingInBar] = useState<number | null>(null);
  const sentInitialRef = useRef(false);
  const lastLoopSeekAtRef = useRef(0);

  // Trimmer selection [barStart, barEnd) & zoom
  const [barStart, setBarStart] = useState(8);
  const [barEnd, setBarEnd] = useState(12);
  const [zoom, setZoom] = useState<1 | 2 | 3>(2);
  const [activeDrag, setActiveDrag] = useState<DragMode | null>(null);

  // Refs to avoid stale closures inside the 80ms postMessage listener
  const timelineRef = useRef<OriginChartTimeline | null>(null);
  const barStartRef = useRef(barStart);
  const barEndRef = useRef(barEnd);
  const syncFromPlayerRef = useRef(syncFromPlayer);
  const loopRegionRef = useRef(loopRegion);
  const markingInBarRef = useRef<number | null>(markingInBar);
  useEffect(() => {
    timelineRef.current = timeline;
  }, [timeline]);
  useEffect(() => {
    barStartRef.current = barStart;
    barEndRef.current = barEnd;
  }, [barStart, barEnd]);
  useEffect(() => {
    syncFromPlayerRef.current = syncFromPlayer;
  }, [syncFromPlayer]);
  useEffect(() => {
    loopRegionRef.current = loopRegion;
  }, [loopRegion]);
  useEffect(() => {
    markingInBarRef.current = markingInBar;
  }, [markingInBar]);

  const dragRef = useRef<{
    mode: DragMode;
    startX: number;
    origStart: number;
    origEnd: number;
    trackWidth: number;
    trackLeft: number;
    moved: boolean;
  } | null>(null);

  // Rewrite controls
  const [prompt, setPrompt] = useState("");
  const [activePresetLabel, setActivePresetLabel] = useState<string | null>(null);
  const [showKnobs, setShowKnobs] = useState(false);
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

  const barIndexAtTime = useCallback((tl: OriginChartTimeline, sec: number): number => {
    const bars = tl.bars;
    if (!bars.length) return 0;
    if (sec <= bars[0].start_sec) return 0;
    for (let i = 0; i < bars.length; i++) {
      if (sec < bars[i].end_sec) return i;
    }
    return bars.length - 1;
  }, []);

  const ensureFractionVisible = useCallback((frac: number, smooth = false) => {
    const shell = scrollShellRef.current;
    const canvas = trackCanvasRef.current;
    if (!shell || !canvas) return;
    const x = frac * canvas.scrollWidth;
    const pad = Math.min(120, shell.clientWidth * 0.2);
    if (x < shell.scrollLeft + pad || x > shell.scrollLeft + shell.clientWidth - pad) {
      const target = Math.max(0, x - shell.clientWidth * 0.45);
      shell.scrollTo({ left: target, behavior: smooth ? "smooth" : "auto" });
    }
  }, []);

  // Listen to Web mai Chart X iframe messages (bidirectional sync: player -> timeline + loop)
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
      } else if (msg.type === "mpr-playback") {
        const rawTime =
          typeof msg.currentTime === "number"
            ? msg.currentTime
            : typeof msg.time === "number"
              ? msg.time
              : null;
        if (typeof msg.playing === "boolean") {
          setIsPlaying(msg.playing);
        }
        if (rawTime === null) return;
        const draggingScrub = dragRef.current?.mode === "scrub";
        if (!draggingScrub) {
          setPlayheadSec(rawTime);
        }

        const tl = timelineRef.current;
        if (!tl || !tl.bars.length) return;

        // Keep top timeline scrolled smoothly to follow playhead
        if (!dragRef.current && tl.duration_sec > 0 && (msg.playing || msg.scrubbed)) {
          ensureFractionVisible(rawTime / tl.duration_sec, Boolean(msg.scrubbed));
        }

        // Player scrub / playback -> sync selection bracket on top timeline!
        if (!dragRef.current) {
          const inBar = markingInBarRef.current;
          if (inBar !== null && (msg.scrubbed || msg.playing)) {
            const bIdx = barIndexAtTime(tl, rawTime);
            const nextEnd = Math.max(inBar + 1, Math.min(tl.total_bars, Math.min(inBar + 12, bIdx + 1)));
            setBarStart(inBar);
            setBarEnd(nextEnd);
          } else if (msg.scrubbed && syncFromPlayerRef.current) {
            const bIdx = barIndexAtTime(tl, rawTime);
            const total = tl.total_bars;
            const span = Math.max(1, Math.min(12, barEndRef.current - barStartRef.current));
            const nextStart = Math.max(0, Math.min(total - span, bIdx));
            setBarStart(nextStart);
            setBarEnd(nextStart + span);
          }
        }

        // Optional Loop Selection during playback
        if (msg.playing && loopRegionRef.current && !msg.scrubbed && !dragRef.current) {
          const bS = Math.max(0, Math.min(tl.bars.length - 1, barStartRef.current));
          const bE = Math.max(bS + 1, Math.min(tl.bars.length, barEndRef.current));
          const endSec = tl.bars[bE - 1].end_sec;
          const now = Date.now();
          if (rawTime >= endSec - 0.04 && rawTime <= endSec + 1.5 && now - lastLoopSeekAtRef.current > 450) {
            lastLoopSeekAtRef.current = now;
            const prevBar = bS > 0 ? tl.bars[bS - 1] : tl.bars[bS];
            const loopStart = bS > 0 ? prevBar.start_sec : Math.max(0, prevBar.start_sec - 0.8);
            iframeRef.current?.contentWindow?.postMessage(
              { type: "mpr-seek", timeSec: loopStart, autoplay: true },
              window.location.origin,
            );
          }
        }
      } else if (msg.type === "mpr-chart-error" && typeof msg.message === "string") {
        setLoadError(msg.message);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [barIndexAtTime, ensureFractionVisible]);

  const scrollBracketIntoView = useCallback((startBar: number, endBar: number, total: number) => {
    const shell = scrollShellRef.current;
    const canvas = trackCanvasRef.current;
    if (!shell || !canvas || total <= 0) return;
    const midFrac = (startBar + endBar) / 2 / total;
    const targetLeft = midFrac * canvas.scrollWidth - shell.clientWidth / 2;
    shell.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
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
        const start = Math.min(
          Math.max(0, Math.floor((data.total_bars * 0.25) / 4) * 4),
          Math.max(0, data.total_bars - 4),
        );
        const end = Math.min(data.total_bars, start + 4);
        setBarStart(start);
        setBarEnd(end);
        setZoom(data.total_bars > 64 ? 2 : 1);
        requestAnimationFrame(() => scrollBracketIntoView(start, end, data.total_bars));
      }
      return data;
    },
    [chart.id, scrollBracketIntoView],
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
          const vBlob = new Blob([extracted.videoBuffer], { type: extracted.videoMime || "video/mp4" });
          const vUrl = URL.createObjectURL(vBlob);
          extractVideoThumbnails(vUrl, 16, controller.signal).then((frames) => {
            URL.revokeObjectURL(vUrl);
            if (!controller.signal.aborted && frames.length) setVideoFrames(frames);
          });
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

  const leadInSecFor = useCallback(
    (bStart: number) => {
      if (!timeline || !timeline.bars.length) return 0;
      const b0 = timeline.bars[Math.min(bStart, timeline.bars.length - 1)];
      const prev = bStart > 0 ? timeline.bars[bStart - 1] : null;
      return prev ? prev.start_sec : Math.max(0, b0.start_sec - 1.2);
    },
    [timeline],
  );

  const selectionLeadInSec = useMemo(() => leadInSecFor(barStart), [leadInSecFor, barStart]);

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
      setPlayheadSec(Math.max(0, sec));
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

  // Cover art / PV video pickers inside Studio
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
    const vUrl = URL.createObjectURL(new Blob([buf], { type: mime }));
    extractVideoThumbnails(vUrl, 16).then((frames) => {
      URL.revokeObjectURL(vUrl);
      if (frames.length) setVideoFrames(frames);
    });
    const win = iframeRef.current?.contentWindow;
    if (win && playerReady) {
      const copy = buf.slice(0);
      win.postMessage({ type: "mpr-set-media", videoBuffer: copy, videoMime: mime }, window.location.origin, [copy]);
    }
  }

  // ---------------------------------------------------------------- IG-style Trimmer pointer physics
  const totalBars = timeline?.total_bars ?? 1;
  const maxBarNotes = useMemo(() => {
    if (!timeline?.bars.length) return 1;
    return Math.max(4, ...timeline.bars.map((b) => b.notes));
  }, [timeline]);

  // Generous horizontal filmstrip width when zoomed so handles are tactile even on 120+ bar songs
  const trackMinWidthPx = useMemo(() => {
    if (zoom === 1) return 0; // fit 100%
    const pxPerBar = zoom === 2 ? 15 : 26;
    return Math.max(760, totalBars * pxPerBar);
  }, [zoom, totalBars]);

  function startTrimmerDrag(e: React.PointerEvent<HTMLElement>, mode: DragMode) {
    e.stopPropagation();
    const canvas = trackCanvasRef.current;
    if (!canvas || !timeline) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    setActiveDrag(mode);
    if (mode !== "scrub") setMarkingInBar(null);
    dragRef.current = {
      mode,
      startX: e.clientX,
      origStart: barStart,
      origEnd: barEnd,
      trackWidth: rect.width,
      trackLeft: rect.left,
      moved: false,
    };

    if (mode === "scrub") {
      const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const sec = frac * timeline.duration_sec;
      setPlayheadSec(sec);
    }
  }

  function onTrimmerPointerMove(e: React.PointerEvent<HTMLElement>) {
    const d = dragRef.current;
    if (!d || !timeline) return;

    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 2) d.moved = true;

    if (d.mode === "scrub") {
      const frac = Math.max(0, Math.min(1, (e.clientX - d.trackLeft) / d.trackWidth));
      setPlayheadSec(frac * timeline.duration_sec);
      return;
    }

    const deltaBars = Math.round((dx / d.trackWidth) * totalBars);
    if (d.mode === "move") {
      const span = d.origEnd - d.origStart;
      const nextStart = Math.max(0, Math.min(totalBars - span, d.origStart + deltaBars));
      setBarStart(nextStart);
      setBarEnd(nextStart + span);
    } else if (d.mode === "trim-left") {
      const minStart = Math.max(0, d.origEnd - 12);
      const maxStart = d.origEnd - 1;
      const nextStart = Math.max(minStart, Math.min(maxStart, d.origStart + deltaBars));
      setBarStart(nextStart);
    } else if (d.mode === "trim-right") {
      const minEnd = d.origStart + 1;
      const maxEnd = Math.min(totalBars, d.origStart + 12);
      const nextEnd = Math.max(minEnd, Math.min(maxEnd, d.origEnd + deltaBars));
      setBarEnd(nextEnd);
    }
  }

  function onTrimmerPointerUp(e: React.PointerEvent<HTMLElement>) {
    const d = dragRef.current;
    if (!d || !timeline) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setActiveDrag(null);

    if (d.mode === "scrub") {
      const frac = Math.max(0, Math.min(1, (e.clientX - d.trackLeft) / d.trackWidth));
      seekPlayer(frac * timeline.duration_sec, false);
    } else if (d.moved) {
      // Sync player smoothly to 1-bar lead-in after repositioning/trimming the clip
      seekPlayer(leadInSecFor(barStart), false);
    }
  }

  const currentPlayerBar = useMemo(() => {
    if (!timeline?.bars.length) return 0;
    return barIndexAtTime(timeline, playheadSec);
  }, [timeline, playheadSec, barIndexAtTime]);

  function handleMarkStart() {
    if (!timeline) return;
    const b = Math.max(0, Math.min(totalBars - 1, currentPlayerBar));
    const span = Math.max(1, Math.min(12, barEnd - barStart));
    const nextEnd = Math.min(totalBars, Math.max(b + 1, b + span));
    setBarStart(b);
    setBarEnd(nextEnd);
    setMarkingInBar(b);
    scrollBracketIntoView(b, nextEnd, totalBars);
  }

  function handleMarkEnd() {
    if (!timeline) return;
    const targetEnd = Math.max(1, Math.min(totalBars, currentPlayerBar + 1));
    const baseStart = markingInBar !== null ? markingInBar : barStart;
    if (targetEnd <= baseStart) {
      const nextStart = Math.max(0, targetEnd - 4);
      setBarStart(nextStart);
      setBarEnd(targetEnd);
      scrollBracketIntoView(nextStart, targetEnd, totalBars);
    } else {
      const clampedStart = Math.max(baseStart, targetEnd - 12);
      setBarStart(clampedStart);
      setBarEnd(targetEnd);
      scrollBracketIntoView(clampedStart, targetEnd, totalBars);
    }
    setMarkingInBar(null);
  }

  function handleSelectHere() {
    if (!timeline) return;
    const span = Math.max(2, Math.min(12, barEnd - barStart));
    const nextStart = Math.max(0, Math.min(totalBars - span, currentPlayerBar));
    const nextEnd = Math.min(totalBars, nextStart + span);
    setBarStart(nextStart);
    setBarEnd(nextEnd);
    setMarkingInBar(null);
    scrollBracketIntoView(nextStart, nextEnd, totalBars);
  }

  // Click anywhere outside the bracket on the filmstrip -> slide bracket smoothly there
  function onStripBackgroundClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!timeline || !trackCanvasRef.current) return;
    const rect = trackCanvasRef.current.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clickedBar = Math.min(totalBars - 1, Math.max(0, Math.floor(frac * totalBars)));
    const span = Math.max(2, Math.min(12, barEnd - barStart));
    const nextStart = Math.max(0, Math.min(totalBars - span, Math.floor(clickedBar / 4) * 4));
    const nextEnd = Math.min(totalBars, nextStart + span);
    setBarStart(nextStart);
    setBarEnd(nextEnd);
    setMarkingInBar(null);
    seekPlayer(leadInSecFor(nextStart), false);
  }

  function applyPreset(p: PresetItem) {
    setActivePresetLabel(p.label);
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
  const selRightPct = (barEnd / Math.max(1, totalBars)) * 100;
  const selWidthPct = Math.max(0.5, selRightPct - selLeftPct);
  const playheadPct =
    timeline && timeline.duration_sec > 0
      ? Math.max(0, Math.min(100, (playheadSec / timeline.duration_sec) * 100))
      : 0;

  // Build ruler ticks every 2 or 4 bars depending on zoom
  const rulerTicks = useMemo(() => {
    if (!timeline?.bars.length) return [];
    const minorStep = zoom === 1 && totalBars > 80 ? 4 : 2;
    const majorStep = zoom === 1 && totalBars > 80 ? 16 : 8;
    const items: { bar: number; pct: number; major: boolean; label: string }[] = [];
    for (let b = 0; b < totalBars; b += minorStep) {
      const major = b % majorStep === 0;
      items.push({
        bar: b,
        pct: (b / totalBars) * 100,
        major,
        label: major ? `${fmtTimeShort(timeline.bars[b].start_sec)}` : "",
      });
    }
    return items;
  }, [timeline, totalBars, zoom]);

  const hasVisualMedia = videoFrames.length > 0 || Boolean(coverUrl);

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
            <span className={styles.metaTag}>Region Studio · {modelDisplayName(chart.model)}</span>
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

      {/* IG-Style Filmstrip & Cover-Art Trimmer */}
      <section className={styles.trimmerPanel} aria-label="Region timeline trimmer">
        <div className={styles.trimmerHead}>
          <div className={styles.trimmerReadout}>
            <span className={`${styles.rangePrimary} num`}>
              Bars {barStart + 1}–{barEnd}
            </span>
            <span className={`${styles.rangeSecondary} num`}>
              {fmtTime(selectionTiming.startSec)} – {fmtTime(selectionTiming.endSec)} · {barEnd - barStart} bars
            </span>
            {timeline && (
              <span className={`${styles.rangeStat} num`}>
                {timeline.bpm} BPM · {selectionTiming.taps} tap / {selectionTiming.slides} slide
              </span>
            )}
          </div>

          <div className={styles.trimmerTools}>
            <button
              type="button"
              className={styles.toolBtn}
              onClick={() => seekPlayer(selectionLeadInSec, true)}
              disabled={!chartLoaded}
            >
              <PlayIcon size={12} /> Play
            </button>

            <button
              type="button"
              className={styles.toolBtn}
              data-active={loopRegion}
              onClick={() => setLoopRegion((v) => !v)}
              title="Loop selected bars during playback"
            >
              Loop
            </button>

            <button
              type="button"
              className={styles.toolBtn}
              data-active={syncFromPlayer}
              onClick={() => setSyncFromPlayer((v) => !v)}
              title="Automatically move selection when scrubbing the player below"
            >
              Sync scrub
            </button>

            <div className={styles.zoomSeg} role="group" aria-label="Timeline zoom">
              {([1, 2, 3] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  className={styles.zoomBtn}
                  data-active={zoom === z}
                  onClick={() => {
                    setZoom(z);
                    requestAnimationFrame(() => scrollBracketIntoView(barStart, barEnd, totalBars));
                  }}
                >
                  {z === 1 ? "Fit" : `${z}×`}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={styles.toolBtn}
              data-active={Boolean(coverUrl)}
              onClick={() => coverInputRef.current?.click()}
            >
              <UploadIcon size={12} /> {coverUrl ? "Cover" : "+ Cover"}
            </button>

            <button
              type="button"
              className={styles.toolBtn}
              data-active={hasVideo}
              onClick={() => videoInputRef.current?.click()}
            >
              <UploadIcon size={12} /> {hasVideo ? "Video" : "+ PV"}
            </button>
          </div>
        </div>

        <div ref={scrollShellRef} className={styles.scrollShell}>
          <div
            ref={trackCanvasRef}
            className={styles.trackCanvas}
            style={{ width: trackMinWidthPx ? `${trackMinWidthPx}px` : "100%" }}
          >
            {/* Ruler (scrub playhead) */}
            <div
              className={styles.ruler}
              onPointerDown={(e) => startTrimmerDrag(e, "scrub")}
              onPointerMove={onTrimmerPointerMove}
              onPointerUp={onTrimmerPointerUp}
              onPointerCancel={onTrimmerPointerUp}
              title="Drag ruler to scrub playhead"
            >
              {rulerTicks.map((t) => (
                <div key={t.bar} style={{ position: "absolute", left: `${t.pct}%`, top: 0, bottom: 0 }}>
                  {t.label && <span className={styles.rulerLabel}>{t.label}</span>}
                  <span className={styles.rulerTick} data-major={t.major} />
                </div>
              ))}
            </div>

            {/* Filmstrip / Cover-Art Track + Trimmer Bracket */}
            <div className={styles.stripFrame}>
              <div className={styles.stripClip} onClick={onStripBackgroundClick}>
                {videoFrames.length > 0 ? (
                  <>
                    <div className={styles.videoFrames}>
                      {videoFrames.map((src, i) => (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img key={i} src={src} alt="" className={styles.videoFrameImg} draggable={false} />
                      ))}
                    </div>
                    <div className={styles.coverStripScrim} />
                  </>
                ) : coverUrl ? (
                  <>
                    <div
                      className={styles.coverStrip}
                      style={{ backgroundImage: `url(${coverUrl})` }}
                    />
                    <div className={styles.coverStripScrim} />
                  </>
                ) : null}

                {/* Subtle monochrome density silhouette */}
                <div className={styles.waveLayer} data-has-media={hasVisualMedia}>
                  {(timeline?.bars ?? []).map((b) => {
                    const pct = Math.max(4, Math.min(100, Math.round((b.notes / maxBarNotes) * 100)));
                    return (
                      <div key={b.bar} className={styles.waveBar}>
                        {b.slides > 0 && <span className={styles.waveSlideDot} />}
                        <span className={styles.waveStem} style={{ height: `${pct}%` }} />
                      </div>
                    );
                  })}
                </div>

                {/* Unselected dimmed curtains */}
                <div className={styles.curtainLeft} style={{ width: `${selLeftPct}%` }} />
                <div className={styles.curtainRight} style={{ width: `${Math.max(0, 100 - selRightPct)}%` }} />
              </div>

              {/* Tactile IG-style Trimmer Bracket */}
              <div
                className={styles.bracket}
                data-dragging={activeDrag !== null}
                style={{ left: `${selLeftPct}%`, width: `${selWidthPct}%` }}
                onPointerDown={(e) => startTrimmerDrag(e, "move")}
                onPointerMove={onTrimmerPointerMove}
                onPointerUp={onTrimmerPointerUp}
                onPointerCancel={onTrimmerPointerUp}
                title="Drag bracket to move region, or drag left/right handles to trim"
              >
                <div className={styles.bracketInner} />
                <div
                  className={styles.handleLeft}
                  onPointerDown={(e) => startTrimmerDrag(e, "trim-left")}
                  onPointerMove={onTrimmerPointerMove}
                  onPointerUp={onTrimmerPointerUp}
                  onPointerCancel={onTrimmerPointerUp}
                  role="slider"
                  aria-label="Trim region start"
                  aria-valuemin={1}
                  aria-valuemax={barEnd}
                  aria-valuenow={barStart + 1}
                  tabIndex={0}
                >
                  <span className={styles.handleGrip} />
                </div>
                <div
                  className={styles.handleRight}
                  onPointerDown={(e) => startTrimmerDrag(e, "trim-right")}
                  onPointerMove={onTrimmerPointerMove}
                  onPointerUp={onTrimmerPointerUp}
                  onPointerCancel={onTrimmerPointerUp}
                  role="slider"
                  aria-label="Trim region end"
                  aria-valuemin={barStart + 1}
                  aria-valuemax={totalBars}
                  aria-valuenow={barEnd}
                  tabIndex={0}
                >
                  <span className={styles.handleGrip} />
                </div>
              </div>
            </div>

            {/* Playhead needle */}
            {timeline && timeline.duration_sec > 0 && (
              <div className={styles.playheadLine} style={{ left: `${playheadPct}%` }}>
                <span className={styles.playheadCap} />
              </div>
            )}
          </div>
        </div>

        <div className={styles.dragHint}>
          <span>
            {markingInBar !== null
              ? `Start set at Bar ${markingInBar + 1} — scrub the player below and click Set end`
              : "Scrub the player below to move selection automatically, or drag the bracket / handles above"}
          </span>
          {timeline && (
            <span className="num">
              Bar {currentPlayerBar + 1} · {fmtTime(playheadSec)} / {fmtTime(timeline.duration_sec)}
              {isPlaying ? " · Playing" : ""}
            </span>
          )}
        </div>
      </section>

      {/* Main Split Workspace */}
      <div className={styles.workspace}>
        {/* Left: Live Web mai Chart X Player */}
        <section className={styles.playerPanel} aria-label="Live chart player">
          <div className={styles.playerBanner}>
            <span className={styles.playerStatus} data-preview={Boolean(activeProposal)}>
              {activeProposal
                ? `Previewing #${activeProposal.rank} · ${activeProposal.label}`
                : `Player · Bar ${currentPlayerBar + 1} (${fmtTime(playheadSec)})`}
            </span>
            <div className={styles.proposalActions}>
              <button
                type="button"
                className={styles.toolBtn}
                data-active={markingInBar !== null}
                onClick={handleMarkStart}
                disabled={!timeline}
                title="Set region start to player's current bar"
              >
                Set start
              </button>
              <button
                type="button"
                className={styles.toolBtn}
                onClick={handleMarkEnd}
                disabled={!timeline}
                title="Set region end to player's current bar"
              >
                Set end
              </button>
              <button
                type="button"
                className={styles.toolBtn}
                onClick={handleSelectHere}
                disabled={!timeline}
                title="Snap current region window to player's position"
              >
                Select here
              </button>
              {activeProposal && (
                <>
                  <button type="button" className={styles.toolBtn} onClick={previewOriginal}>
                    Original
                  </button>
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillLight} ${ui.pillSm}`}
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
            {!chartLoaded && <div className={styles.iframeLoading}>Loading Web mai Chart X…</div>}
          </div>
        </section>

        {/* Right: AI Region Rewrite Controls & Proposals */}
        <section className={styles.rewritePanel} aria-label="Sonata 4.1 region rewrite controls">
          <div className={styles.panelHeading}>
            <h2>Region rewrite</h2>
            <span className={`${c.mono} ${c.faint}`}>
              Bars {barStart + 1}–{barEnd}
            </span>
          </div>

          <textarea
            className={styles.promptBox}
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              setActivePresetLabel(null);
            }}
            placeholder="Describe the change, e.g. denser taps with fewer slides, keep existing slides, or raise density..."
          />

          <div className={styles.presets}>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={styles.presetChip}
                data-on={activePresetLabel === p.label}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={keepSlides}
            data-on={keepSlides}
            className={styles.switchRow}
            onClick={() => {
              setKeepSlides((v) => !v);
              setActivePresetLabel(null);
            }}
          >
            <span className={styles.switchText}>
              <span className={styles.switchTitle}>Keep existing slides</span>
              <span className={styles.switchSub}>Lock current slide paths and rewrite tap, hold, and touch notes only</span>
            </span>
            <span className={styles.switchTrack} data-on={keepSlides} aria-hidden="true">
              <span className={styles.switchThumb} />
            </span>
          </button>

          <button
            type="button"
            className={styles.knobsToggle}
            aria-expanded={showKnobs}
            onClick={() => setShowKnobs((v) => !v)}
          >
            <span>Fine-tune parameters</span>
            <span className={styles.knobsToggleMeta}>{showKnobs ? "Hide" : "Show"}</span>
          </button>

          {showKnobs && (
            <div className={styles.sliderGrid}>
              <label className={styles.sliderItem}>
                <span className={styles.sliderHead}>
                  <span>Tap density bias</span>
                  <span className="num">{densityBias.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  className={styles.rangeInput}
                  min={-1.5}
                  max={1.5}
                  step={0.05}
                  value={densityBias}
                  onChange={(e) => {
                    setDensityBias(Number(e.target.value));
                    setActivePresetLabel(null);
                  }}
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
                  onChange={(e) => {
                    setSlideBias(Number(e.target.value));
                    setActivePresetLabel(null);
                  }}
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
                  onChange={(e) => {
                    setTouchBias(Number(e.target.value));
                    setActivePresetLabel(null);
                  }}
                />
              </label>

              <label className={styles.sliderItem}>
                <span className={styles.sliderHead}>
                  <span>Region level delta</span>
                  <span className="num">{levelDelta >= 0 ? `+${levelDelta.toFixed(1)}` : levelDelta.toFixed(1)}</span>
                </span>
                <input
                  type="range"
                  className={styles.rangeInput}
                  min={-2.0}
                  max={2.0}
                  step={0.1}
                  value={levelDelta}
                  onChange={(e) => {
                    setLevelDelta(Number(e.target.value));
                    setActivePresetLabel(null);
                  }}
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

          <button
            type="button"
            className={`${ui.pill} ${ui.pillLight} ${styles.proposeBtn}`}
            onClick={runRewrite}
            disabled={rewriting || !workingMaidata}
            aria-busy={rewriting || undefined}
          >
            {rewriting ? "Generating proposals & auditing stitch…" : "Generate 3 proposals"}
          </button>

          {rewriteError && (
            <div className={styles.errBox} role="alert">
              {rewriteError}
            </div>
          )}

          {rewriteResult && (
            <>
              <div className={styles.resultsMeta}>
                <span className="num">
                  Original: {rewriteResult.original.taps} tap · {rewriteResult.original.slides} slide ·{" "}
                  {rewriteResult.original.notes} total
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
                      {TAG_LABELS[tag] ?? tag}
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
                            ? `${prop.stitch_audit.infeasible} infeasible · ${prop.stitch_audit.overload} overload · ${prop.stitch_audit.strict_defects} defect`
                            : `0 infeasible · awk ${prop.stitch_audit.awkward_mean.toFixed(2)}`}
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
                        {prop.region_metrics.touches > 0 && <span>Touch {prop.region_metrics.touches}</span>}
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
            </>
          )}
        </section>
      </div>
    </div>
  );
}
