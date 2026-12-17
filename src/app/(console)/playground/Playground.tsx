"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type DragEvent, type FormEvent } from "react";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { Credits } from "@/components/console/Credits";
import { ArrowRight, CloseIcon, UploadIcon } from "@/components/console/Icons";
import { JobProgress } from "@/components/console/JobProgress";
import { ModelSelect } from "@/components/console/ModelSelect";
import { formatDuration } from "@/components/console/Page";
import { errorMessage, type ChartObject } from "@/components/console/types";
import { postForm } from "@/components/console/upload";
import { isTerminalStatus, useChartJob } from "@/components/console/useChartJob";
import { probeAudioFile } from "@/lib/audio-probe";
import {
  AUDIO_EXTENSIONS,
  type ControlSpec,
  COVER_EXTENSIONS,
  DEFAULT_LEVEL,
  DEFAULT_MODEL,
  DIFFICULTIES,
  type Difficulty,
  MAX_AUDIO_BYTES,
  MAX_AUDIO_SECONDS,
  MAX_COVER_BYTES,
  MAX_VIDEO_BYTES,
  MODELS,
  type ModelId,
  SONATA41_CONTROLS,
  SONATA41_CONTROL_DEFAULTS,
  SONATA41_PRESETS,
  VIDEO_EXTENSIONS,
} from "@/lib/config";
import { billedSeconds, chartCostCents } from "@/lib/pricing";
import styles from "./playground.module.css";

type Estimate = {
  durationSeconds: number;
  billedSeconds: number;
  perChartCents: number;
  tags: { title: string | null; artist: string | null };
};

type EstimateBody = {
  duration_seconds: number;
  billed_seconds: number;
  per_chart_cents: number;
  tags: { title: string | null; artist: string | null };
};

const MB = 1024 * 1024;
const ACCEPT = [...AUDIO_EXTENSIONS, "audio/*"].join(",");
const ACCEPT_COVER = [...COVER_EXTENSIONS, "image/png", "image/jpeg", "image/webp"].join(",");
const ACCEPT_VIDEO = [...VIDEO_EXTENSIONS, "video/mp4", "video/webm"].join(",");

function extensionOk(name: string) {
  const dot = name.lastIndexOf(".");
  return dot >= 0 && (AUDIO_EXTENSIONS as readonly string[]).includes(name.slice(dot).toLowerCase());
}

function extensionOf(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot >= 0 ? name.slice(dot).toLowerCase() : "";
}

function browserAudioDuration(file: File): Promise<number | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const el = new Audio();
    const finish = (val: number | null) => {
      el.removeAttribute("src");
      el.load();
      URL.revokeObjectURL(url);
      resolve(val);
    };
    const timer = setTimeout(() => finish(null), 5000);
    el.preload = "metadata";
    el.onloadedmetadata = () => {
      clearTimeout(timer);
      finish(Number.isFinite(el.duration) && el.duration > 0 ? el.duration : null);
    };
    el.onerror = () => {
      clearTimeout(timer);
      finish(null);
    };
    el.src = url;
  });
}

