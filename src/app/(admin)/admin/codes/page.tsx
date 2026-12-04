import type { Metadata } from "next";
import { CodesManager } from "@/components/admin/CodesManager";
import { PageHead } from "@/components/console/Page";
import { listCreditCodes, listReferralCodes } from "@/lib/codes";
import { currentAdmin } from "../current-admin";

export const metadata: Metadata = { title: "Codes · Admin" };

export default async function AdminCodesPage() {
  await currentAdmin();
  const [referrals, credits] = await Promise.all([listReferralCodes(), listCreditCodes()]);

  return (
    <>
      <PageHead
        lead="Codes."
        rest="Invite access and beta credit grants."
        lede="Create referral codes for users without the Discord beta role, and promo codes users can redeem on their Credits page. Every code supports optional expiration and usage caps."
      />
      <CodesManager
        referralCodes={referrals.map((r) => ({
          ...r,
          expiresAt: r.expiresAt?.toISOString() ?? null,
          revokedAt: r.revokedAt?.toISOString() ?? null,
          createdAt: r.createdAt.toISOString(),
        }))}
        creditCodes={credits.map((r) => ({
          ...r,
          expiresAt: r.expiresAt?.toISOString() ?? null,
          revokedAt: r.revokedAt?.toISOString() ?? null,
          createdAt: r.createdAt.toISOString(),
        }))}
      />
    </>
  );
}
