"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import ui from "@/app/ui.module.css";
import { ArtPanel } from "@/components/art/ArtPanel";
import c from "@/components/console/console.module.css";
import { ArrowRight, PlayIcon, RefreshIcon } from "@/components/console/Icons";
import { EmptyState } from "@/components/console/Page";
import { errorMessage } from "@/components/console/types";
import { formatUsd } from "@/lib/pricing";
import type { BlindClipAssignment, SubmitRlhfResult, UserRlhfStats } from "@/lib/rlhf";
import {
  assembleClipMaidata,
  estimateSimaiNoteCount,
  RLHF_REASON_OPTIONS,
} from "@/lib/rlhf-simai";
import styles from "./rlhf.module.css";

type ActiveSide = "left" | "right" | "custom";
type UiChoice = "left" | "right" | "tie" | "both_bad";
type UiEditMode = "none" | "edit_left" | "edit_right" | "rewrite";
type EditorSurface = "visual" | "simai";

type AuditResult = {
  ok: boolean;
  error: string | null;
  note_count?: number;
  audit?: {
    ok: boolean;
    error: string | null;
    note_count?: number;
    slide_count?: number;
    infeasible?: number;
    overload?: number;
    awkward_mean?: number;
    strict_defects?: number;
    warnings?: string[];
  } | null;
};

const EMPTY_TEMPLATE = (bpm: number) => `(${Math.round(bpm)}){4}\n1,2,3,4,\n5,6,7,8,\nE`;

