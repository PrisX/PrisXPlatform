"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type DragEvent, type FormEvent } from "react";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { Credits } from "@/components/console/Credits";
import { ArrowRight, CloseIcon, UploadIcon } from "@/components/console/Icons";
import { JobProgress } from "@/components/console/JobProgress";
import { formatDuration } from "@/components/console/Page";
import { errorMessage, type ChartObject } from "@/components/console/types";
import { postForm } from "@/components/console/upload";
import { isTerminalStatus, useChartJob } from "@/components/console/useChartJob";
import { probeAudioFile } from "@/lib/audio-probe";
import {
  AUDIO_EXTENSIONS,
  type ChartControls,
  type ControlKey,
  DEFAULT_LEVEL,
  DEFAULT_MODEL,
  DIFFICULTIES,
  type Difficulty,
  MAX_AUDIO_BYTES,
  MAX_AUDIO_SECONDS,
  MODELS,
  type ModelId,
  MPR22_CONTROLS,
  MPR22_CONTROL_DEFAULTS,
  MPR22_PRESETS,
  type Mpr30ChartControls,
  type Mpr30Charter,
  type Mpr30Era,
  type Mpr30Version,
  MPR30_CHARTERS,
  MPR30_CONTROLS,
  MPR30_CONTROL_DEFAULTS,
  MPR30_ERAS,
  MPR30_PRESETS,
  MPR30_RHYTHM_MODES,
  MPR30_VERSIONS,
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

function controlsEqual(a: ChartControls, b: ChartControls): boolean {
  return MPR22_CONTROLS.every((ctrl) => Math.abs(a[ctrl.key] - b[ctrl.key]) < 1e-6);
}

function matchPreset(controls: ChartControls) {
  return MPR22_PRESETS.find((p) => controlsEqual(controls, p.values)) ?? null;
}

function mpr30Equal(a: Mpr30ChartControls, b: Mpr30ChartControls): boolean {
  return (
    a.rhythm_mode === b.rhythm_mode &&
    a.era === b.era &&
    a.version === b.version &&
    a.charter === b.charter &&
    MPR30_CONTROLS.every((ctrl) => Math.abs(a[ctrl.key] - b[ctrl.key]) < 1e-6)
  );
}

function matchMpr30Preset(controls: Mpr30ChartControls) {
  return MPR30_PRESETS.find((p) => mpr30Equal(controls, p.values)) ?? null;
}

function mpr30Payload(controls: Mpr30ChartControls): Record<string, number | string> | null {
  const out: Record<string, number | string> = {};
  if (controls.rhythm_mode !== MPR30_CONTROL_DEFAULTS.rhythm_mode) out.rhythm_mode = controls.rhythm_mode;
  if (controls.era !== "auto") out.era = controls.era;
  if (controls.version !== "auto") out.version = controls.version;
  if (controls.charter !== "auto") out.charter = controls.charter;
  for (const ctrl of MPR30_CONTROLS) {
    if (Math.abs(controls[ctrl.key] - ctrl.default) >= 1e-6) out[ctrl.key] = controls[ctrl.key];
  }
  return Object.keys(out).length ? out : null;
}

function formatKnob(key: ControlKey | string, val: number): string {
  const fixed = val.toFixed(2);
  if (key === "fine_subdivision_bias" && val > 0) return `+${fixed}`;
  return fixed;
}

export function Playground({ initialJob, balanceCents }: { initialJob: ChartObject | null; balanceCents: number }) {
  const router = useRouter();
  const uid = useId();
  const input = useRef<HTMLInputElement>(null);
  const estimateRun = useRef(0);

  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [estimating, setEstimating] = useState(false);

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [model, setModel] = useState<ModelId>(DEFAULT_MODEL);
  const [controls, setControls] = useState<ChartControls>({ ...MPR22_CONTROL_DEFAULTS });
  const [controls30, setControls30] = useState<Mpr30ChartControls>({ ...MPR30_CONTROL_DEFAULTS });
  const [showKnobs, setShowKnobs] = useState(false);
  const [showStyle, setShowStyle] = useState(false);
  const [charts, setCharts] = useState(initialLevels);
  const [rerank, setRerank] = useState(false);
  const [seed, setSeed] = useState("");

  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { job, setJob, pollError, cancel, cancelling, actionError } = useChartJob(initialJob);
  const jobActive = job != null && !isTerminalStatus(job.status);

  const activeModel = MODELS.find((m) => m.id === model) ?? MODELS[0];
  const supportsRerank = (activeModel.rerank as readonly string[]).includes("handsim2");
  const activePreset = matchPreset(controls);
  const isDefaultControls = controlsEqual(controls, MPR22_CONTROL_DEFAULTS);
  const activePreset30 = matchMpr30Preset(controls30);
  const isDefaultControls30 = mpr30Equal(controls30, MPR30_CONTROL_DEFAULTS);
  const hasStyle30 =
    controls30.era !== "auto" || controls30.version !== "auto" || controls30.charter !== "auto";

  const selected = DIFFICULTIES.filter((d) => charts[d].on);
  const costCents = estimate ? estimate.perChartCents * selected.length : null;
  const overBalance = costCents != null && costCents > balanceCents;
  const submitting = uploadPct != null;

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
    form.set("charts", JSON.stringify(list));
    form.set("model", model);
    if (title.trim()) form.set("title", title.trim());
    if (artist.trim()) form.set("artist", artist.trim());
    form.set("rerank", supportsRerank && rerank ? "handsim2" : "none");
    if (model === "mpr-3.0") {
      const payload = mpr30Payload(controls30);
      if (payload) form.set("controls", JSON.stringify(payload));
    } else if (model === "mpr-2.2" && !isDefaultControls) {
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
            Model <span>MPR 3.0 Maestro is the flagship default; MPR 2.2 and 2.0 remain available to compare</span>
          </legend>
          <div className={styles.models} role="radiogroup" aria-label="Model">
            {MODELS.map((m) => {
              const on = m.id === model;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  className={styles.modelCard}
                  data-on={on || undefined}
                  data-featured={m.id === DEFAULT_MODEL || undefined}
                  onClick={() => setModel(m.id)}
                >
                  <div className={styles.modelHead}>
                    <span className={styles.modelName}>{m.name}</span>
                    <span className={styles.modelBadge} data-primary={m.id === DEFAULT_MODEL || undefined}>
                      {m.badge}
                    </span>
                  </div>
                  <p className={styles.modelDesc}>{m.description}</p>
                </button>
              );
            })}
          </div>

          {model === "mpr-3.0" && (
            <div className={styles.tuning}>
              <div className={styles.tuningHead}>
                <div>
                  <p className={styles.tuningTitle}>Maestro tuning</p>
                  <p className={`${c.small} ${c.faint}`}>
                    {activePreset30
                      ? activePreset30.note
                      : "Custom Maestro tuning — adjust rhythm mode, era/charter or sliders below."}
                  </p>
                </div>
                {!isDefaultControls30 && (
                  <button
                    type="button"
                    className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                    onClick={() => setControls30({ ...MPR30_CONTROL_DEFAULTS })}
                  >
                    Reset to Gold Precision
                  </button>
                )}
              </div>

              <div className={styles.presets} role="group" aria-label="Maestro presets">
                {MPR30_PRESETS.map((preset) => {
                  const on = activePreset30?.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={styles.preset}
                      aria-pressed={on}
                      data-on={on || undefined}
                      onClick={() => setControls30({ ...preset.values })}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className={styles.modeRow} role="radiogroup" aria-label="Rhythm mode">
                {MPR30_RHYTHM_MODES.map((rm) => {
                  const on = controls30.rhythm_mode === rm.id;
                  return (
                    <button
                      key={rm.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      className={styles.modeCard}
                      data-on={on || undefined}
                      onClick={() => setControls30((prev) => ({ ...prev, rhythm_mode: rm.id }))}
                    >
                      <span className={styles.modeName}>{rm.label}</span>
                      <span className={styles.modeNote}>{rm.note}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className={styles.knobsToggle}
                aria-expanded={showStyle}
                onClick={() => setShowStyle((v) => !v)}
              >
                <span>{showStyle ? "Hide Era / Version / Charter" : "Era, Version & Official Charter (optional)"}</span>
                <span className={`${c.small} ${c.faint}`}>
                  {hasStyle30
                    ? [controls30.era, controls30.version, controls30.charter]
                        .filter((x) => x !== "auto")
                        .join(" · ")
                    : "Pure Audio"}
                </span>
              </button>

              {showStyle && (
                <div className={styles.styleGrid}>
                  <label className={styles.label}>
                    Era <span>optional</span>
                    <select
                      className="field"
                      value={controls30.era}
                      onChange={(e) =>
                        setControls30((prev) => ({ ...prev, era: e.target.value as Mpr30Era }))
                      }
                    >
                      {MPR30_ERAS.map((era) => (
                        <option key={era.id} value={era.id}>
                          {era.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.label}>
                    Version <span>optional</span>
                    <select
                      className="field"
                      value={controls30.version}
                      onChange={(e) =>
                        setControls30((prev) => ({ ...prev, version: e.target.value as Mpr30Version }))
                      }
                    >
                      {MPR30_VERSIONS.map((ver) => (
                        <option key={ver} value={ver}>
                          {ver === "auto" ? "Auto (Pure Audio)" : ver}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.label}>
                    Charter <span>optional</span>
                    <select
                      className="field"
                      value={controls30.charter}
                      onChange={(e) =>
                        setControls30((prev) => ({ ...prev, charter: e.target.value as Mpr30Charter }))
                      }
                    >
                      {MPR30_CHARTERS.map((ch) => (
                        <option key={ch} value={ch}>
                          {ch === "auto" ? "Auto (Pure Audio)" : ch}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}

              <button
                type="button"
                className={styles.knobsToggle}
                aria-expanded={showKnobs}
                onClick={() => setShowKnobs((v) => !v)}
              >
                <span>{showKnobs ? "Hide individual knobs" : "Fine-tune individual knobs (7)"}</span>
                <span className={`${c.small} ${c.faint}`}>
                  {activePreset30 ? activePreset30.label : "Custom"}
                </span>
              </button>

              {showKnobs && (
                <div className={styles.knobs}>
                  {MPR30_CONTROLS.map((ctrl) => {
                    const value = controls30[ctrl.key];
                    const isDef = Math.abs(value - ctrl.default) < 1e-6;
                    const rangeId = `${uid}-ctrl30-${ctrl.key}`;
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
                            setControls30((prev) => ({ ...prev, [ctrl.key]: Number(e.target.value) }))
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

          {model === "mpr-2.2" && (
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
                    onClick={() => setControls({ ...MPR22_CONTROL_DEFAULTS })}
                  >
                    Reset to recommended
                  </button>
                )}
              </div>

              <div className={styles.presets} role="group" aria-label="Tuning presets">
                {MPR22_PRESETS.map((preset) => {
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
                <span>{showKnobs ? "Hide individual knobs" : "Fine-tune individual knobs (6)"}</span>
                <span className={`${c.small} ${c.faint}`}>
                  {activePreset ? activePreset.label : "Custom"}
                </span>
              </button>

              {showKnobs && (
                <div className={styles.knobs}>
                  {MPR22_CONTROLS.map((ctrl) => {
                    const value = controls[ctrl.key];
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
          {supportsRerank && (
            <div className={styles.switchRow}>
              <button
                type="button"
                role="switch"
                aria-checked={rerank}
                aria-labelledby={`${uid}-rerank`}
                aria-describedby={`${uid}-rerank-note`}
                className={styles.switch}
                onClick={() => setRerank((v) => !v)}
              >
                <span />
              </button>
              <div>
                <p id={`${uid}-rerank`} className={styles.switchLabel}>
                  HandSim 2.0 reranking (experimental, MPR 2.0 only)
                </p>
                <p id={`${uid}-rerank-note`} className={`${c.small} ${c.faint}`}>
                  Reranks MPR 2.0 candidates with a simulation of hand movement. MPR 3.0 and MPR 2.2 already have
                  embodied two-hand modeling built directly into the decoder.
                </p>
              </div>
            </div>
          )}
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
                <dd>
                  {model === "mpr-3.0"
                    ? activePreset30
                      ? activePreset30.label
                      : "Custom"
                    : activePreset
                      ? activePreset.label
                      : "Custom"}
                </dd>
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
