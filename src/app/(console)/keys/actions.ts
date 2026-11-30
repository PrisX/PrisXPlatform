"use server";

import { revalidatePath } from "next/cache";
import { createApiKey, revokeApiKey } from "@/lib/apikeys";
import { ApiError } from "@/lib/errors";
import { requireUser } from "@/lib/session";

export type CreateKeyState =
  | { status: "idle" }
  | { status: "created"; id: string; name: string; key: string }
  | { status: "error"; message: string };

/** Creates a key for the signed-in user. The full key is returned here once and never stored. */
export async function createKeyAction(_previous: CreateKeyState, formData: FormData): Promise<CreateKeyState> {
  const user = await requireUser();
  const raw = formData.get("name");
  const name = (typeof raw === "string" ? raw : "").trim().slice(0, 64) || "Untitled key";
  try {
    const { key, id } = await createApiKey(user.id, name);
    revalidatePath("/keys");
    return { status: "created", id, name, key };
  } catch (error) {
    if (error instanceof ApiError) return { status: "error", message: error.message };
    throw error;
  }
}

/** Revokes one of the signed-in user's keys. Requests using it fail from then on. */
export async function revokeKeyAction(keyId: string): Promise<{ ok: boolean; message?: string }> {
  const user = await requireUser();
  if (typeof keyId !== "string" || !keyId) return { ok: false, message: "No key given." };
  const ok = await revokeApiKey(user.id, keyId);
  revalidatePath("/keys");
  return ok ? { ok } : { ok, message: "That key was already revoked, or it isn't yours." };
}
