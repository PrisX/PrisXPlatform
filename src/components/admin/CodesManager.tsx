"use client";

import { useActionState, useState, useTransition } from "react";
import {
  createCreditCodeAction,
  createReferralCodeAction,
  toggleCreditCodeAction,
  toggleReferralCodeAction,
  type ActionResult,
} from "@/app/(admin)/admin/actions";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { CopyButton } from "@/components/console/CopyButton";
import { Credits } from "@/components/console/Credits";
import { LocalTime } from "@/components/console/LocalTime";
import { EmptyState, Section } from "@/components/console/Page";
import styles from "./admin.module.css";

export type ReferralCodeRow = {
  id: string;
  code: string;
  note: string | null;
  maxUses: number | null;
  usedCount: number;
  expiresAt: string | null;
  revokedAt: string | null;
  createdAt: string;
  creatorName: string | null;
};

export type CreditCodeRow = ReferralCodeRow & {
  amountCents: number;
};

const IDLE: ActionResult = { status: "idle" };

function codeState(row: { revokedAt: string | null; expiresAt: string | null; maxUses: number | null; usedCount: number }) {
  if (row.revokedAt) return { state: "revoked" as const, label: "Revoked" };
  if (row.expiresAt && new Date(row.expiresAt).getTime() <= Date.now()) return { state: "expired" as const, label: "Expired" };
  if (row.maxUses != null && row.usedCount >= row.maxUses) return { state: "exhausted" as const, label: "Used up" };
  return { state: "active" as const, label: "Active" };
}

function localToIso(localValue: string): string {
  if (!localValue.trim()) return "";
  const d = new Date(localValue);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString();
}

function ResultBanner({ result }: { result: ActionResult }) {
  if (result.status === "idle") return null;
  return (
    <p className={result.status === "error" ? c.error : styles.codeNotice} role={result.status === "error" ? "alert" : "status"}>
      {result.message}
    </p>
  );
}

