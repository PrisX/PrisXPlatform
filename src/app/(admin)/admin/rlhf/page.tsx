import type { Metadata } from "next";
import c from "@/components/console/console.module.css";
import { LocalTime } from "@/components/console/LocalTime";
import { PageHead, Section } from "@/components/console/Page";
import { StatCard } from "@/components/console/Stats";
import { modelDisplayName } from "@/lib/config";
import { originRlhfStatus } from "@/lib/origin";
import { formatUsd } from "@/lib/pricing";
import { getAdminRlhfSummary } from "@/lib/rlhf";
import { requireAdmin } from "@/lib/admin";
import { AdminRlhfControls } from "./AdminRlhfControls";

export const metadata: Metadata = { title: "Admin · RLHF Pool" };

export default async function AdminRlhfPage() {
  await requireAdmin();
  const [summary, originStatus] = await Promise.all([getAdminRlhfSummary(), originRlhfStatus()]);
  const calPct =
    summary.submissions.calibrationTotal > 0
      ? Math.round((summary.submissions.calibrationPassed / summary.submissions.calibrationTotal) * 100)
      : null;

  return (
    <>
      <PageHead
        lead="RLHF Pool."
        rest="Clip generation, preference win rates and DPO exports."
        lede="Manage the short 4-bar clip pool synced from the GPU origin, monitor calibration reliability, and export preference + human edit pairs as JSONL."
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
        <StatCard
          id="rlhf-clips"
          label="Active clips"
          chip="Synced in DB"
          value={summary.pool.activeClips}
          context={`${summary.pool.calibrationClips} calibration clips · ${summary.pool.totalClips} total`}
        />
        <StatCard
          id="rlhf-subs"
          label="Submissions"
          chip="All time"
          value={summary.submissions.total}
          context={`${summary.submissions.votes} votes · ${summary.submissions.edits} edits · ${summary.submissions.rewrites} rewrites`}
        />
        <StatCard
          id="rlhf-rewards"
          label="Credits awarded"
          chip="No cap"
          value={`$${formatUsd(summary.submissions.totalRewardsCents)}`}
          context="Tiered 1× ($1) / 5× ($5) / 10× ($10)"
        />
        <StatCard
          id="rlhf-cal"
          label="Calibration pass rate"
          chip="Quality signal"
          value={calPct == null ? "—" : `${calPct}%`}
          context={
            summary.submissions.calibrationTotal > 0
              ? `${summary.submissions.calibrationPassed} of ${summary.submissions.calibrationTotal} gold checks passed`
              : "No calibration responses yet"
          }
        />
      </div>

      <Section id="origin" title="Origin sync & refill">
        <AdminRlhfControls originStatus={originStatus} />
      </Section>

      <Section id="matchups" title="Profile win rates" rest="On-policy Sonata 4.1 SFT blind comparisons.">
        <div className={c.tableWrap}>
          <table className={c.table}>
            <thead>
              <tr>
                <th scope="col">Take A</th>
                <th scope="col">Take B</th>
                <th scope="col" className={c.right}>
                  A wins
                </th>
                <th scope="col" className={c.right}>
                  B wins
                </th>
                <th scope="col" className={c.right}>
                  Ties
                </th>
                <th scope="col" className={c.right}>
                  Both bad
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.matchups.length === 0 ? (
                <tr>
                  <td colSpan={6} className={c.faint}>
                    No blind votes yet.
                  </td>
                </tr>
              ) : (
                summary.matchups.map((m) => (
                  <tr key={`${m.modelA}:${m.modelB}`}>
                    <td>{modelDisplayName(m.modelA)}</td>
                    <td>{modelDisplayName(m.modelB)}</td>
                    <td className={`${c.right} num`}>{m.aWins}</td>
                    <td className={`${c.right} num`}>{m.bWins}</td>
                    <td className={`${c.right} num`}>{m.ties}</td>
                    <td className={`${c.right} num`}>{m.bothBad}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="raters" title="Top contributors" rest="Sorted by total submissions.">
        <div className={c.tableWrap}>
          <table className={c.table}>
            <thead>
              <tr>
                <th scope="col">User</th>
                <th scope="col" className={c.right}>
                  Total
                </th>
                <th scope="col" className={c.right}>
                  Edits (5×)
                </th>
                <th scope="col" className={c.right}>
                  Rewrites (10×)
                </th>
                <th scope="col" className={c.right}>
                  Calibration
                </th>
                <th scope="col" className={c.right}>
                  Earned
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.raters.length === 0 ? (
                <tr>
                  <td colSpan={6} className={c.faint}>
                    No contributors yet.
                  </td>
                </tr>
              ) : (
                summary.raters.map((r) => (
                  <tr key={r.userId}>
                    <td>{r.name}</td>
                    <td className={`${c.right} num`}>{r.total}</td>
                    <td className={`${c.right} num`}>{r.edits}</td>
                    <td className={`${c.right} num`}>{r.rewrites}</td>
                    <td className={`${c.right} num`}>
                      {r.calibrationTotal > 0 ? `${r.calibrationPassed}/${r.calibrationTotal}` : "—"}
                    </td>
                    <td className={`${c.right} num`}>${formatUsd(r.earnedCents)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="recent" title="Recent submissions">
        <div className={c.tableWrap}>
          <table className={c.table}>
            <thead>
              <tr>
                <th scope="col">Time</th>
                <th scope="col">User</th>
                <th scope="col">Clip</th>
                <th scope="col">Choice</th>
                <th scope="col">Edit</th>
                <th scope="col" className={c.right}>
                  Reward
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.recent.length === 0 ? (
                <tr>
                  <td colSpan={6} className={c.faint}>
                    No submissions yet.
                  </td>
                </tr>
              ) : (
                summary.recent.map((row) => (
                  <tr key={row.id}>
                    <td className={`${c.nowrap} ${c.muted}`}>
                      <LocalTime iso={row.createdAt} />
                    </td>
                    <td>{row.userName}</td>
                    <td>
                      {row.songTitle}{" "}
                      <span className={c.faint}>
                        ({row.difficulty} {row.level.toFixed(1)})
                      </span>
                    </td>
                    <td>
                      <code className={c.mono}>{row.choice}</code>
                    </td>
                    <td>
                      <span className={c.chip}>{row.editMode}</span>
                    </td>
                    <td className={`${c.right} num`}>${formatUsd(row.rewardCents)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
