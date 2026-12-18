/**
 * Platform news / release notes and Sonata 4.1 Model Card benchmark data.
 * Figures are drawn directly from the 16-song Modern DX Eval v2.1 benchmark run
 * (`eval_v2_sft_s800_v2.json` vs `eval_v21_mpr41_base_s3000.json`).
 */

export type NewsCategory = "Release" | "Research" | "Platform";

export type NewsEntry = {
  id: string;
  date: string;
  category: NewsCategory;
  title: string;
  summary: string;
  highlights: string[];
  cta?: { label: string; href: string };
};

export const NEWS_ENTRIES: readonly NewsEntry[] = [
  {
    id: "kurumai-player-and-region-studio",
    date: "2026-12-18",
    category: "Platform",
    title: "KuruMai Engine & Interactive Region Studio (Beta)",
    summary:
      "PrisX Platform now runs on KuruMai — our own WebGPU/WebGL2 maimai DX chart player, playable simulator, and osu!lazer-style visual editor — powering chart previews, RLHF Arena editing, and the new Sonata 4.1 Region Studio.",
    highlights: [
      "Full replacement of the legacy embedded player across Chart Previews, RLHF Arena (player + visual editor), and Region Studio with KuruMai (WebGPU → WebGL2 → Canvas 2D).",
      "Interactive manual gameplay mode with DX scoring, cover art & PV video packaging inside result.zip, and native sample-accurate WebAudio region looping.",
      "Region Studio (Beta) lets you scrub directly in KuruMai, frame 1–12 bars, and generate 3 Sonata 4.1 rewrite proposals with HandSim 3.0 stitch auditing in ~3 seconds.",
    ],
    cta: { label: "Open Charts", href: "/charts" },
  },
  {
    id: "sonata-4-1-sft-rlhf",
    date: "2026-12-17",
    category: "Release",
    title: "Sonata 4.1 SFT is now the default model — plus the RLHF Arena",
    summary:
      "We are retiring MPR 2.5, 2.2 and 2.0 from new chart generation and promoting Sonata 4.1 SFT (124M) to the platform default, with Sonata 4.1 Base available alongside it. Alongside this release, we are opening the RLHF Arena so closed-beta players can compare short 4-bar clips, fix phrasing directly in simai, and earn credits with no daily cap.",
    highlights: [
      "Sonata 4.1 SFT achieves 0/16 infeasible charts, 0/16 hand overloads, 0.290 median HandSim 3.0 awkwardness (lower than human GT 0.403), and a 53% reduction in strict slide defects over Base.",
      "New 33-sensor decoder guards block stacked same-star slide branches, prevent Touch hits on launching slide sensors, and eliminate mid-song Slide-Pass dead ends.",
      "RLHF Arena launches with tiered rewards: +$1.00 credits (1×) for blind A/B preference votes, +$5.00 (5×) for verified chart edits from A/B, and +$10.00 (10×) for verified scratch rewrites — with no daily cap.",
    ],
    cta: { label: "Open RLHF Arena", href: "/rlhf" },
  },
  {
    id: "sonata-4-1-physics-audit",
    date: "2026-12-16",
    category: "Research",
    title: "4-Bar Slide-First Architecture, 33-Sensor ArcadeStateV4 & HandSim 3.0",
    summary:
      "Sonata 4.1 replaces the earlier 2-bar ChoreoBase v2 pipeline with a 124M decoder built around 4-bar (16-beat) Slide-First phrases, explicit left/right hand tokens, and real-cabinet 33-sensor collision auditing.",
    highlights: [
      "Worst-4-bar peak awkwardness dropped 73% (4.83 → 1.31 mean) compared to pre-fix decoding while preserving 36.0% curved and compound slides.",
      "Joint MASTER → Re:MASTER escalation checks ensure requested Re:MASTER difficulties meaningfully escalate density and pattern structure instead of copying MASTER.",
      "Open-source inference & physics codebase prepared under Apache-2.0 (model weights remain hosted privately on PrisX Platform for now).",
    ],
    cta: { label: "Read the Model Card", href: "/models" },
  },
  {
    id: "aria-4-1-acoustics",
    date: "2026-12-03",
    category: "Platform",
    title: "Aria 4.1 Acoustic Prior & In-Browser Chart Preview",
    summary:
      "Every Sonata 4.1 job is conditioned on Aria 4.1's 200 Hz transient features, Mel-Band-RoFormer vocal separation, CQT-HPSS harmonic-percussive tracks, and MuQ semantic embeddings, and can be previewed right in the browser.",
    highlights: [
      "Median Onset F1 reaches 0.715 with a 1.016 note-count ratio against official DX reference charts.",
      "SHA-256 origin feature caching skips redundant vocal separation when regenerating different difficulties or seeds on the same track.",
    ],
    cta: { label: "Open Playground", href: "/playground" },
  },
] as const;

