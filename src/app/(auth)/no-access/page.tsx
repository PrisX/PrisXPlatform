import type { Metadata } from "next";
import ui from "@/app/ui.module.css";
import { ArrowRight, SignOutIcon } from "@/components/console/Icons";
import { SignOutButton } from "@/components/console/SignOutButton";
import { Wordmark } from "@/components/Wordmark";
import type { AccessReason } from "@/lib/access";
import { AuthFrame } from "../AuthFrame";
import styles from "../auth.module.css";
import { ReferralForm } from "./ReferralForm";

export const metadata: Metadata = { title: "No access yet" };

const COPY: Record<AccessReason | "unknown", { lead: string; rest: string; body: string }> = {
  not_member: {
    lead: "You're not in a server that has access.",
    rest: "Sign-in needs a server membership.",
    body: "The Discord account you signed in with isn't a member of the PrisX server or our partner community server. If you've just joined, or signed in with a different Discord account by mistake, try again.",
  },
  missing_role: {
    lead: "Your account doesn't have the beta role yet.",
    rest: "You're in the server, which is the first step.",
    body: "In the PrisX Discord server, access is given to members who hold the beta-tester role. Once the role is on your account, try again.",
  },
  discord_error: {
    lead: "We couldn't reach Discord.",
    rest: "That's on our side or theirs, not yours.",
    body: "We need Discord to confirm your server membership and role, and it didn't answer. Wait a moment and try again.",
  },
  no_discord_account: {
    lead: "We couldn't find your Discord account.",
    rest: "Your sign-in may have expired.",
    body: "This session has no Discord account we can check. Sign out, then sign in again with Discord.",
  },
  suspended: {
    lead: "Your access has been suspended.",
    rest: "Contact the PrisX team on Discord.",
    body: "An admin has paused this account's access to the platform and the API. Your charts and credits are kept while it's paused. If you think this is a mistake, message the PrisX team in the Discord server.",
  },
  unknown: {
    lead: "You don't have access yet.",
    rest: "Sign-in is limited during the closed beta.",
    body: "We couldn't confirm your access. Try again, or sign out and sign in with the Discord account that's in the PrisX server or our partner community server.",
  },
};

export default async function NoAccessPage({ searchParams }: PageProps<"/no-access">) {
  const { reason } = await searchParams;
  const key = typeof reason === "string" && reason in COPY ? (reason as AccessReason) : "unknown";
  const copy = COPY[key];
  const suspended = key === "suspended";

  return (
    <AuthFrame art={{ motif: "prism", tone: "lilac" }}>
      <section className={styles.card} aria-labelledby="no-access-title">
        <p className={styles.brand}>
          <Wordmark />
          <span>Platform</span>
        </p>

        <h1 className={styles.title} id="no-access-title">
          <span className="hl-lead">{copy.lead}</span>
          <span className="hl-rest"> {copy.rest}</span>
        </h1>

        <p className={styles.body}>{copy.body}</p>

        {!suspended && <ReferralForm />}

        {!suspended && (
          <div className={styles.notice}>
            <strong>Access is limited during the closed beta</strong>
            <span>
              PrisX AI Platform is open to members of the PrisX Discord server with the beta-tester role,
              members of our partner community server, or anyone with an invite code.
            </span>
          </div>
        )}

        <div className={styles.actions}>
          {/* A plain link: /auth/continue is a route handler that re-checks with Discord and redirects.
              Trying again can't lift a suspension, so a suspended account only gets Sign out. */}
          {!suspended && (
            <a href="/auth/continue" className={`${ui.pill} ${ui.pillDark} ${ui.pillLg} ${styles.ghostButton}`}>
              Check Discord again
              <ArrowRight size={14} />
            </a>
          )}
          <SignOutButton className={`${ui.pill} ${ui.pillDark} ${ui.pillLg} ${styles.ghostButton}`}>
            <SignOutIcon size={15} />
            Sign out
          </SignOutButton>
        </div>

        <p className={styles.fine}>
          <strong>PrisX AI is a non-commercial research lab.</strong> Credits are a free closed-beta quota and
          cannot be bought.
        </p>
      </section>
    </AuthFrame>
  );
}