function formatBytes(bytes: number) {
  return bytes >= MB ? `${(bytes / MB).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function initialLevels(): Record<Difficulty, { on: boolean; level: string }> {
  return Object.fromEntries(
    DIFFICULTIES.map((d) => [d, { on: d === "MASTER", level: String(DEFAULT_LEVEL[d]) }]),
  ) as Record<Difficulty, { on: boolean; level: string }>;
}

function controlsEqual(
  specs: readonly ControlSpec[],
  a: Record<string, number>,
  b: Record<string, number>,
): boolean {
  return specs.every((ctrl) => Math.abs((a[ctrl.key] ?? ctrl.default) - (b[ctrl.key] ?? ctrl.default)) < 1e-6);
}

function formatKnob(_key: string, val: number): string {
  return val.toFixed(2);
}

export function Playground({ initialJob, balanceCents }: { initialJob: ChartObject | null; balanceCents: number }) {
  const router = useRouter();
  const uid = useId();
  const input = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const videoInput = useRef<HTMLInputElement>(null);
  const estimateRun = useRef(0);

  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [mediaError, setMediaError] = useState<string | null>(null);

  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [estimating, setEstimating] = useState(false);

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [model, setModel] = useState<ModelId>(DEFAULT_MODEL);
  const [controls, setControls] = useState<Record<string, number>>({ ...SONATA41_CONTROL_DEFAULTS });
  const [showKnobs, setShowKnobs] = useState(false);
  const [charts, setCharts] = useState(initialLevels);
  const [seed, setSeed] = useState("");

  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { job, setJob, pollError, cancel, cancelling, actionError } = useChartJob(initialJob);
  const jobActive = job != null && !isTerminalStatus(job.status);

  const activeModel = MODELS.find((m) => m.id === model) ?? MODELS[0];
  const controlSpecs: readonly ControlSpec[] = activeModel.supportsControls ? SONATA41_CONTROLS : [];
  const controlDefaults: Record<string, number> = SONATA41_CONTROL_DEFAULTS;
  const controlPresets = activeModel.supportsControls ? SONATA41_PRESETS : [];
  const activePreset =
    controlSpecs.length > 0
      ? (controlPresets.find((p) => controlsEqual(controlSpecs, controls, p.values)) ?? null)
      : null;
  const isDefaultControls =
    controlSpecs.length === 0 || controlsEqual(controlSpecs, controls, controlDefaults);

  const selected = DIFFICULTIES.filter((d) => charts[d].on);
  const costCents = estimate ? estimate.perChartCents * selected.length : null;
  const overBalance = costCents != null && costCents > balanceCents;
  const submitting = uploadPct != null;

  const coverPreviewUrl = useMemo(() => (coverFile ? URL.createObjectURL(coverFile) : null), [coverFile]);

  useEffect(() => {
    if (!coverPreviewUrl) return;
    return () => URL.revokeObjectURL(coverPreviewUrl);
  }, [coverPreviewUrl]);

  function chooseCover(next: File | null) {
    setMediaError(null);
    if (!next) {
      setCoverFile(null);
      if (coverInput.current) coverInput.current.value = "";
      return;
    }
    const ext = extensionOf(next.name);
    if (!(COVER_EXTENSIONS as readonly string[]).includes(ext)) {
      setMediaError(`Cover art must be ${COVER_EXTENSIONS.join(", ")}.`);
      return;
    }
    if (next.size > MAX_COVER_BYTES) {
      setMediaError(`Cover art is limited to ${MAX_COVER_BYTES / MB} MB.`);
      return;
    }
    setCoverFile(next);
  }

  function chooseVideo(next: File | null) {
    setMediaError(null);
    if (!next) {
      setVideoFile(null);
      if (videoInput.current) videoInput.current.value = "";
      return;
    }
    const ext = extensionOf(next.name);
    if (!(VIDEO_EXTENSIONS as readonly string[]).includes(ext)) {
      setMediaError(`PV video must be ${VIDEO_EXTENSIONS.join(", ")}.`);
      return;
    }
    if (next.size > MAX_VIDEO_BYTES) {
      setMediaError(`PV video is limited to ${MAX_VIDEO_BYTES / MB} MB.`);
      return;
    }
    setVideoFile(next);
  }

  // ------------------------------------------------------------ file

  async function choose(next: File | null) {
    setSubmitError(null);
    setEstimate(null);
    setFileError(null);
    if (!next) {
      setFile(null);
      return;
    }
    if (!extensionOk(next.name)) {
      setFile(null);
      setFileError(`That file type isn't supported. Use ${AUDIO_EXTENSIONS.join(", ")}.`);
      return;
    }
    if (next.size > MAX_AUDIO_BYTES) {
      setFile(null);
      setFileError(`That file is ${formatBytes(next.size)}. Files can be up to ${MAX_AUDIO_BYTES / MB} MB.`);
      return;
    }
    setFile(next);

    // Price locally in ~1 ms via header slices (zero upload!); fall back to browser <audio> or server estimate.
    const run = ++estimateRun.current;
    setEstimating(true);
    try {
      const ext = extensionOf(next.name);
      const local = await probeAudioFile(next, ext);
      if (run !== estimateRun.current) return;
      const duration = local?.duration ?? (await browserAudioDuration(next));
      if (run !== estimateRun.current) return;
      if (duration && Number.isFinite(duration) && duration > 0) {
        if (duration > MAX_AUDIO_SECONDS) {
          setFileError(`Songs are limited to ${MAX_AUDIO_SECONDS / 60} minutes.`);
          setFile(null);
          return;
        }
        setEstimate({
          durationSeconds: Math.round(duration * 100) / 100,
          billedSeconds: billedSeconds(duration),
          perChartCents: chartCostCents(duration),
          tags: { title: local?.title ?? null, artist: local?.artist ?? null },
        });
        return;
      }

      // Rare container fallback: ask the server to probe.
      const form = new FormData();
      form.set("audio", next);
      form.set("charts", JSON.stringify([{ difficulty: "MASTER" }]));
      const { status, body } = await postForm("/api/console/estimate", form);
      if (run !== estimateRun.current) return;
      if (status !== 200) {
        setFileError(errorMessage(body, "Couldn't read that file. Try another one."));
        setFile(null);
        return;
      }
      const e = body as EstimateBody;
      setEstimate({
        durationSeconds: e.duration_seconds,
        billedSeconds: e.billed_seconds,
        perChartCents: e.per_chart_cents,
        tags: e.tags,
      });
    } catch {
      if (run !== estimateRun.current) return;
      setFileError("Couldn't read that file. Try another one.");
      setFile(null);
    } finally {
      if (run === estimateRun.current) setEstimating(false);
    }
  }

  function clearFile() {
    estimateRun.current++;
    setEstimating(false);
    void choose(null);
    if (input.current) input.current.value = "";
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    if (submitting) return;
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) void choose(dropped);
  }

  // ------------------------------------------------------------ submit

  function validate(): { difficulty: Difficulty; level: number }[] | string {
    if (!file) return "Choose a song first.";
    if (!selected.length) return "Pick at least one difficulty.";
    const list: { difficulty: Difficulty; level: number }[] = [];
    for (const d of selected) {
      const level = Number(charts[d].level);
      if (!charts[d].level.trim() || !Number.isFinite(level) || level < 1 || level > 15) {
        return `The ${d} level must be a number from 1.0 to 15.0.`;
      }
      list.push({ difficulty: d, level });
    }
    if (seed.trim() && !/^\d+$/.test(seed.trim())) return "The seed must be a whole number of 0 or more.";
    return list;
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    const list = validate();
    if (typeof list === "string") {
      setSubmitError(list);
      return;
    }
    const form = new FormData();
    form.set("audio", file!);
    if (coverFile) form.set("cover", coverFile);
    if (videoFile) form.set("video", videoFile);
    form.set("charts", JSON.stringify(list));
    form.set("model", model);
    if (title.trim()) form.set("title", title.trim());
    if (artist.trim()) form.set("artist", artist.trim());
    form.set("rerank", "none");
    if (activeModel.supportsControls && !isDefaultControls) {
      form.set("controls", JSON.stringify(controls));
    }
    if (seed.trim()) form.set("seed", seed.trim());

    setUploadPct(0);
    try {
      const { status, body } = await postForm("/api/console/charts", form, setUploadPct);
      if (status !== 202) {
        setSubmitError(errorMessage(body, `The request failed (HTTP ${status}). Try again.`));
        return;
      }
      setJob(body as ChartObject);
      router.refresh(); // the charge shows in the sidebar balance
    } catch {
      setSubmitError("Couldn't reach the platform. Check your connection and try again.");
    } finally {
      setUploadPct(null);
    }
  }

  // ------------------------------------------------------------ render

  const titlePlaceholder = estimate?.tags.title || file?.name.replace(/\.[^.]+$/, "") || "From the file's tags";
  const artistPlaceholder = estimate?.tags.artist || "From the file's tags";
  const disabled = submitting || jobActive;

  let submitLabel = selected.length === 1 ? "Generate 1 chart" : `Generate ${selected.length} charts`;
  if (submitting) submitLabel = uploadPct! < 1 ? `Uploading ${Math.round(uploadPct! * 100)}%` : "Starting…";

  return (
    <form className={styles.layout} onSubmit={submit} noValidate>
      <div className={styles.main}>
        {/* ---------------------------------------------------------------- audio */}
        <fieldset className={styles.group} disabled={disabled}>
          <legend className={styles.legend}>
            Song <span>MP3, WAV, FLAC, OGG or M4A</span>
          </legend>
          <input
            ref={input}
            id={`${uid}-audio`}
            type="file"
            accept={ACCEPT}
            hidden
            onChange={(e) => void choose(e.target.files?.[0] ?? null)}
          />
          {file ? (
            <div className={styles.file}>
              <div className={styles.fileText}>
                <span className={styles.fileName}>{file.name}</span>
                <span className={`${c.small} ${c.faint} num`}>
                  {formatBytes(file.size)}
                  {estimate && ` · ${formatDuration(estimate.durationSeconds)}`}
                  {estimating && " · Reading the length…"}
                </span>
              </div>
              <button
                type="button"
                className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                onClick={() => input.current?.click()}
              >
                Replace
              </button>
              <button type="button" className={styles.iconButton} onClick={clearFile} aria-label="Remove the file">
                <CloseIcon />
              </button>
            </div>
          ) : (
            <div
              className={styles.drop}
              data-dragging={dragging || undefined}
              onDragOver={(e) => {
                e.preventDefault();
                if (!disabled) setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
            >
              <UploadIcon size={22} />
              <p className={styles.dropTitle}>Drop a song here</p>
              <p className={`${c.small} ${c.faint}`}>
                Up to {MAX_AUDIO_BYTES / MB} MB and {MAX_AUDIO_SECONDS / 60} minutes.
              </p>
              <button
                type="button"
                className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                onClick={() => input.current?.click()}
              >
                Choose a file
              </button>
            </div>
          )}
          {fileError && (
            <p className={c.error} role="alert">
              {fileError}
            </p>
          )}

          <div className={styles.pair}>
            <label className={styles.label}>
              Title <span>optional</span>
              <input
                className="field"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={titlePlaceholder}
                maxLength={200}
                autoComplete="off"
              />
            </label>
            <label className={styles.label}>
              Artist <span>optional</span>
              <input
                className="field"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder={artistPlaceholder}
                maxLength={200}
                autoComplete="off"
              />
            </label>
          </div>

          {/* Optional Cover Art (bg) & PV Video (pv) bundled into zip and used in Preview + Region Studio */}
          <div className={styles.mediaRow}>
            <input
              ref={coverInput}
              type="file"
              accept={ACCEPT_COVER}
              hidden
              onChange={(e) => chooseCover(e.target.files?.[0] ?? null)}
            />
            <input
              ref={videoInput}
              type="file"
              accept={ACCEPT_VIDEO}
              hidden
              onChange={(e) => chooseVideo(e.target.files?.[0] ?? null)}
            />

            <div className={styles.mediaSlot}>
              {coverPreviewUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element -- local blob preview */
                <img src={coverPreviewUrl} alt="Cover art preview" className={styles.coverThumb} />
              ) : (
                <div className={styles.mediaGlyph} aria-hidden="true">
                  BG
                </div>
              )}
              <div className={styles.mediaText}>
                <span className={styles.mediaTitle}>Cover art / 曲繪</span>
                <span className={`${c.small} ${c.faint}`}>
                  {coverFile
                    ? `${coverFile.name} · ${formatBytes(coverFile.size)}`
                    : `PNG/JPG/WebP ≤ ${MAX_COVER_BYTES / MB} MB · timeline & player backdrop`}
                </span>
              </div>
              <button
                type="button"
                className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                onClick={() => coverInput.current?.click()}
              >
                {coverFile ? "Replace" : "Add cover"}
              </button>
              {coverFile && (
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => chooseCover(null)}
                  aria-label="Remove cover art"
                >
                  <CloseIcon />
                </button>
              )}
            </div>

            <div className={styles.mediaSlot}>
              <div className={styles.mediaGlyph} aria-hidden="true">
                PV
              </div>
              <div className={styles.mediaText}>
                <span className={styles.mediaTitle}>Background video / PV</span>
                <span className={`${c.small} ${c.faint}`}>
                  {videoFile
                    ? `${videoFile.name} · ${formatBytes(videoFile.size)}`
                    : `MP4/WebM ≤ ${MAX_VIDEO_BYTES / MB} MB · bundled as pv.mp4`}
                </span>
              </div>
              <button
                type="button"
                className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                onClick={() => videoInput.current?.click()}
              >
                {videoFile ? "Replace" : "Add video"}
              </button>
              {videoFile && (
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => chooseVideo(null)}
                  aria-label="Remove video"
                >
                  <CloseIcon />
                </button>
              )}
            </div>
          </div>
          {mediaError && (
            <p className={c.error} role="alert">
              {mediaError}
            </p>
          )}
        </fieldset>

        {/* ---------------------------------------------------------------- charts */}
        <fieldset className={styles.group} disabled={disabled}>
          <legend className={styles.legend}>
            Difficulties <span>Each one is a chart, billed for the whole song</span>
          </legend>
          <ul className={styles.diffs}>
            {DIFFICULTIES.map((d) => {
              const row = charts[d];
              const checkId = `${uid}-${d}`;
              return (
                <li key={d} className={styles.diff} data-on={row.on || undefined}>
                  <input
                    id={checkId}
                    type="checkbox"
                    className={styles.check}
                    checked={row.on}
                    onChange={(e) => setCharts((all) => ({ ...all, [d]: { ...all[d], on: e.target.checked } }))}
                  />
                  <label htmlFor={checkId} className={styles.diffName}>
                    {d}
                  </label>
                  <label className={styles.level}>
                    <span>Level</span>
                    <input
                      className="field num"
                      type="number"
                      inputMode="decimal"
                      step={0.1}
                      min={1}
                      max={15}
                      value={row.level}
                      disabled={!row.on}
                      aria-label={`${d} level`}
                      onChange={(e) => setCharts((all) => ({ ...all, [d]: { ...all[d], level: e.target.value } }))}
                    />
                  </label>
                </li>
              );
            })}
          </ul>
          <p className={`${c.small} ${c.faint}`}>
            Levels go from 1.0 to 15.0. Defaults: {DIFFICULTIES.map((d) => `${d} ${DEFAULT_LEVEL[d]}`).join(", ")}.
          </p>
        </fieldset>

        {/* ---------------------------------------------------------------- model & tuning */}
        <fieldset className={styles.group} disabled={disabled}>
          <legend className={styles.legend}>
            Model <span>Sonata 4.1 SFT is default; Sonata 4.1 Base is available for comparison</span>
          </legend>
          <ModelSelect value={model} onChange={setModel} disabled={disabled} />

          {activeModel.supportsControls && (
            <div className={styles.tuning}>
              <div className={styles.tuningHead}>
                <div>
                  <p className={styles.tuningTitle}>Chart tuning</p>
                  <p className={`${c.small} ${c.faint}`}>
                    {activePreset
                      ? activePreset.note
                      : "Custom tuning — adjust any slider below or return to Recommended."}
                  </p>
                </div>
                {!isDefaultControls && (
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                    onClick={() => setControls({ ...controlDefaults })}
                  >
                    Reset to recommended
                  </button>
                )}
              </div>

              <div className={styles.presets} role="group" aria-label="Tuning presets">
                {controlPresets.map((preset) => {
                  const on = activePreset?.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={styles.preset}
                      aria-pressed={on}
                      data-on={on || undefined}
                      onClick={() => setControls({ ...preset.values })}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className={styles.knobsToggle}
                aria-expanded={showKnobs}
                onClick={() => setShowKnobs((v) => !v)}
              >
                <span>{showKnobs ? "Hide individual knobs" : `Fine-tune individual knobs (${controlSpecs.length})`}</span>
                <span className={`${c.small} ${c.faint}`}>
                  {activePreset ? activePreset.label : "Custom"}
                </span>
              </button>

              {showKnobs && (
                <div className={styles.knobs}>
                  {controlSpecs.map((ctrl) => {
                    const value = controls[ctrl.key] ?? ctrl.default;
                    const isDef = Math.abs(value - ctrl.default) < 1e-6;
                    const rangeId = `${uid}-ctrl-${ctrl.key}`;
                    return (
                      <div key={ctrl.key} className={styles.knob}>
                        <div className={styles.knobHead}>
                          <label htmlFor={rangeId} className={styles.knobName}>
                            {ctrl.label}
                            <span>{ctrl.short}</span>
                          </label>
                          <span className={`${styles.knobValue} num`} data-custom={!isDef || undefined}>
                            {formatKnob(ctrl.key, value)}
                            {isDef && <small>default</small>}
                          </span>
                        </div>
                        <p className={styles.knobDesc}>{ctrl.description}</p>
                        <input
                          id={rangeId}
                          type="range"
                          className={styles.slider}
                          min={ctrl.min}
                          max={ctrl.max}
                          step={ctrl.step}
                          value={value}
                          onChange={(e) =>
                            setControls((prev) => ({ ...prev, [ctrl.key]: Number(e.target.value) }))
                          }
                        />
                        <div className={styles.knobEnds}>
                          <span>{ctrl.lowLabel}</span>
                          <span>{ctrl.highLabel}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </fieldset>

        {/* ---------------------------------------------------------------- options */}
        <fieldset className={styles.group} disabled={disabled}>
          <legend className={styles.legend}>Options</legend>
          <label className={`${styles.label} ${styles.seed}`}>
            Seed <span>optional</span>
            <input
              className="field num"
              inputMode="numeric"
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              placeholder="Random"
              autoComplete="off"
            />
          </label>
        </fieldset>
      </div>

      {/* ---------------------------------------------------------------- summary / job */}
      <aside className={styles.aside} aria-label="Summary">
        {job && (
          <section className={`${c.panel} ${styles.jobPanel}`} aria-labelledby={`${uid}-job`}>
            <div className={styles.jobHead}>
              <h2 id={`${uid}-job`} className={styles.asideTitle}>
                {job.title}
              </h2>
              <Link href={`/charts/${job.id}`} className={c.sectionLink}>
                Details <ArrowRight size={14} />
              </Link>
            </div>
            <JobProgress
              chart={job}
              pollError={pollError}
              onCancel={cancel}
              cancelling={cancelling}
              actionError={actionError}
            />
          </section>
        )}

        <section className={`${c.panel} ${styles.summary}`} aria-labelledby={`${uid}-summary`}>
          <h2 id={`${uid}-summary`} className={styles.asideTitle}>
            {job && !jobActive ? "Make another" : "Summary"}
          </h2>

          <dl className={styles.summaryList}>
            <div>
              <dt>Model</dt>
              <dd>{activeModel.name}</dd>
            </div>
            {activeModel.supportsControls && (
              <div>
                <dt>Tuning</dt>
                <dd>{activePreset ? activePreset.label : "Custom"}</dd>
              </div>
            )}
            <div>
              <dt>Charts</dt>
              <dd>{selected.length ? selected.join(", ") : "None picked"}</dd>
            </div>
            <div>
              <dt>Billed length</dt>
              <dd className="num">
                {estimate ? `${estimate.billedSeconds} s` : estimating ? "Reading…" : "—"}
              </dd>
            </div>
            <div>
              <dt>Per chart</dt>
              <dd>{estimate ? <Credits cents={estimate.perChartCents} word={false} /> : "—"}</dd>
            </div>
          </dl>

          <p className={styles.cost} aria-live="polite">
            {costCents != null ? (
              <>
                This will use <Credits cents={costCents} word={false} /> of your{" "}
                <Credits cents={balanceCents} word={false} /> credits.
              </>
            ) : (
              <>
                You have <Credits cents={balanceCents} />. Choose a song to see the cost.
              </>
            )}
          </p>
          {overBalance && (
            <p className={c.error} role="alert">
              That&apos;s more than your balance. Pick fewer difficulties or a shorter song.
            </p>
          )}

          {jobActive && (
            <p className={`${c.small} ${c.muted}`}>
              One chart job at a time. Wait for this one to finish, or cancel it.
            </p>
          )}

          <button
            type="submit"
            className={`${ui.pill} ${ui.pillLight} ${ui.pillLg} ${c.btnLight} ${styles.submit}`}
            disabled={disabled || !file || !estimate || !selected.length || overBalance}
            aria-busy={submitting || undefined}
          >
            {submitLabel}
          </button>

          {submitError && (
            <p className={c.error} role="alert">
              {submitError}
            </p>
          )}
          <p className={`${c.small} ${c.faint}`}>
            Credits are taken when the job starts. Failed or cancelled jobs are refunded in full.
          </p>
        </section>
      </aside>
    </form>
  );
}
