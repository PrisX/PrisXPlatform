import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { ApiError } from "@/lib/errors";
import { originRlhfValidateEdit } from "@/lib/origin";
import { verifyAssignmentToken } from "@/lib/rlhf";
import { assembleClipMaidata, type RlhfEditMode, validateSimaiSnippetBasic } from "@/lib/rlhf-simai";
import { consoleUserId, handle, json } from "../../shared";

/**
 * POST /api/console/rlhf/validate — checks a user's edited simai snippet locally and (when online)
 * runs real HandSim 3.0 + Strict Slide Auditor feedback on the origin.
 */
export async function POST(request: Request) {
  return handle(async () => {
    const userId = await consoleUserId();
    let body: { token?: string; snippet?: string; editMode?: string };
    try {
      body = (await request.json()) as { token?: string; snippet?: string; editMode?: string };
    } catch {
      throw new ApiError("invalid_request_error", "Send a JSON body.");
    }
    if (!body.token || typeof body.snippet !== "string") {
      throw new ApiError("invalid_request_error", "token and snippet are required.");
    }
    const payload = await verifyAssignmentToken(body.token, userId);
    const [clip] = await db()
      .select()
      .from(schema.rlhfClip)
      .where(eq(schema.rlhfClip.id, payload.c))
      .limit(1);
    if (!clip) throw new ApiError("not_found_error", "RLHF clip not found.");

    const swapped = payload.s;
    let mode: RlhfEditMode = "edit_a";
    if (body.editMode === "rewrite") mode = "rewrite";
    else if (body.editMode === "edit_left") mode = swapped ? "edit_b" : "edit_a";
    else if (body.editMode === "edit_right") mode = swapped ? "edit_a" : "edit_b";

    const basic = validateSimaiSnippetBasic(body.snippet, mode, clip.snippetA, clip.snippetB, { requireDiff: false });
    if (!basic.ok) {
      return json({ ok: false, error: basic.error, note_count: basic.noteCount, audit: null });
    }
    const diffCheck = validateSimaiSnippetBasic(body.snippet, mode, clip.snippetA, clip.snippetB, { requireDiff: true });

    const maidata = assembleClipMaidata(clip.headerTemplate, clip.slot, body.snippet);
    const audit = await originRlhfValidateEdit(maidata, clip.slot);
    if (audit && !audit.ok) {
      return json({ ok: false, error: audit.error, note_count: basic.noteCount, audit });
    }

    const warnings = [...(audit?.warnings ?? [])];
    if (!diffCheck.ok && diffCheck.error) {
      warnings.push(diffCheck.error);
    }

    return json({
      ok: true,
      error: null,
      note_count: audit?.note_count ?? basic.noteCount,
      audit: audit ? { ...audit, warnings } : warnings.length > 0 ? { ok: true, error: null, warnings } : null,
    });
  });
}
