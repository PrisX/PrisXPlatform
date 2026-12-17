import { ApiError } from "@/lib/errors";
import { submitRlhfFeedback } from "@/lib/rlhf";
import { consoleUserId, handle, json } from "../../shared";

const VALID_CHOICES = new Set(["left", "right", "tie", "both_bad"]);
const VALID_EDIT_MODES = new Set(["none", "edit_left", "edit_right", "rewrite"]);

/** POST /api/console/rlhf/submit — records a blind vote / chart edit and atomically awards credits. */
export async function POST(request: Request) {
  return handle(async () => {
    const userId = await consoleUserId();
    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      throw new ApiError("invalid_request_error", "Send a JSON body.");
    }

    const token = typeof body.token === "string" ? body.token : "";
    const uiChoice = typeof body.choice === "string" ? body.choice : "";
    const uiEditMode = typeof body.editMode === "string" ? body.editMode : "none";

    if (!token) throw new ApiError("invalid_request_error", "Missing RLHF assignment token.");
    if (!VALID_CHOICES.has(uiChoice)) {
      throw new ApiError("invalid_request_error", "choice must be one of left, right, tie, both_bad.");
    }
    if (!VALID_EDIT_MODES.has(uiEditMode)) {
      throw new ApiError("invalid_request_error", "editMode must be none, edit_left, edit_right, or rewrite.");
    }

    const result = await submitRlhfFeedback({
      userId,
      token,
      uiChoice: uiChoice as "left" | "right" | "tie" | "both_bad",
      reasons: body.reasons,
      uiEditMode: uiEditMode as "none" | "edit_left" | "edit_right" | "rewrite",
      editedSnippet: typeof body.editedSnippet === "string" ? body.editedSnippet : null,
      comment: typeof body.comment === "string" ? body.comment : null,
      listenLeftSec: typeof body.listenLeftSec === "number" ? body.listenLeftSec : 0,
      listenRightSec: typeof body.listenRightSec === "number" ? body.listenRightSec : 0,
    });
    return json(result, 201);
  });
}