export function CodesManager({
  referralCodes,
  creditCodes,
}: {
  referralCodes: ReferralCodeRow[];
  creditCodes: CreditCodeRow[];
}) {
  const [refResult, refSubmit, refPending] = useActionState(createReferralCodeAction, IDLE);
  const [credResult, credSubmit, credPending] = useActionState(createCreditCodeAction, IDLE);
  const [refExp, setRefExp] = useState("");
  const [credExp, setCredExp] = useState("");

  const [toggleResult, setToggleResult] = useState<ActionResult>(IDLE);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [pendingToggle, startToggle] = useTransition();

  function toggleReferral(id: string, revoke: boolean) {
    setTogglingId(id);
    startToggle(async () => {
      const res = await toggleReferralCodeAction(id, revoke);
      setToggleResult(res);
      setTogglingId(null);
    });
  }

  function toggleCredit(id: string, revoke: boolean) {
    setTogglingId(id);
    startToggle(async () => {
      const res = await toggleCreditCodeAction(id, revoke);
      setToggleResult(res);
      setTogglingId(null);
    });
  }

  return (
    <>
      <ResultBanner result={toggleResult} />

      {/* ------------------------------------------------------------ Referral invite codes */}
      <Section
        id="referral-codes"
        title="Invite codes."
        rest="Unlock closed-beta access on /no-access."
      >
        <form className={`${c.panel} ${styles.codeForm}`} action={refSubmit}>
          <div className={styles.codeFields}>
            <label className={styles.codeLabel}>
              Code <span>optional · blank auto-generates</span>
              <input
                name="code"
                className={`field ${styles.codeMono}`}
                placeholder="INV-FRIENDS-2026"
                maxLength={40}
                autoComplete="off"
              />
            </label>
            <label className={styles.codeLabel}>
              Max uses <span>optional · blank = unlimited</span>
              <input
                name="maxUses"
                type="number"
                min={1}
                max={1000000}
                step={1}
                className="field num"
                placeholder="Unlimited"
              />
            </label>
            <label className={styles.codeLabel}>
              Expires <span>optional · local time</span>
              <input
                name="expiresAt"
                type="datetime-local"
                className="field"
                value={refExp}
                onChange={(e) => setRefExp(e.target.value)}
              />
              <input type="hidden" name="expiresAtIso" value={localToIso(refExp)} />
            </label>
            <label className={styles.codeLabel}>
              Note <span>optional · internal</span>
              <input
                name="note"
                className="field"
                placeholder="e.g. Tournament guests"
                maxLength={200}
                autoComplete="off"
              />
            </label>
          </div>
          <div className={styles.codeActions}>
            <button
              type="submit"
              className={`${ui.pill} ${ui.pillLight} ${c.btnLight}`}
              disabled={refPending}
              aria-busy={refPending || undefined}
            >
              {refPending ? "Creating…" : "Create invite code"}
            </button>
            <span className={`${c.small} ${c.faint}`}>
              Redeemed accounts keep access permanently across Discord checks (unless suspended).
            </span>
          </div>
          <ResultBanner result={refResult} />
        </form>

        {referralCodes.length > 0 ? (
          <div className={c.tableWrap}>
            <table className={c.table}>
              <caption className="visually-hidden">Referral invite codes</caption>
              <thead>
                <tr>
                  <th scope="col">Code</th>
                  <th scope="col">Status</th>
                  <th scope="col" className={c.right}>
                    Uses
                  </th>
                  <th scope="col">Expires</th>
                  <th scope="col">Note</th>
                  <th scope="col">Created</th>
                  <th scope="col" className={c.right}>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {referralCodes.map((row) => {
                  const st = codeState(row);
                  const busy = pendingToggle && togglingId === row.id;
                  return (
                    <tr key={row.id}>
                      <td className={c.nowrap}>
                        <span className={styles.buttons}>
                          <code className={c.mono}>{row.code}</code>
                          <CopyButton text={row.code} label="Copy" />
                        </span>
                      </td>
                      <td className={c.nowrap}>
                        <span className={styles.codeStatus} data-state={st.state}>
                          {st.label}
                        </span>
                      </td>
                      <td className={`${c.right} ${c.nowrap} num`}>
                        {row.usedCount} / {row.maxUses ?? "∞"}
                      </td>
                      <td className={`${c.nowrap} ${c.muted}`}>
                        <LocalTime iso={row.expiresAt} empty="Never" />
                      </td>
                      <td className={c.muted}>{row.note ?? <span className={c.faint}>—</span>}</td>
                      <td className={`${c.nowrap} ${c.muted}`}>
                        <LocalTime iso={row.createdAt} style="date" />
                      </td>
                      <td className={`${c.right} ${c.nowrap}`}>
                        <button
                          type="button"
                          className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                          disabled={busy}
                          onClick={() => toggleReferral(row.id, !row.revokedAt)}
                        >
                          {row.revokedAt ? "Restore" : "Revoke"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No invite codes yet">
            Create an invite code above to grant closed-beta access to people outside the Discord role.
          </EmptyState>
        )}
      </Section>

      {/* ------------------------------------------------------------ Credit promo codes */}
      <Section
        id="credit-codes"
        title="Credit codes."
        rest="Redeemable on /billing (once per user per code)."
      >
        <form className={`${c.panel} ${styles.codeForm}`} action={credSubmit}>
          <div className={styles.codeFieldsFive}>
            <label className={styles.codeLabel}>
              Code <span>optional · blank auto-generates</span>
              <input
                name="code"
                className={`field ${styles.codeMono}`}
                placeholder="MPR22-LAUNCH"
                maxLength={40}
                autoComplete="off"
              />
            </label>
            <label className={styles.codeLabel}>
              Credits (USD) <span>required</span>
              <input
                name="amount"
                className="field num"
                inputMode="decimal"
                placeholder="10.00"
                required
                autoComplete="off"
              />
            </label>
            <label className={styles.codeLabel}>
              Max uses <span>optional · blank = unlimited</span>
              <input
                name="maxUses"
                type="number"
                min={1}
                max={1000000}
                step={1}
                className="field num"
                placeholder="Unlimited"
              />
            </label>
            <label className={styles.codeLabel}>
              Expires <span>optional · local time</span>
              <input
                name="expiresAt"
                type="datetime-local"
                className="field"
                value={credExp}
                onChange={(e) => setCredExp(e.target.value)}
              />
              <input type="hidden" name="expiresAtIso" value={localToIso(credExp)} />
            </label>
            <label className={styles.codeLabel}>
              Note <span>optional · internal</span>
              <input
                name="note"
                className="field"
                placeholder="e.g. MPR 2.2 release bonus"
                maxLength={200}
                autoComplete="off"
              />
            </label>
          </div>
          <div className={styles.codeActions}>
            <button
              type="submit"
              className={`${ui.pill} ${ui.pillLight} ${c.btnLight}`}
              disabled={credPending}
              aria-busy={credPending || undefined}
            >
              {credPending ? "Creating…" : "Create credit code"}
            </button>
            <span className={`${c.small} ${c.faint}`}>
              Each user can redeem a given credit code at most once. Credits appear in their ledger immediately.
            </span>
          </div>
          <ResultBanner result={credResult} />
        </form>

        {creditCodes.length > 0 ? (
          <div className={c.tableWrap}>
            <table className={c.table}>
              <caption className="visually-hidden">Credit promo codes</caption>
              <thead>
                <tr>
                  <th scope="col">Code</th>
                  <th scope="col" className={c.right}>
                    Credits
                  </th>
                  <th scope="col">Status</th>
                  <th scope="col" className={c.right}>
                    Uses
                  </th>
                  <th scope="col">Expires</th>
                  <th scope="col">Note</th>
                  <th scope="col">Created</th>
                  <th scope="col" className={c.right}>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {creditCodes.map((row) => {
                  const st = codeState(row);
                  const busy = pendingToggle && togglingId === row.id;
                  return (
                    <tr key={row.id}>
                      <td className={c.nowrap}>
                        <span className={styles.buttons}>
                          <code className={c.mono}>{row.code}</code>
                          <CopyButton text={row.code} label="Copy" />
                        </span>
                      </td>
                      <td className={`${c.right} ${c.nowrap}`}>
                        <Credits cents={row.amountCents} word={false} />
                      </td>
                      <td className={c.nowrap}>
                        <span className={styles.codeStatus} data-state={st.state}>
                          {st.label}
                        </span>
                      </td>
                      <td className={`${c.right} ${c.nowrap} num`}>
                        {row.usedCount} / {row.maxUses ?? "∞"}
                      </td>
                      <td className={`${c.nowrap} ${c.muted}`}>
                        <LocalTime iso={row.expiresAt} empty="Never" />
                      </td>
                      <td className={c.muted}>{row.note ?? <span className={c.faint}>—</span>}</td>
                      <td className={`${c.nowrap} ${c.muted}`}>
                        <LocalTime iso={row.createdAt} style="date" />
                      </td>
                      <td className={`${c.right} ${c.nowrap}`}>
                        <button
                          type="button"
                          className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
                          disabled={busy}
                          onClick={() => toggleCredit(row.id, !row.revokedAt)}
                        >
                          {row.revokedAt ? "Restore" : "Revoke"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No credit codes yet">
            Create a credit code above so users can redeem extra beta quota on their Credits page.
          </EmptyState>
        )}
      </Section>
    </>
  );
}
