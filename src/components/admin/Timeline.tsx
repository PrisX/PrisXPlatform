import Link from "next/link";
import type { ReactNode } from "react";
import type { TimelineItem } from "@/app/(admin)/admin/queries";
import c from "@/components/console/console.module.css";
import { Credits } from "@/components/console/Credits";
import { LocalTime } from "@/components/console/LocalTime";
import { StatusPill } from "@/components/console/StatusPill";
import styles from "./admin.module.css";
import { LEDGER_KIND, reasonLabel } from "./labels";

const str = (v: unknown): string | null => (typeof v === "string" && v ? v : null);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

function JobLink({ id, title }: { id: string | null; title: string | null }) {
  if (!id) return null;
  return (
    <Link href={`/admin/jobs/${id}`} prefetch={false} className={styles.link}>
      {title ?? id}
    </Link>
  );
}

function accessText(detail: Record<string, unknown> | null): string {
  if (!detail) return "—";
  if (detail.result === "granted") {
    return detail.kept_last_result ? "Granted (Discord didn't answer; kept the last result)" : "Granted";
  }
  return `Refused: ${reasonLabel(str(detail.reason))}`;
}

function previousText(detail: Record<string, unknown> | null): string | null {
  const previous = str(detail?.previous_result);
  if (!previous) return null;
  if (previous === "never_checked") return "First check";
  if (previous === "granted") return "Was granted";
  return `Was refused (${reasonLabel(str(detail?.previous_reason)).toLowerCase()})`;
}

/** The event's name and its details line, from whichever table the row came from. */
function describe(item: TimelineItem): { event: string; details: ReactNode[] } {
  const d = item.detail;
  if (item.source === "ledger") {
    return {
      event: LEDGER_KIND[item.kind] ?? item.kind,
      details: [
        item.amountCents !== null && (
          <Credits key="a" cents={item.amountCents} word={false} signed className={item.amountCents < 0 ? styles.minus : undefined} />
        ),
        item.note && <span key="n">{item.note}</span>,
        item.jobId && <JobLink key="j" id={item.jobId} title={item.jobTitle} />,
      ],
    };
  }
  if (item.source === "job") {
    if (item.kind === "job_created") {
      return {
        event: "Chart job created",
        details: [
          <JobLink key="j" id={item.jobId} title={item.jobTitle} />,
          item.amountCents !== null && <Credits key="a" cents={item.amountCents} word={false} />,
        ],
      };
    }
    return {
      event: "Chart job finished",
      details: [
        <StatusPill key="s" status={item.status ?? "failed"} />,
        <JobLink key="j" id={item.jobId} title={item.jobTitle} />,
        !!item.amountCents && (
          <span key="r">
            <Credits cents={item.amountCents} word={false} /> refunded
          </span>
        ),
        item.status === "failed" && item.note && (
          <span key="e" className={styles.clip}>
            {item.note}
          </span>
        ),
      ],
    };
  }
  if (item.source === "session") return { event: "Signed in", details: [<span key="s">New session</span>] };

  switch (item.kind) {
    case "sign_in_check":
      return { event: "Sign-in check", details: [<span key="r">{accessText(d)}</span>] };
    case "access_changed":
      return {
        event: d?.result === "granted" ? "Access granted" : "Access refused",
        details: [
          d?.result !== "granted" && <span key="r">{reasonLabel(str(d?.reason))}</span>,
          previousText(d) && <span key="p">{previousText(d)}</span>,
        ],
      };
    case "access_rechecked":
      return { event: "Access re-checked", details: [<span key="r">{accessText(d)}</span>] };
    case "credits_adjusted": {
      const amount = num(d?.amount_cents);
      const after = num(d?.balance_after_cents);
      return {
        event: "Credits adjusted",
        details: [
          amount !== null && <Credits key="a" cents={amount} word={false} signed />,
          str(d?.reason) && <span key="n">{str(d?.reason)}</span>,
          after !== null && (
            <span key="b">
              Balance <Credits cents={after} word={false} />
            </span>
          ),
        ],
      };
    }
    case "user_suspended":
      return { event: "Suspended", details: [str(d?.reason) && <span key="n">{str(d?.reason)}</span>] };
    case "user_unsuspended":
      return {
        event: "Suspension lifted",
        details: [
          str(d?.reason) && <span key="n">{str(d?.reason)}</span>,
          str(d?.suspended_reason) && <span key="p">Suspended for: {str(d?.suspended_reason)}</span>,
        ],
      };
    case "keys_revoked": {
      const n = num(d?.count) ?? 0;
      const hints = Array.isArray(d?.keys)
        ? (d.keys as { hint?: unknown }[]).map((k) => str(k.hint)).filter(Boolean).join(", ")
        : null;
      return {
        event: "API keys revoked",
        details: [
          <span key="n" className="num">
            {n} {n === 1 ? "key" : "keys"}
          </span>,
          hints && (
            <code key="h" className={c.mono}>
              {hints}
            </code>
          ),
        ],
      };
    }
    case "job_cancelled_by_admin": {
      const refunded = num(d?.refunded_cents);
      return {
        event: "Job cancelled by admin",
        details: [
          <JobLink key="j" id={item.jobId} title={item.jobTitle} />,
          !!refunded && (
            <span key="r">
              <Credits cents={refunded} word={false} /> refunded
            </span>
          ),
        ],
      };
    }
    case "referral_redeemed":
      return {
        event: "Invite code redeemed",
        details: [str(d?.code) && <code key="c" className={c.mono}>{str(d?.code)}</code>],
      };
    case "credit_code_redeemed": {
      const amount = num(d?.amount_cents);
      return {
        event: "Credit code redeemed",
        details: [
          str(d?.code) && <code key="c" className={c.mono}>{str(d?.code)}</code>,
          amount !== null && <Credits key="a" cents={amount} word={false} signed />,
        ],
      };
    }
    case "referral_code_created":
    case "referral_code_revoked":
    case "referral_code_restored":
    case "credit_code_created":
    case "credit_code_revoked":
    case "credit_code_restored": {
      const amount = num(d?.amount_cents);
      return {
        event: item.kind.replace(/_/g, " ").replace(/^\w/, (ch) => ch.toUpperCase()),
        details: [
          str(d?.code) && <code key="c" className={c.mono}>{str(d?.code)}</code>,
          amount !== null && <Credits key="a" cents={amount} word={false} />,
          str(d?.note) && <span key="n">{str(d?.note)}</span>,
        ],
      };
    }
    default:
      return { event: item.kind.replace(/_/g, " "), details: [] };
  }
}

