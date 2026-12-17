/** Words for stored codes, shared by admin pages, client components and server actions. */

const REASON: Record<string, string> = {
  not_member: "Not in the server",
  missing_role: "No beta role",
  discord_error: "Discord didn't answer",
  no_discord_account: "No Discord account",
  invite_required: "Needs invite code",
  suspended: "Suspended",
};

export function reasonLabel(reason: string | null | undefined): string {
  if (!reason) return "Unknown reason";
  return REASON[reason] ?? reason.replace(/_/g, " ");
}

export const LEDGER_KIND: Record<string, string> = {
  grant: "Grant",
  charge: "Charge",
  refund: "Refund",
  adjust: "Adjustment",
  rlhf_reward: "RLHF Reward",
};

export const RERANK_LABEL: Record<string, string> = {
  none: "None",
  handsim2: "HandSim 2.0 (experimental)",
};