export function RlhfArena({
  initialAssignment,
  initialStats,
  isAdmin,
}: {
  initialAssignment: BlindClipAssignment | null;
  initialStats: UserRlhfStats;
  isAdmin: boolean;
}) {
  const router = useRouter();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const visualIframeRef = useRef<HTMLIFrameElement>(null);
  const visualStudioRef = useRef<HTMLElement>(null);

  const [assignment, setAssignment] = useState<BlindClipAssignment | null>(initialAssignment);
  const [stats, setStats] = useState<UserRlhfStats>(initialStats);
  const [loadingNext, setLoadingNext] = useState(false);
  const [generatingLive, setGeneratingLive] = useState(!initialAssignment);
  const [genError, setGenError] = useState<string | null>(null);
  const autoGenStartedRef = useRef(false);

  // Player state
  const [playerReady, setPlayerReady] = useState(false);
  const [chartLoaded, setChartLoaded] = useState(false);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [activeSide, setActiveSide] = useState<ActiveSide>("left");
  const activeSideRef = useRef<ActiveSide>("left");
  const audioLoadedClipRef = useRef<string | null>(null);
  const audioBufRef = useRef<{ clipId: string; buffer: ArrayBuffer; mime: string } | null>(null);
  const [audioReadyClipId, setAudioReadyClipId] = useState<string | null>(null);

  // Embedded KuruMai visual editor state
  const [editorSurface, setEditorSurface] = useState<EditorSurface>("visual");
  const [visualReady, setVisualReady] = useState(false);
  const [visualLoaded, setVisualLoaded] = useState(false);
  const [visualError, setVisualError] = useState<string | null>(null);
  const visualLoadedKeyRef = useRef<string | null>(null);
  const editedSnippetRef = useRef<string>("");

  // Watch telemetry per blind side
  const [listenLeft, setListenLeft] = useState(0);
  const [listenRight, setListenRight] = useState(0);
  const lastPlaybackRef = useRef<{ playing: boolean; ts: number } | null>(null);

  // Feedback form state
  const [choice, setChoice] = useState<UiChoice | null>(null);
  const [reasons, setReasons] = useState<string[]>([]);
  const [editMode, setEditMode] = useState<UiEditMode>("none");
  const [editedSnippet, setEditedSnippet] = useState("");
  const [comment, setComment] = useState("");
  const [auditing, setAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reveal, setReveal] = useState<SubmitRlhfResult | null>(null);

  useEffect(() => {
    activeSideRef.current = activeSide;
  }, [activeSide]);

  // Listen to KuruMai preview & visual editor iframe messages.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (!msg || typeof msg !== "object") return;

      if (event.source === visualIframeRef.current?.contentWindow) {
        if (msg.type === "mpr-editor-ready") {
          setVisualReady(true);
        } else if (msg.type === "mpr-editor-loaded") {
          setVisualLoaded(true);
          setVisualError(null);
        } else if (msg.type === "mpr-editor-error") {
          setVisualError(typeof msg.message === "string" ? msg.message : "Could not load visual editor.");
        } else if (msg.type === "mpr-editor-changed" && typeof msg.snippet === "string") {
          if (msg.snippet !== editedSnippetRef.current) {
            editedSnippetRef.current = msg.snippet;
            setEditedSnippet(msg.snippet);
            setAuditResult(null);
          }
        }
        return;
      }

      if (event.source !== iframeRef.current?.contentWindow) return;

      if (msg.type === "mpr-player-ready") {
        setPlayerReady(true);
      } else if (msg.type === "mpr-chart-loaded" || msg.type === "mpr-maidata-updated") {
        setChartLoaded(true);
        setPlayerError(null);
      } else if (msg.type === "mpr-chart-error") {
        setPlayerError(typeof msg.message === "string" ? msg.message : "Could not load chart.");
      } else if (msg.type === "mpr-playback") {
        const now = performance.now();
        const isPlaying = Boolean(msg.playing);
        const prev = lastPlaybackRef.current;
        if (isPlaying && prev?.playing) {
          const dt = Math.min(1.0, Math.max(0, (now - prev.ts) / 1000));
          if (activeSideRef.current === "left") {
            setListenLeft((v) => v + dt);
          } else if (activeSideRef.current === "right") {
            setListenRight((v) => v + dt);
          }
        }
        lastPlaybackRef.current = { playing: isPlaying, ts: now };
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Fetch audio bytes whenever a new clip assignment arrives, then load Version A into the iframe.
  useEffect(() => {
    if (!assignment) return;
    const clip = assignment.clip;
    const controller = new AbortController();
    audioLoadedClipRef.current = null;

    (async () => {
      try {
        const res = await fetch(clip.audioUrl, { signal: controller.signal });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          setPlayerError(errorMessage(body, "Could not load audio from the origin."));
          return;
        }
        const mime = res.headers.get("content-type") || "audio/mpeg";
        const buffer = await res.arrayBuffer();
        if (controller.signal.aborted) return;
        audioBufRef.current = { clipId: clip.id, buffer, mime };
        setAudioReadyClipId(clip.id);
        // Trigger send if iframe is already ready
        const win = iframeRef.current?.contentWindow;
        if (win && playerReady && audioLoadedClipRef.current !== clip.id) {
          audioLoadedClipRef.current = clip.id;
          const copy = buffer.slice(0);
          win.postMessage(
            {
              type: "mpr-load-chart",
              maidata: clip.left.maidata,
              audioBuffer: copy,
              audioMime: mime,
              preferredDifficulty: clip.slot,
              autoplay: false,
            },
            window.location.origin,
            [copy],
          );
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setPlayerError(err instanceof Error ? err.message : "Could not load clip audio.");
      }
    })();

    return () => controller.abort();
  }, [assignment, playerReady]);

  // Also send once playerReady flips true if audio finished fetching first.
  useEffect(() => {
    if (!playerReady || !assignment) return;
    const clip = assignment.clip;
    const cached = audioBufRef.current;
    if (!cached || cached.clipId !== clip.id) return;
    if (audioLoadedClipRef.current === clip.id) return;
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    audioLoadedClipRef.current = clip.id;
    const copy = cached.buffer.slice(0);
    win.postMessage(
      {
        type: "mpr-load-chart",
        maidata: clip.left.maidata,
        audioBuffer: copy,
        audioMime: cached.mime,
        preferredDifficulty: clip.slot,
        autoplay: false,
      },
      window.location.origin,
      [copy],
    );
  }, [playerReady, assignment]);

  const switchVersion = useCallback(
    (side: ActiveSide, autoplay = true, overrideSnippet?: string) => {
      if (!assignment) return;
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      const clip = assignment.clip;
      let maidata = clip.left.maidata;
      if (side === "right") {
        maidata = clip.right.maidata;
      } else if (side === "custom") {
        const body = overrideSnippet ?? editedSnippet;
        maidata = assembleClipMaidata(clip.headerTemplate, clip.slot, body);
      }
      setActiveSide(side);
      activeSideRef.current = side;
      lastPlaybackRef.current = null;
      win.postMessage(
        {
          type: "mpr-update-maidata",
          maidata,
          preferredDifficulty: clip.slot,
          autoplay,
        },
        window.location.origin,
      );
    },
    [assignment, editedSnippet],
  );

  // Sync clip audio + active draft snippet into embedded KuruMai visual editor when active.
  useEffect(() => {
    if (!assignment || editMode === "none" || editorSurface !== "visual") return;
    if (!visualReady || audioReadyClipId !== assignment.clip.id) return;
    const clip = assignment.clip;
    const cached = audioBufRef.current;
    if (!cached || cached.clipId !== clip.id) return;
    const loadKey = `${clip.id}:${editMode}`;
    if (visualLoadedKeyRef.current === loadKey) return;
    const win = visualIframeRef.current?.contentWindow;
    if (!win) return;

    visualLoadedKeyRef.current = loadKey;
    const maidata = assembleClipMaidata(clip.headerTemplate, clip.slot, editedSnippetRef.current);
    const copy = cached.buffer.slice(0);
    win.postMessage(
      {
        type: "mpr-editor-load",
        maidata,
        audioBuffer: copy,
        audioMime: cached.mime,
        preferredDifficulty: clip.slot,
        displayMode: "visual",
      },
      window.location.origin,
      [copy],
    );
  }, [assignment, editMode, editorSurface, visualReady, audioReadyClipId]);

  function switchEditorSurface(next: EditorSurface) {
    if (next === editorSurface) return;
    if (next === "visual") {
      iframeRef.current?.contentWindow?.postMessage({ type: "mpr-pause" }, window.location.origin);
      visualLoadedKeyRef.current = null;
      setVisualReady(false);
      setVisualLoaded(false);
      setVisualError(null);
    } else {
      visualIframeRef.current?.contentWindow?.postMessage({ type: "mpr-editor-pause" }, window.location.origin);
    }
    setEditorSurface(next);
  }

  function selectEditMode(next: UiEditMode) {
    if (!assignment) return;
    setEditMode(next);
    setAuditResult(null);
    setSubmitError(null);
    let nextSnippet = "";
    if (next === "edit_left") {
      nextSnippet = assignment.clip.left.snippet;
      if (choice === null) setChoice("left");
    } else if (next === "edit_right") {
      nextSnippet = assignment.clip.right.snippet;
      if (choice === null) setChoice("right");
    } else if (next === "rewrite") {
      nextSnippet = EMPTY_TEMPLATE(assignment.clip.bpm);
      if (choice === null) setChoice("both_bad");
    }
    if (next !== "none") {
      editedSnippetRef.current = nextSnippet;
      setEditedSnippet(nextSnippet);
      visualLoadedKeyRef.current = null;
      setVisualLoaded(false);
      setVisualError(null);
      if (editorSurface === "visual") {
        iframeRef.current?.contentWindow?.postMessage({ type: "mpr-pause" }, window.location.origin);
        window.setTimeout(() => {
          visualStudioRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 80);
      }
    } else {
      visualIframeRef.current?.contentWindow?.postMessage({ type: "mpr-editor-pause" }, window.location.origin);
    }
  }

  function toggleReason(id: string) {
    setReasons((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
  }

  async function runAudit() {
    if (!assignment || editMode === "none") return;
    setAuditing(true);
    setAuditResult(null);
    setSubmitError(null);
    try {
      const res = await fetch("/api/console/rlhf/validate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          token: assignment.token,
          snippet: editedSnippetRef.current || editedSnippet,
          editMode,
        }),
      });
      const raw = await res.json().catch(() => null);
      if (!res.ok || !raw || typeof raw !== "object") {
        setAuditResult({
          ok: false,
          error: errorMessage(raw, `HandSim audit failed (HTTP ${res.status}).`),
        });
        return;
      }
      const data = raw as Partial<AuditResult>;
      const ok = Boolean(data.ok);
      const errText =
        typeof data.error === "string"
          ? data.error
          : ok
            ? null
            : errorMessage(raw, "Validation failed.");
      const safeAudit =
        data.audit && typeof data.audit === "object"
          ? {
              ...data.audit,
              error: typeof data.audit.error === "string" ? data.audit.error : null,
              warnings: Array.isArray(data.audit.warnings)
                ? data.audit.warnings.map((w) => (typeof w === "string" ? w : String(w)))
                : [],
            }
          : null;
      setAuditResult({
        ok,
        error: errText,
        note_count: typeof data.note_count === "number" ? data.note_count : undefined,
        audit: safeAudit,
      });
    } catch {
      setAuditResult({ ok: false, error: "Could not reach validation endpoint." });
    } finally {
      setAuditing(false);
    }
  }

  async function handleSubmit() {
    if (!assignment || !choice) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/console/rlhf/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          token: assignment.token,
          choice,
          reasons,
          editMode,
          editedSnippet: editMode === "none" ? null : editedSnippetRef.current || editedSnippet,
          comment: comment.trim() || null,
          listenLeftSec: Math.round(listenLeft * 10) / 10,
          listenRightSec: Math.round(listenRight * 10) / 10,
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setSubmitError(errorMessage(body, `Submit failed (HTTP ${res.status}).`));
        return;
      }
      const data = body as SubmitRlhfResult;
      setReveal(data);
      setStats((prev) => ({
        totalSubmissions: prev.totalSubmissions + 1,
        votes: prev.votes + (editMode === "none" ? 1 : 0),
        edits: prev.edits + (editMode === "edit_left" || editMode === "edit_right" ? 1 : 0),
        rewrites: prev.rewrites + (editMode === "rewrite" ? 1 : 0),
        earnedCents: prev.earnedCents + data.rewardCents,
        remainingClips: Math.max(0, prev.remainingClips - 1),
      }));
      iframeRef.current?.contentWindow?.postMessage({ type: "mpr-pause" }, window.location.origin);
      visualIframeRef.current?.contentWindow?.postMessage({ type: "mpr-editor-pause" }, window.location.origin);
      router.refresh(); // update sidebar & topbar balance pill immediately
    } catch {
      setSubmitError("Network error while submitting feedback. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const resetClipUiState = useCallback(() => {
    setChartLoaded(false);
    setPlayerError(null);
    setSubmitError(null);
    setGenError(null);
    setReveal(null);
    setChoice(null);
    setReasons([]);
    setEditMode("none");
    setEditedSnippet("");
    editedSnippetRef.current = "";
    visualLoadedKeyRef.current = null;
    setVisualReady(false);
    setVisualLoaded(false);
    setVisualError(null);
    setComment("");
    setAuditResult(null);
    setListenLeft(0);
    setListenRight(0);
    setActiveSide("left");
    activeSideRef.current = "left";
  }, []);

  const generateFreshClip = useCallback(async () => {
    resetClipUiState();
    setGeneratingLive(true);
    try {
      const res = await fetch("/api/console/rlhf/generate", { method: "POST" });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setGenError(errorMessage(body, `Could not generate a live clip right now (HTTP ${res.status}).`));
        return;
      }
      const data = body as { assignment: BlindClipAssignment; stats: UserRlhfStats };
      setAssignment(data.assignment);
      setStats(data.stats);
    } catch {
      setGenError("Could not reach the GPU origin for real-time generation.");
    } finally {
      setGeneratingLive(false);
    }
  }, [resetClipUiState]);

  // If the user enters /rlhf with zero unseen clips, immediately generate one in real time on the GPU origin.
  useEffect(() => {
    if (initialAssignment || autoGenStartedRef.current) return;
    autoGenStartedRef.current = true;
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/console/rlhf/generate", { method: "POST" });
        const body = await res.json().catch(() => null);
        if (!active) return;
        if (!res.ok) {
          setGenError(errorMessage(body, `Could not generate a live clip right now (HTTP ${res.status}).`));
          return;
        }
        const data = body as { assignment: BlindClipAssignment; stats: UserRlhfStats };
        setAssignment(data.assignment);
        setStats(data.stats);
      } catch {
        if (active) setGenError("Could not reach the GPU origin for real-time generation.");
      } finally {
        if (active) setGeneratingLive(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [initialAssignment]);

  async function loadNextClip() {
    setLoadingNext(true);
    resetClipUiState();
    try {
      const res = await fetch("/api/console/rlhf/next");
      const raw = await res.json().catch(() => null);
      if (!res.ok || !raw || typeof raw !== "object") {
        setSubmitError(errorMessage(raw, `Could not fetch the next clip (HTTP ${res.status}).`));
        return;
      }
      const data = raw as { assignment?: BlindClipAssignment | null; stats?: UserRlhfStats };
      if (data.stats) setStats(data.stats);
      if (data.assignment) {
        setAssignment(data.assignment);
      } else {
        setLoadingNext(false);
        await generateFreshClip();
        return;
      }
    } catch {
      setSubmitError("Could not fetch the next clip.");
    } finally {
      setLoadingNext(false);
    }
  }

  // Live generating or empty state (zero dead-end: always offers instant real-time GPU generation)
  if ((!assignment && !reveal) || generatingLive) {
    return (
      <>
        <div className={styles.rewardStrip}>
          <div className={styles.rewardCard}>
            <span className={styles.rewardLabel}>Submissions</span>
            <strong className={`${styles.rewardValue} num`}>{stats.totalSubmissions}</strong>
            <span className={styles.rewardSub}>
              {stats.votes} votes · {stats.edits + stats.rewrites} chart edits
            </span>
          </div>
          <div className={styles.rewardCard}>
            <span className={styles.rewardLabel}>Earned from RLHF</span>
            <strong className={`${styles.rewardValue} num`}>${formatUsd(stats.earnedCents)}</strong>
            <span className={styles.rewardSub}>No daily cap</span>
          </div>
          <div className={styles.rewardCard}>
            <span className={styles.rewardLabel}>Reward tiers</span>
            <strong className={`${styles.rewardValue} num`}>$1 / $5 / $10</strong>
            <span className={styles.rewardSub}>Vote 1× · Edit 5× · Rewrite 10×</span>
          </div>
          <div className={styles.rewardCard}>
            <span className={styles.rewardLabel}>Mode</span>
            <strong className={styles.rewardValue}>Real-time</strong>
            <span className={styles.rewardSub}>{stats.remainingClips} ready · auto-generates</span>
          </div>
        </div>

        <EmptyState
          title={generatingLive ? "Generating a fresh 4-bar comparison clip on GPU…" : "Ready to generate a fresh RLHF clip"}
          art={<ArtPanel motif="hands" tone="moss" id="rlhf-empty" />}
          action={
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
                onClick={() => void generateFreshClip()}
                disabled={generatingLive || loadingNext}
              >
                <RefreshIcon size={14} />
                {generatingLive ? "Generating two versions (~10–15s)…" : "Generate fresh clip now"}
              </button>
              {isAdmin && (
                <Link href="/admin/rlhf" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
                  Manage RLHF Pool <ArrowRight size={14} />
                </Link>
              )}
            </div>
          }
        >
          {genError ? (
            <span style={{ color: "var(--fg)" }}>{genError}</span>
          ) : generatingLive ? (
            "Picking a random song on the server, slicing an active 4-bar phrase (~8s), and generating two blind candidate versions with Sonata 4.1…"
          ) : (
            "Click below to pick a random song on the GPU server and generate two fresh short versions in real time."
          )}
        </EmptyState>
      </>
    );
  }

  const clip = assignment?.clip;
  const rewards = assignment?.rewards ?? {
    voteCents: 100,
    editCents: 500,
    rewriteCents: 1000,
    minListenSeconds: 3,
  };
  const watchedLeftOk = listenLeft >= rewards.minListenSeconds;
  const watchedRightOk = listenRight >= rewards.minListenSeconds;
  const bothWatched = watchedLeftOk && watchedRightOk;

  const currentRewardCents =
    editMode === "rewrite"
      ? rewards.rewriteCents
      : editMode === "edit_left" || editMode === "edit_right"
        ? rewards.editCents
        : rewards.voteCents;

  const draftNoteCount = editMode !== "none" ? estimateSimaiNoteCount(editedSnippet) : 0;

  const auditPanel = auditResult ? (
    <div className={styles.auditBox} role="status">
      {!auditResult.ok ? (
        <p className={c.error}>
          {typeof auditResult.error === "string" ? auditResult.error : "HandSim audit failed."}
        </p>
      ) : (
        <>
          <strong>Valid simai snippet</strong>
          {auditResult.audit && (
            <div className={styles.auditMetrics}>
              <span>Notes: {auditResult.audit.note_count ?? auditResult.note_count}</span>
              <span>Slides: {auditResult.audit.slide_count ?? 0}</span>
              <span>Infeasible: {auditResult.audit.infeasible ?? 0}</span>
              <span>Overload: {auditResult.audit.overload ?? 0}</span>
              <span>Awk: {auditResult.audit.awkward_mean ?? "—"}</span>
            </div>
          )}
          {auditResult.audit?.warnings && auditResult.audit.warnings.length > 0 && (
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {auditResult.audit.warnings.map((w, idx) => (
                <li key={`${idx}-${w}`}>{w}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  ) : null;

  return (
    <>
      <div className={styles.rewardStrip}>
        <div className={styles.rewardCard}>
          <span className={styles.rewardLabel}>Blind A/B vote</span>
          <strong className={`${styles.rewardValue} num`}>+${formatUsd(rewards.voteCents)}</strong>
          <span className={styles.rewardSub}>1× base · no daily cap</span>
        </div>
        <div className={styles.rewardCard}>
          <span className={styles.rewardLabel}>Edit from A or B</span>
          <strong className={`${styles.rewardValue} num`}>+${formatUsd(rewards.editCents)}</strong>
          <span className={styles.rewardSub}>5× · fix phrasing in simai</span>
        </div>
        <div className={styles.rewardCard}>
          <span className={styles.rewardLabel}>Write from scratch</span>
          <strong className={`${styles.rewardValue} num`}>+${formatUsd(rewards.rewriteCents)}</strong>
          <span className={styles.rewardSub}>10× · original 4-bar chart</span>
        </div>
        <div className={styles.rewardCard}>
          <span className={styles.rewardLabel}>Your RLHF total</span>
          <strong className={`${styles.rewardValue} num`}>${formatUsd(stats.earnedCents)}</strong>
          <span className={styles.rewardSub}>
            {stats.totalSubmissions} done · {stats.remainingClips} queued
          </span>
        </div>
      </div>

      {reveal ? (
        <section className={styles.revealCard} aria-live="polite">
          <div>
            <h2 className={styles.revealTitle}>
              {reveal.rewardCents > 0
                ? `+$${formatUsd(reveal.rewardCents)} credits added to your balance.`
                : "Submission recorded (calibration mismatch — $0.00 awarded)."}
            </h2>
            <p className={`${c.small} ${c.muted}`} style={{ marginTop: 6 }}>
              New balance: <strong className="num">${formatUsd(reveal.newBalanceCents)}</strong> credits. Thank you for
              helping align Sonata 4.1.
            </p>
          </div>

          <div className={styles.revealGrid}>
            <div className={styles.revealItem}>
              <span>Version A was</span>
              <strong>{reveal.reveal.leftModel}</strong>
            </div>
            <div className={styles.revealItem}>
              <span>Version B was</span>
              <strong>{reveal.reveal.rightModel}</strong>
            </div>
          </div>

          {reveal.editAudit && (
            <div className={styles.auditBox}>
              <strong>HandSim 3.0 &amp; Strict Slide Audit on your edit</strong>
              <div className={styles.auditMetrics}>
                <span>Notes: {reveal.editAudit.note_count ?? "—"}</span>
                <span>Slides: {reveal.editAudit.slide_count ?? "—"}</span>
                <span>Infeasible: {reveal.editAudit.infeasible ?? 0}</span>
                <span>Awkwardness: {reveal.editAudit.awkward_mean ?? "—"}</span>
                <span>Strict defects: {reveal.editAudit.strict_defects ?? 0}</span>
              </div>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button
              type="button"
              className={`${ui.pill} ${ui.pillLight} ${ui.pillLg} ${c.btnLight}`}
              onClick={() => void loadNextClip()}
              disabled={loadingNext || generatingLive}
            >
              {loadingNext ? "Loading next clip…" : "Next clip"}
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className={`${ui.pill} ${ui.pillDark} ${ui.pillLg} ${c.btnGhost}`}
              onClick={() => void generateFreshClip()}
              disabled={loadingNext || generatingLive}
            >
              <RefreshIcon size={14} />
              Generate brand-new clip
            </button>
          </div>
        </section>
      ) : (
        clip && (
          <div className={styles.arena}>
            {/* -------------------------------------------------- Left: KuruMai Player */}
            <section className={styles.playerPanel} aria-label="Chart comparison player">
              <div className={styles.clipHead}>
                <div>
                  <h2 className={styles.clipTitle}>{clip.songTitle}</h2>
                  {clip.songArtist && <p className={`${c.small} ${c.faint}`}>{clip.songArtist}</p>}
                </div>
                <div className={styles.clipMeta}>
                  <span className={c.chip}>
                    {clip.difficulty} <b>{clip.level.toFixed(1)}</b>
                  </span>
                  <span className={c.chip}>
                    BPM <b>{Math.round(clip.bpm)}</b>
                  </span>
                  <span className={c.chip}>
                    Bars{" "}
                    <b>
                      {clip.barStart}–{clip.barEnd}
                    </b>
                  </span>
                  <span className={c.chip}>
                    <b>{clip.durationSec.toFixed(1)}s</b>
                  </span>
                </div>
              </div>

              <div className={styles.switcher} role="tablist" aria-label="Chart version">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSide === "left"}
                  data-active={activeSide === "left" || undefined}
                  data-watched={watchedLeftOk || undefined}
                  className={styles.switchBtn}
                  onClick={() => switchVersion("left", true)}
                >
                  <span className={styles.switchTitle}>Version A</span>
                  <span className={styles.switchSub}>
                    {watchedLeftOk
                      ? `Watched ${listenLeft.toFixed(1)}s ✓`
                      : `${listenLeft.toFixed(1)}s / ${rewards.minListenSeconds}s`}
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSide === "right"}
                  data-active={activeSide === "right" || undefined}
                  data-watched={watchedRightOk || undefined}
                  className={styles.switchBtn}
                  onClick={() => switchVersion("right", true)}
                >
                  <span className={styles.switchTitle}>Version B</span>
                  <span className={styles.switchSub}>
                    {watchedRightOk
                      ? `Watched ${listenRight.toFixed(1)}s ✓`
                      : `${listenRight.toFixed(1)}s / ${rewards.minListenSeconds}s`}
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSide === "custom"}
                  data-active={activeSide === "custom" || undefined}
                  disabled={editMode === "none" || !editedSnippet.trim()}
                  className={styles.switchBtn}
                  onClick={() => switchVersion("custom", true)}
                >
                  <span className={styles.switchTitle}>Your Edit</span>
                  <span className={styles.switchSub}>
                    {editMode === "none" ? "Enable editor →" : `${draftNoteCount} notes`}
                  </span>
                </button>
              </div>

              <div className={styles.stage}>
                <iframe
                  ref={iframeRef}
                  src="/kurumai/embed.html?mode=player&lang=en&playable=on&controlsStyle=docked&controlsLayout=center"
                  title="KuruMai Blind Chart Preview"
                  className={styles.frame}
                  allow="autoplay; fullscreen"
                />
                {(playerError || !chartLoaded) && (
                  <div className={styles.overlay} role={playerError ? "alert" : "status"}>
                    {playerError ? playerError : "Loading short audio clip and chart…"}
                  </div>
                )}
              </div>

              <div className={styles.playerFoot}>
                <div className={styles.quickPlay}>
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                    onClick={() => switchVersion("left", true)}
                  >
                    <PlayIcon size={12} /> Play A
                  </button>
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                    onClick={() => switchVersion("right", true)}
                  >
                    <PlayIcon size={12} /> Play B
                  </button>
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                    onClick={() =>
                      iframeRef.current?.contentWindow?.postMessage(
                        { type: "mpr-restart", autoplay: true },
                        window.location.origin,
                      )
                    }
                  >
                    Restart
                  </button>
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                    onClick={() => void generateFreshClip()}
                    disabled={generatingLive || submitting}
                  >
                    <RefreshIcon size={12} /> Generate new
                  </button>
                </div>
                <span>Models are hidden until you submit</span>
              </div>
            </section>

            {/* -------------------------------------------------- Right: Vote & Live Simai Editor */}
            <section className={styles.formPanel} aria-label="Preference and chart editor">
              <div className={styles.block}>
                <div className={styles.blockHead}>
                  <h3 className={styles.blockTitle}>1. Which chart feels better to play?</h3>
                  <span className={styles.blockHint}>Required</span>
                </div>
                <div className={styles.choiceGrid}>
                  {(
                    [
                      { id: "left", title: "Version A is better", sub: "Cleaner flow or timing" },
                      { id: "right", title: "Version B is better", sub: "Cleaner flow or timing" },
                      { id: "tie", title: "About the same", sub: "Both are solid" },
                      { id: "both_bad", title: "Both need work", sub: "Consider fixing below (5×–10×)" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={styles.choiceBtn}
                      data-on={choice === opt.id || undefined}
                      onClick={() => setChoice(opt.id)}
                    >
                      <strong>{opt.title}</strong>
                      <span>{opt.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.block}>
                <div className={styles.blockHead}>
                  <h3 className={styles.blockTitle}>Why?</h3>
                  <span className={styles.blockHint}>Optional tags</span>
                </div>
                <div className={styles.reasonRow}>
                  {RLHF_REASON_OPTIONS.map((tag) => (
                    <button
                      key={tag.id}
                      type="button"
                      className={styles.reasonChip}
                      data-on={reasons.includes(tag.id) || undefined}
                      onClick={() => toggleReason(tag.id)}
                    >
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.block}>
                <div className={styles.blockHead}>
                  <h3 className={styles.blockTitle}>2. Improve or write your own chart (simai)</h3>
                  <span className={styles.blockHint}>5×–10× credit reward</span>
                </div>
                <div className={styles.editModes}>
                  {(
                    [
                      { id: "none", label: "Vote only", mult: `$${formatUsd(rewards.voteCents)} (1×)` },
                      { id: "edit_left", label: "Edit from A", mult: `$${formatUsd(rewards.editCents)} (5×)` },
                      { id: "edit_right", label: "Edit from B", mult: `$${formatUsd(rewards.editCents)} (5×)` },
                      { id: "rewrite", label: "Write from scratch", mult: `$${formatUsd(rewards.rewriteCents)} (10×)` },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={styles.editModeBtn}
                      data-on={editMode === m.id || undefined}
                      onClick={() => selectEditMode(m.id)}
                    >
                      <span>{m.label}</span>
                      <span className={styles.editMult}>{m.mult}</span>
                    </button>
                  ))}
                </div>

                {editMode !== "none" && (
                  <div className={styles.editorBox}>
                    <div className={styles.editorBar}>
                      <div className={styles.surfaceToggle} role="tablist" aria-label="Chart editor mode">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={editorSurface === "visual"}
                          data-on={editorSurface === "visual" || undefined}
                          className={styles.surfaceBtn}
                          onClick={() => switchEditorSurface("visual")}
                        >
                          Visual Editor
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={editorSurface === "simai"}
                          data-on={editorSurface === "simai" || undefined}
                          className={styles.surfaceBtn}
                          onClick={() => switchEditorSurface("simai")}
                        >
                          Raw Simai
                        </button>
                      </div>
                      <span className="num">~{draftNoteCount} notes</span>
                    </div>

                    {editorSurface === "visual" ? (
                      <div className={styles.visualNoteHint}>
                        <p className={`${c.small} ${c.muted}`}>
                          KuruMai visual timeline &amp; ring editor is open below — use W / E / R / T / Y to place Tap,
                          Hold, Slide, or Touch notes directly on the ring or timeline. Edits sync automatically.
                        </p>
                        <div className={styles.editorActions}>
                          <button
                            type="button"
                            className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                            onClick={() =>
                              visualStudioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                            }
                          >
                            Jump to Visual Editor ↓
                          </button>
                          <button
                            type="button"
                            className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                            onClick={() => void runAudit()}
                            disabled={auditing}
                          >
                            {auditing ? "Auditing…" : "Audit with HandSim 3.0"}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className={styles.editorBar}>
                          <span>
                            Editing <code>&amp;inote_{clip.slot}</code> · BPM {Math.round(clip.bpm)} locked
                          </span>
                        </div>
                        <textarea
                          className={styles.editorTextarea}
                          value={editedSnippet}
                          onChange={(e) => {
                            editedSnippetRef.current = e.target.value;
                            setEditedSnippet(e.target.value);
                            setAuditResult(null);
                          }}
                          onKeyDown={(e) => {
                            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                              e.preventDefault();
                              switchVersion("custom", true);
                            }
                          }}
                          spellCheck={false}
                          aria-label="Simai snippet editor"
                        />
                        <div className={styles.editorActions}>
                          <button
                            type="button"
                            className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                            onClick={() => switchVersion("custom", true)}
                          >
                            <PlayIcon size={12} /> Preview in player (Ctrl+Enter)
                          </button>
                          <button
                            type="button"
                            className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                            onClick={() => void runAudit()}
                            disabled={auditing}
                          >
                            {auditing ? "Auditing…" : "Audit with HandSim 3.0"}
                          </button>
                        </div>
                      </>
                    )}

                    {auditPanel}
                  </div>
                )}
              </div>

              <div className={styles.block}>
                <div className={styles.blockHead}>
                  <h3 className={styles.blockTitle}>Notes for researchers</h3>
                  <span className={styles.blockHint}>Optional</span>
                </div>
                <textarea
                  className={styles.commentInput}
                  maxLength={500}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="e.g. Version A has a smooth 5-4-3 sweep into the slide star; Version B skips button 4."
                />
              </div>

              <div className={styles.submitBar}>
                {!bothWatched && (
                  <p className={`${c.small} ${c.faint}`}>
                    Watch at least {rewards.minListenSeconds}s of both Version A ({listenLeft.toFixed(1)}s) and Version
                    B ({listenRight.toFixed(1)}s) to unlock submission.
                  </p>
                )}
                {submitError && (
                  <p className={c.error} role="alert">
                    {submitError}
                  </p>
                )}
                <button
                  type="button"
                  className={`${ui.pill} ${ui.pillLight} ${ui.pillLg} ${c.btnLight} ${styles.submitBtn}`}
                  disabled={submitting || !choice || !bothWatched}
                  onClick={() => void handleSubmit()}
                >
                  {submitting
                    ? "Validating & awarding credits…"
                    : `Submit & earn +$${formatUsd(currentRewardCents)} credits`}
                </button>
              </div>
            </section>

            {editMode !== "none" && editorSurface === "visual" && (
              <section
                ref={visualStudioRef}
                className={styles.visualStudio}
                aria-label="KuruMai Visual Editor"
              >
                <div className={styles.visualHead}>
                  <div>
                    <h3 className={styles.blockTitle}>
                      Visual Chart Editor{" "}
                      <span className={c.faint} style={{ fontWeight: 400 }}>
                        · KuruMai
                      </span>
                    </h3>
                    <p className={`${c.small} ${c.faint}`}>
                      {clip.songTitle} ({clip.difficulty} {clip.level.toFixed(1)} · BPM {Math.round(clip.bpm)} · Bars{" "}
                      {clip.barStart}–{clip.barEnd}) — edits sync directly to your submission (~{draftNoteCount} notes)
                    </p>
                  </div>
                  <div className={styles.editorActions}>
                    <button
                      type="button"
                      className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                      onClick={() => switchEditorSurface("simai")}
                    >
                      Switch to Raw Simai
                    </button>
                    <button
                      type="button"
                      className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                      onClick={() => void runAudit()}
                      disabled={auditing}
                    >
                      {auditing ? "Auditing…" : "Audit with HandSim 3.0"}
                    </button>
                    <button
                      type="button"
                      className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
                      disabled={submitting || !choice || !bothWatched}
                      onClick={() => void handleSubmit()}
                    >
                      {submitting
                        ? "Submitting…"
                        : `Submit (+$${formatUsd(currentRewardCents)})`}
                    </button>
                  </div>
                </div>

                {auditPanel}

                <div className={styles.visualFrameWrap}>
                  {(!visualLoaded || visualError) && (
                    <div className={styles.frameOverlay}>
                      {visualError ? (
                        <p className={c.error}>{visualError}</p>
                      ) : (
                        <p className={`${c.small} ${c.muted}`}>Loading KuruMai visual editor…</p>
                      )}
                    </div>
                  )}
                  <iframe
                    ref={visualIframeRef}
                    src="/kurumai/embed.html?mode=editor&lang=en&controlsStyle=docked"
                    title="KuruMai Visual Editor"
                    className={styles.visualIframe}
                    allow="autoplay; fullscreen"
                  />
                </div>
              </section>
            )}
          </div>
        )
      )}
    </>
  );
}