/**
 * The activity timeline as a table: time, event, who (the account it's about, and the admin who
 * acted), details. Under 640px each row stacks into a block.
 */
export function Timeline({ items, caption, showWho = true }: { items: TimelineItem[]; caption: string; showWho?: boolean }) {
  return (
    <div className={c.tableWrap}>
      <table className={`${c.table} ${styles.timeline}`}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Event</th>
            {showWho && <th scope="col">Who</th>}
            <th scope="col">Details</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const { event, details } = describe(item);
            const parts = details.filter(Boolean);
            const byAdmin = item.actorId && item.actorId !== item.userId;
            return (
              <tr key={item.key}>
                <td className={styles.when}>
                  <LocalTime iso={item.at} />
                </td>
                <td className={styles.event}>{event}</td>
                {showWho && (
                  <td className={styles.who}>
                    {item.userId ? (
                      <Link href={`/admin/users/${item.userId}`} prefetch={false} className={styles.link}>
                        {item.userName ?? "Deleted user"}
                      </Link>
                    ) : (
                      <span className={c.faint}>—</span>
                    )}
                    {byAdmin && (
                      <span className={styles.by}>
                        by{" "}
                        <Link href={`/admin/users/${item.actorId}`} prefetch={false} className={styles.link}>
                          {item.actorName ?? "a deleted admin"}
                        </Link>
                      </span>
                    )}
                  </td>
                )}
                <td className={styles.details}>
                  {parts.length ? parts.map((p, i) => <span key={i}>{p}</span>) : <span className={c.faint}>—</span>}
                  {!showWho && byAdmin && <span className={styles.by}>by {item.actorName ?? "a deleted admin"}</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
