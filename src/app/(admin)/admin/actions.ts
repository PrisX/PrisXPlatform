"use server";

import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { reasonLabel } from "@/components/admin/labels";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/admin";
import {
  AdminActionError,
  adjustCredits,
  cancelJobAsAdmin,
  cleanReason,
  recheckAccess,
  revokeAllKeys,
  suspendUser,
  unsuspendUser,
} from "@/lib/admin-actions";
import { parseAdjustAmount } from "@/lib/admin-amount";
import {
  CodeError,
  createCreditCode,
  createReferralCode,
  setCreditCodeRevoked,
  setReferralCodeRevoked,
} from "@/lib/codes";
import { originLog } from "@/lib/origin";
import { formatUsd } from "@/lib/pricing";

/*
 * Server actions for /admin. Each one checks requireAdmin() before reading its input, and every
 * change writes an audit_event row (see src/lib/admin-actions.ts).
 */

export type ActionResult = { status: "idle" } | { status: "ok"; message: string; at: number } | { status: "error"; message: string; at: number };

const ok = (message: string): ActionResult => ({ status: "ok", message, at: Date.now() });
const fail = (message: string): ActionResult => ({ status: "error", message, at: Date.now() });

async function attempt(run: () => Promise<string>): Promise<ActionResult> {
  try {
    const message = await run();
    refresh();
    return ok(message);
  } catch (error) {
    if (error instanceof AdminActionError || error instanceof CodeError) return fail(error.message);
    console.error("admin action failed", error);
    return fail("Something went wrong. Nothing may have changed; reload to check.");
  }
}

const text = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
};

async function targetUser(id: string) {
  const [row] = await db().select({ id: schema.user.id, name: schema.user.name }).from(schema.user).where(eq(schema.user.id, id));
  if (!row) throw new AdminActionError("No user with that id.");
  return row;
}

export async function adjustCreditsAction(_previous: ActionResult, form: FormData): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const target = await targetUser(text(form, "userId"));
    const amount = parseAdjustAmount(text(form, "amount"));
    if (!amount.ok) throw new AdminActionError(amount.message);
    const reason = cleanReason(text(form, "reason"));
    const balance = await adjustCredits(admin.id, target.id, amount.cents, reason);
    const verb = amount.cents > 0 ? "Added" : "Removed";
    return `${verb} $${formatUsd(Math.abs(amount.cents))}. ${target.name}'s balance is now $${formatUsd(balance)}.`;
  });
}

export async function recheckAccessAction(userId: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const target = await targetUser(userId);
    const result = await recheckAccess(admin.id, target.id);
    return result.granted
      ? "Checked with Discord: access granted."
      : `Checked with Discord: refused (${reasonLabel(result.reason).toLowerCase()}).`;
  });
}

export async function suspendAction(_previous: ActionResult, form: FormData): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const target = await targetUser(text(form, "userId"));
    await suspendUser(admin.id, target.id, cleanReason(text(form, "reason")));
    return `${target.name} is suspended. Their next request is refused.`;
  });
}

export async function unsuspendAction(_previous: ActionResult, form: FormData): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const target = await targetUser(text(form, "userId"));
    await unsuspendUser(admin.id, target.id, cleanReason(text(form, "reason")));
    return `${target.name}'s suspension is lifted. The Discord check applies again.`;
  });
}

export async function revokeKeysAction(userId: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const target = await targetUser(userId);
    const n = await revokeAllKeys(admin.id, target.id);
    if (n === 0) throw new AdminActionError("There were no active keys to revoke.");
    return `Revoked ${n} ${n === 1 ? "key" : "keys"}.`;
  });
}

export async function cancelJobAction(jobId: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const [job] = await db().select().from(schema.chartJob).where(eq(schema.chartJob.id, jobId));
    if (!job) throw new AdminActionError("No job with that id.");
    const after = await cancelJobAsAdmin(admin.id, job);
    if (after.status === "succeeded") return "The job finished before the cancel reached the origin.";
    return after.refundedCents > 0
      ? `Cancelled and refunded $${formatUsd(after.refundedCents)}.`
      : `The job is ${after.status}.`;
  });
}

/** The origin's generation log for a job, fetched again. Null when it isn't available. */
export async function jobLogAction(jobId: string): Promise<{ log: string | null; at: number }> {
  await requireAdmin();
  const [job] = await db()
    .select({ originJobId: schema.chartJob.originJobId })
    .from(schema.chartJob)
    .where(eq(schema.chartJob.id, jobId));
  const log = job?.originJobId ? await originLog(job.originJobId) : null;
  return { log, at: Date.now() };
}

// ---------------------------------------------------------------- codes

export async function createReferralCodeAction(_previous: ActionResult, form: FormData): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const created = await createReferralCode(admin.id, {
      code: text(form, "code"),
      maxUses: text(form, "maxUses"),
      expiresAt: text(form, "expiresAtIso") || text(form, "expiresAt"),
      note: text(form, "note"),
    });
    return `Created invite code ${created.code}.`;
  });
}

export async function toggleReferralCodeAction(codeId: string, revoke: boolean): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const code = await setReferralCodeRevoked(admin.id, codeId, revoke);
    return revoke ? `Revoked invite code ${code}.` : `Restored invite code ${code}.`;
  });
}

export async function createCreditCodeAction(_previous: ActionResult, form: FormData): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const created = await createCreditCode(admin.id, {
      code: text(form, "code"),
      amount: text(form, "amount"),
      maxUses: text(form, "maxUses"),
      expiresAt: text(form, "expiresAtIso") || text(form, "expiresAt"),
      note: text(form, "note"),
    });
    return `Created credit code ${created.code} for $${formatUsd(created.amountCents)}.`;
  });
}

export async function toggleCreditCodeAction(codeId: string, revoke: boolean): Promise<ActionResult> {
  const admin = await requireAdmin();
  return attempt(async () => {
    const code = await setCreditCodeRevoked(admin.id, codeId, revoke);
    return revoke ? `Revoked credit code ${code}.` : `Restored credit code ${code}.`;
  });
}
