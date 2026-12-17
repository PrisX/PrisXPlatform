/**
 * Isomorphic simai snippet validator & maidata assembler shared by the /rlhf client editor
 * and the /api/console/rlhf/* server routes.
 */

export const RLHF_REASON_OPTIONS = [
  { id: "timing", label: "採音較準 / Better timing" },
  { id: "hand_flow", label: "手順較順 / Smoother hands" },
  { id: "pattern_fun", label: "配置較有趣 / Better patterns" },
  { id: "slide_feel", label: "滑星流暢 / Cleaner slides" },
  { id: "muri_or_graze", label: "有無理或蹭星 / Muri or graze" },
  { id: "awkward_leadin", label: "刷鍵/引導怪 / Awkward lead-in" },
  { id: "boring", label: "過於單調 / Too repetitive" },
] as const;

export type RlhfReasonId = (typeof RLHF_REASON_OPTIONS)[number]["id"];
export type RlhfEditMode = "none" | "edit_a" | "edit_b" | "rewrite";

const VALID_REASON_SET = new Set<string>(RLHF_REASON_OPTIONS.map((r) => r.id));

export function filterValidReasons(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of input) {
    if (typeof item === "string" && VALID_REASON_SET.has(item) && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

/** Strips whitespace and trailing E so trivial whitespace edits are caught cleanly. */
export function normalizeSimaiSnippet(snippet: string): string {
  return snippet
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\|\|.*$/, "").trim())
    .join("")
    .replace(/\s+/g, "")
    .replace(/E$/i, "");
}

/** Ensures a snippet ends cleanly with `,E` for Web mai Chart X and Origin parsing. */
export function ensureSimaiTerminator(snippet: string): string {
  const trimmed = snippet.trim();
  if (!trimmed) return "";
  if (/(?:^|,|\s)E\s*$/i.test(trimmed)) return trimmed;
  return trimmed.endsWith(",") ? `${trimmed}\nE` : `${trimmed},\nE`;
}

/** Assembles a complete playable maidata.txt from the locked clip header + user snippet. */
export function assembleClipMaidata(headerTemplate: string, slot: number, snippet: string): string {
  const cleanHeader = headerTemplate
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter((line) => !line.startsWith(`&inote_${slot}=`))
    .join("\n")
    .trimEnd();
  const body = ensureSimaiTerminator(snippet);
  return `${cleanHeader}\n&inote_${slot}=${body}\n`;
}

function balancedPairs(text: string): string | null {
  const pairs: Record<string, string> = { "(": ")", "{": "}", "[": "]" };
  const closeToOpen: Record<string, string> = { ")": "(", "}": "{", "]": "[" };
  const stack: string[] = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (pairs[ch]) {
      stack.push(ch);
    } else if (closeToOpen[ch]) {
      if (stack.pop() !== closeToOpen[ch]) {
        return `Unmatched closing "${ch}" near character ${i + 1}.`;
      }
    }
  }
  if (stack.length > 0) {
    return `Unclosed "${stack[stack.length - 1]}" in simai snippet.`;
  }
  return null;
}

/** Rough structural note count (buttons 1..8 and touch sensors A1..E8 / C) outside tempo/div/dur tokens. */
export function estimateSimaiNoteCount(snippet: string): number {
  const stripped = snippet
    .replace(/\([^)]*\)/g, "")
    .replace(/\{[^}]*\}/g, "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\|\|[^\n]*/g, "");
  const cells = stripped.split(",");
  let count = 0;
  for (const rawCell of cells) {
    const cell = rawCell.trim();
    if (!cell || /^E$/i.test(cell)) continue;
    const parts = cell.split("/");
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      // Touch sensor note: A1..E8 or C / C1 / C2
      if (/^(?:[ABDE][1-8]|C[12]?)(?:h|f|b|x|$)/i.test(p)) {
        count += 1;
        continue;
      }
      // Single button / slide / hold / break: starts with 1..8
      if (/^[1-8]/.test(p)) {
        // Shorthand simultaneous taps like "18" or "27b"
        const shorthand = p.match(/^([1-8]{2,})[bx]*$/i);
        if (shorthand) {
          count += shorthand[1].length;
        } else {
          count += 1;
        }
      }
    }
  }
  return count;
}

function charDiffCount(a: string, b: string): number {
  let diff = Math.abs(a.length - b.length);
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if (a[i] !== b[i]) diff++;
  }
  return diff;
}

export type BasicEditCheck = {
  ok: boolean;
  error: string | null;
  noteCount: number;
};

/**
 * Validates that a user-submitted edit or rewrite is non-trivial, syntactically well-formed,
 * and meaningfully distinct from the starting chart(s).
 */
export function validateSimaiSnippetBasic(
  snippet: string,
  editMode: RlhfEditMode,
  baselineA: string,
  baselineB: string,
  opts?: { requireDiff?: boolean },
): BasicEditCheck {
  if (editMode === "none") return { ok: true, error: null, noteCount: 0 };
  const requireDiff = opts?.requireDiff ?? true;
  const raw = snippet.trim();
  if (!raw) return { ok: false, error: "Chart snippet cannot be empty.", noteCount: 0 };
  if (raw.length > 24_000) return { ok: false, error: "Chart snippet is too large (max 24 KB).", noteCount: 0 };
  if (/^&(?:title|artist|wholebpm|first|lv_|des_|inote_)/im.test(raw)) {
    return {
      ok: false,
      error: "Edit only the simai note body — do not include &title / &inote headers.",
      noteCount: 0,
    };
  }

  const pairErr = balancedPairs(raw);
  if (pairErr) return { ok: false, error: pairErr, noteCount: 0 };

  const noteCount = estimateSimaiNoteCount(raw);
  const minNotes = editMode === "rewrite" ? 6 : 4;
  if (noteCount < minNotes) {
    return {
      ok: false,
      error: `Please place at least ${minNotes} notes in this segment (detected ${noteCount}).`,
      noteCount,
    };
  }

  if (!requireDiff) {
    return { ok: true, error: null, noteCount };
  }

  const norm = normalizeSimaiSnippet(raw);
  const normA = normalizeSimaiSnippet(baselineA);
  const normB = normalizeSimaiSnippet(baselineB);

  if (editMode === "edit_a" && charDiffCount(norm, normA) < 4) {
    return {
      ok: false,
      error: "Your edited version is almost identical to Version A — make a real chart change before submitting.",
      noteCount,
    };
  }
  if (editMode === "edit_b" && charDiffCount(norm, normB) < 4) {
    return {
      ok: false,
      error: "Your edited version is almost identical to Version B — make a real chart change before submitting.",
      noteCount,
    };
  }
  if (editMode === "rewrite" && (charDiffCount(norm, normA) < 10 || charDiffCount(norm, normB) < 10)) {
    return {
      ok: false,
      error: "A scratch rewrite must be substantially original (different from both Version A and Version B).",
      noteCount,
    };
  }
  return { ok: true, error: null, noteCount };
}
