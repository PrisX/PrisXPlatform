import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import ui from "@/app/ui.module.css";
import { ArrowRight, SignOutIcon } from "@/components/console/Icons";
import { SignOutButton } from "@/components/console/SignOutButton";
import { Wordmark } from "@/components/Wordmark";
import { db, schema } from "@/db";
import type { AccessReason } from "@/lib/access";
import { getSession } from "@/lib/auth";
import { AuthFrame } from "../AuthFrame";
import styles from "../auth.module.css";
import { ReferralForm } from "./ReferralForm";

export const metadata: Metadata = { title: "No access yet" };

const COPY: Record<AccessReason | "unknown", { lead: string; rest: string; body: string }> = {
  invite_required: {
    lead: "Enter an invite code to continue.",
    rest: "Google accounts unlock with a beta invite.",
    body: "Automatic server verification only checks Discord. Enter an invite code below to unlock closed-beta access right away — or switch to a Discord account in the PrisX server.",
  },
  not_member: {
    lead: "You're not in a server that has access.",
    rest: "Sign-in needs a server membership or an invite code.",
    body: "The Discord account you signed in with isn't a member of the PrisX server or our partner community server. Enter an invite code below, or try again after joining.",
  },
  missing_role: {
    lead: "Your account doesn't have the beta role yet.",
    rest: "You're in the server, which is the first step.",
    body: "In the PrisX Discord server, automatic access is given to members who hold the beta-tester role. Enter an invite code below, or re-check once the role is on your account.",
  },
  discord_error: {
    lead: "We couldn't reach Discord.",
    rest: "That's on our side or theirs, not yours.",
    body: "We need Discord to confirm your server membership and role, and it didn't answer. Wait a moment and try again, or unlock immediately with an invite code.",
  },
  no_discord_account: {
    lead: "No verified Discord link on this account.",
    rest: "Enter an invite code or sign in with Discord.",
    body: "This session isn't linked to a Discord account we can check. Enter an invite code below to unlock closed-beta access, or sign out and sign in with Discord.",
  },
  suspended: {
    lead: "Your access has been suspended.",
    rest: "Contact the PrisX team on Discord.",
    body: "An admin has paused this account's access to the platform and the API. Your charts and credits are kept while it's paused. If you think this is a mistake, message the PrisX team in the Discord server.",
  },
  unknown: {
    lead: "You don't have access yet.",
    rest: "Sign-in is limited during the closed beta.",
    body: "Enter an invite code below to unlock access right away, or sign in with a Discord account in the PrisX server or our partner community server.",
  },
};

export default async function NoAccessPage({ searchParams }: PageProps<"/no-access">) {
  await connection();
  const { reason } = await searchParams;

  // Best-effort session lookup so we can display who is signed in, resolve the real reason when
  // arriving without ?reason=, and bounce already-unlocked accounts directly to /dashboard.
  let email: string | null = null;
  let storedReason: string | null = null;
  let hasDiscord = false;
  let hasGoogle = false;
  let alreadyGranted = false;

  try {
    const session = await getSession();
    if (session) {
      email = session.user.email || session.user.name || null;
      const [userRow, accounts] = await Promise.all([
        db()
          .select({
            accessGranted: schema.user.accessGranted,
            accessReason: schema.user.accessReason,
            blockedAt: schema.user.blockedAt,
            referralCodeId: schema.user.referralCodeId,
          })
          .from(schema.user)
          .where(eq(schema.user.id, session.user.id))
          .limit(1),
        db()
          .select({ providerId: schema.account.providerId })
          .from(schema.account)
          .where(eq(schema.account.userId, session.user.id)),
      ]);
      const u = userRow[0];
      if (u) {
        if (!u.blockedAt && (u.referralCodeId || u.accessGranted)) {
          alreadyGranted = true;
        }
        storedReason = u.blockedAt ? "suspended" : u.accessReason;
      }
      hasDiscord = accounts.some((a) => a.providerId === "discord");
      hasGoogle = accounts.some((a) => a.providerId === "google");
    }
  } catch {
    // Render gracefully even if DB lookup fails.
  }

  if (alreadyGranted) redirect("/dashboard");

  const resolved = typeof reason === "string" && reason in COPY
    ? (reason as AccessReason)
    : storedReason && storedReason in COPY
      ? (storedReason as AccessReason)
      : hasGoogle && !hasDiscord
        ? "invite_required"
        : "unknown";
  const copy = COPY[resolved];
  const suspended = resolved === "suspended";
  const showDiscordRecheck = !suspended && resolved !== "invite_required" && (hasDiscord || resolved !== "no_discord_account");
  const providerTag = hasDiscord && hasGoogle ? "Discord + Google" : hasGoogle ? "Google" : hasDiscord ? "Discord" : null;

  return (
    <AuthFrame
      art={{ motif: "prism", tone: "lilac" }}
      stamp={{
        topLeft: suspended ? "ACCOUNT · PAUSED" : "GATE · BETA",
        topRight: suspended ? "LOCKED" : "INVITE",
        bottomLeft: "PRISX AI",
        bottomRight: "CLOSED BETA",
      }}
    >
      <section className={styles.card} aria-labelledby="no-access-title">
        <div className={styles.cardHeader}>
          <p className={styles.brand}>
            <Wordmark />
            <span>Platform</span>
          </p>
          <span className={styles.badge}>
            <span className={styles.badgeDot} data-tone={suspended ? "saffron" : "lilac"} aria-hidden="true" />
            {suspended ? "Paused" : "Invite gate"}
          </span>
        </div>

        <h1 className={styles.title} id="no-access-title">
          <span className="hl-lead">{copy.lead}</span>
          <span className="hl-rest"> {copy.rest}</span>
        </h1>

        {email && (
          <div className={styles.identity}>
            <span>Signed in as</span>
            <span className={styles.identityEmail}>{email}</span>
            {providerTag && <span className={styles.identityTag}>{providerTag}</span>}
          </div>
        )}

        <p className={styles.body}>{copy.body}</p>

        {!suspended && <ReferralForm />}

        <div className={styles.secondaryActions}>
          {/* A plain link: /auth/continue is a route handler that re-checks with Discord and redirects.
              Hidden for Google-only and suspended accounts where a Discord check cannot pass. */}
          {showDiscordRecheck && (
            <a href="/auth/continue" className={`${ui.pill} ${ui.pillDark} ${styles.secondaryBtn}`}>
              Check Discord again
              <ArrowRight size={14} />
            </a>
          )}
          <SignOutButton className={`${ui.pill} ${ui.pillDark} ${styles.secondaryBtn}`}>
            <SignOutIcon size={15} />
            {resolved === "invite_required" ? "Switch account" : "Sign out"}
          </SignOutButton>
        </div>

        <p className={styles.fine}>
          <strong>PrisX AI is a non-commercial research lab.</strong> Invite codes permanently unlock closed-beta
          access on this account and include a free research quota.
        </p>
      </section>
    </AuthFrame>
  );
}