export type BenchmarkRow = {
  metric: string;
  unit: string;
  sft: string;
  base: string;
  gt: string;
  better: "lower" | "higher" | "target";
  note: string;
};

export const EVAL_V21_BENCHMARKS: readonly BenchmarkRow[] = [
  {
    metric: "Physically infeasible charts",
    unit: "charts",
    sft: "0 / 16",
    base: "0 / 16",
    gt: "0 / 16",
    better: "lower",
    note: "Zero HandSim 3.0 impossible reaches or multi-limb violations.",
  },
  {
    metric: "Multi-hand overloads",
    unit: "charts",
    sft: "0 / 16",
    base: "0 / 16",
    gt: "0 / 16",
    better: "lower",
    note: "Never demands more than two active hands at once.",
  },
  {
    metric: "HandSim 3.0 awkwardness (p50)",
    unit: "score",
    sft: "0.290",
    base: "0.299",
    gt: "0.403",
    better: "lower",
    note: "Median per-note ergonomic awkwardness across the 16-song DX suite.",
  },
  {
    metric: "Worst 4-bar peak awkwardness (p50)",
    unit: "score",
    sft: "1.197",
    base: "1.460",
    gt: "3.214",
    better: "lower",
    note: "Tail-risk smoothness check on the hardest 4-bar window of each chart.",
  },
  {
    metric: "Strict slide defects (p50)",
    unit: "per chart",
    sft: "5.05",
    base: "10.78",
    gt: "—",
    better: "lower",
    note: "53% fewer body-hit, stacked-branch and crossing flags than Base.",
  },
  {
    metric: "Onset alignment F1 (p50)",
    unit: "F1",
    sft: "0.715",
    base: "0.704",
    gt: "1.000",
    better: "higher",
    note: "Temporal rhythm recall and precision against official DX onsets.",
  },
  {
    metric: "Note density ratio (p50)",
    unit: "× GT",
    sft: "1.016",
    base: "1.028",
    gt: "1.000",
    better: "target",
    note: "Closest to 1.00 matches target level density without under- or over-charting.",
  },
  {
    metric: "Curved & compound slides",
    unit: "% slides",
    sft: "36.0%",
    base: "31.8%",
    gt: "38.2%",
    better: "target",
    note: "Rich geometric slide variety without sacrificing real-cabinet clarity.",
  },
  {
    metric: "Sub-40ms micro-jacks (p50)",
    unit: "% IOI",
    sft: "0.00%",
    base: "0.00%",
    gt: "0.00%",
    better: "lower",
    note: "Eliminates accidental 32nd-note teleport taps.",
  },
] as const;

export const MODEL_CARD_SPECS = [
  { label: "Architecture", value: "Aria 4.1 Acoustic Encoder + Sonata 4.1 Autoregressive Decoder (123.95M params)" },
  { label: "Phrase structure", value: "4-bar (16-beat) two-pass Slide-First → Note-Pass ordering" },
  { label: "Hand & physics model", value: "Explicit L / R / SWEEP tokens + 33-sensor ArcadeStateV4 + HandSim 3.0" },
  { label: "Audio conditioning", value: "Log-Mel, HTDemucs stems, MuQ-L8, CQT-HPSS, Mel-Band-RoFormer, 200 Hz transients" },
  { label: "Supported difficulties", value: "BASIC, ADVANCED, EXPERT, MASTER, Re:MASTER (target constant 1.0–15.0)" },
  { label: "Weights & code license", value: "Codebase Apache-2.0 · Weights hosted privately via PrisX Platform" },
] as const;

export const MODEL_CARD_LIMITATIONS = [
  "Short 2-note slide lead-ins can occasionally feel abrupt to veteran players (e.g. skipping an adjacent button before a slide star); active RLHF micro-edits target this directly.",
  "Extremely erratic live rubato or unquantized tempo changes may cause timing drift before the beat grid stabilizes.",
  "Very dense climax and outro aesthetics (such as custom thematic symmetry or deliberate gimmick charts) are not yet directly steerable via text prompts.",
] as const;
