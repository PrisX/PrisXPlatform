import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AccessChip } from "@/components/admin/AccessChip";
import styles from "@/components/admin/admin.module.css";
import { JobsTable } from "@/components/admin/JobsTable";
import { LEDGER_KIND, reasonLabel } from "@/components/admin/labels";
import { UserAvatar } from "@/components/admin/Person";
import { Timeline } from "@/components/admin/Timeline";
import c from "@/components/console/console.module.css";
import { CopyButton } from "@/components/console/CopyButton";
import { Credits } from "@/components/console/Credits";
import { ArrowLeft, ArrowRight } from "@/components/console/Icons";
import { LocalTime } from "@/components/console/LocalTime";
import { EmptyState, Section } from "@/components/console/Page";
import { UserActions } from "@/components/admin/UserActions";
import { listLedger } from "@/lib/credits";
import { currentAdmin } from "../../current-admin";
import { creditSummary } from "@/app/(console)/queries";
import { getUserDetail, timeline, userJobs, userKeys } from "../../queries";

export const metadata: Metadata = { title: "User · Admin" };

const LEDGER_ROWS = 100;
const JOB_ROWS = 50;
const EVENT_ROWS = 50;

export default async function AdminUserPage({ params }: PageProps<"/admin/users/[id]">) {
  const admin = await currentAdmin();
  const { id } = await params;
  const user = await getUserDetail(id);
  if (!user) notFound();

  const [ledger, credits, jobs, keys, events] = await Promise.all([
    listLedger(user.id, LEDGER_ROWS),
    creditSummary(user.id),
    userJobs(user.id, JOB_ROWS),
    userKeys(user.id),
    timeline({ userIds: [user.id], limit: EVENT_ROWS }),
  ]);
  const activeKeys = keys.filter((k) => !k.revokedAt);

  return (
    <>
      <Link href="/admin/users" className={styles.back}>
        <ArrowLeft size={14} />
        All users
      </Link>

      <header className={styles.profile}>
        <UserAvatar name={user.name} image={user.image} size={64} />
        <div className={styles.profileText}>
          <h1 className={styles.profileTitle}>
            <span className="hl-lead">{user.name}</span>
            <span className="hl-rest"> {user.email}</span>
          </h1>
          <div className={styles.profileMeta}>
            <AccessChip
              granted={user.accessGranted}
              reason={user.accessReason}
              checkedAt={user.accessCheckedAt}
              blockedAt={user.blockedAt}
            />
            <span>
              Joined <LocalTime iso={user.createdAt.toISOString()} style="date" />
            </span>
            {user.id === admin.id && <span className={c.chip}>You</span>}
          </div>
        </div>
      </header>

      {user.blockedAt && (
        <div className={styles.suspendedNote} role="status">
          <strong>Suspended.</strong>
          <span>
            Since <LocalTime iso={user.blockedAt.toISOString()} />. Reason: {user.blockedReason ?? "none given"}. Every
            console and API request is refused with &ldquo;suspended&rdquo;.
          </span>
        </div>
      )}

      <div className={styles.detail}>
        <section className={c.panel} aria-labelledby="profile-fields">
          <h2 id="profile-fields" className={styles.panelTitle}>
            Account
          </h2>
          <dl className={c.fields}>
            <div>
              <dt>Discord id</dt>
              <dd>
                {user.discordId ? (
                  <span className={styles.buttons}>
                    <code className={c.mono}>{user.discordId}</code>
                    <CopyButton text={user.discordId} label="Copy" />
                  </span>
                ) : (
                  "No Discord account linked"
                )}
              </dd>
            </div>
            <div>
              <dt>User id</dt>
              <dd>
                <code className={`${c.mono} ${c.muted}`}>{user.id}</code>
              </dd>
            </div>
            <div>
              <dt>Last access check</dt>
              <dd>
                {user.accessCheckedAt ? (
                  <>
                    <LocalTime iso={user.accessCheckedAt.toISOString()} /> ·{" "}
                    {user.accessGranted ? "Granted" : `Refused: ${reasonLabel(user.accessReason)}`}
                  </>
                ) : (
                  "Never checked"
                )}
              </dd>
            </div>
            <div>
              <dt>Beta grant</dt>
              <dd>{user.grantedAt ? <LocalTime iso={user.grantedAt.toISOString()} /> : "Not given yet"}</dd>
            </div>
            {user.referralCodeId && (
              <div>
                <dt>Invite access</dt>
                <dd>
                  Granted via invite code
                  {user.referralGrantedAt && (
                    <>
                      {" "}
                      · <LocalTime iso={user.referralGrantedAt.toISOString()} />
                    </>
                  )}
                </dd>
              </div>
            )}
            <div>
              <dt>Last seen</dt>
              <dd>
                <LocalTime iso={user.lastSeen?.toISOString()} empty="No session on record" />
                {user.activeSessions > 0 && (
                  <span className={c.faint}>
                    {" "}
                    · <span className="num">{user.activeSessions}</span> active{" "}
                    {user.activeSessions === 1 ? "session" : "sessions"}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt>Credits</dt>
              <dd>
                <Credits cents={user.balanceCents} /> left of <Credits cents={credits.grantedCents} word={false} /> granted ·{" "}
                <Credits cents={credits.spentCents} word={false} /> used after refunds
              </dd>
            </div>
          </dl>
        </section>

        <UserActions
          userId={user.id}
          name={user.name}
          balanceCents={user.balanceCents}
          suspended={user.blockedAt ? { at: user.blockedAt.toISOString(), reason: user.blockedReason } : null}
          activeKeys={activeKeys.length}
          isSelf={user.id === admin.id}
        />
      </div>

      <Section id="ledger" title="Ledger" rest={`The last ${LEDGER_ROWS} changes.`}>
        {ledger.length ? (
          <div className={c.tableWrap}>
            <table className={c.table}>
              <caption className="visually-hidden">{`${user.name}'s credit ledger`}</caption>
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Type</th>
                  <th scope="col">Note</th>
                  <th scope="col">Job</th>
                  <th scope="col" className={c.right}>
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {ledger.map((row) => (
                  <tr key={row.id}>
                    <td className={`${c.nowrap} ${c.muted}`}>
                      <LocalTime iso={row.createdAt.toISOString()} />
                    </td>
                    <td>
                      <span className={c.chip}>{LEDGER_KIND[row.kind] ?? row.kind}</span>
                    </td>
                    <td className={c.muted}>{row.note ?? "—"}</td>
                    <td>
                      {row.jobId ? (
                        <Link href={`/admin/jobs/${row.jobId}`} prefetch={false} className={styles.idLink}>
                          <code className={c.mono}>{row.jobId}</code>
                        </Link>
                      ) : (
                        <span className={c.faint}>—</span>
                      )}
                    </td>
                    <td className={`${c.right} ${c.nowrap}`}>
                      <Credits
                        cents={row.amountCents}
                        word={false}
                        signed
                        className={row.amountCents < 0 ? styles.minus : undefined}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No ledger rows">The beta grant is written here the first time they pass the Discord check.</EmptyState>
        )}
      </Section>

      <Section
        id="jobs"
        title="Chart jobs"
        rest={`The last ${JOB_ROWS}.`}
        aside={
          jobs.length > 0 && (
            <Link href={`/admin/jobs?q=${encodeURIComponent(user.id)}`} className={c.sectionLink}>
              In Jobs <ArrowRight size={14} />
            </Link>
          )
        }
      >
        {jobs.length ? (
          <JobsTable jobs={jobs} caption={`${user.name}'s chart jobs`} />
        ) : (
          <EmptyState title="No chart jobs">Jobs from the Playground and from their API keys appear here.</EmptyState>
        )}
      </Section>

      <Section
        id="keys"
        title="API keys"
        rest={`${activeKeys.length} active, ${keys.length - activeKeys.length} revoked.`}
      >
        {keys.length ? (
          <div className={c.tableWrap}>
            <table className={c.table}>
              <caption className="visually-hidden">{`${user.name}'s API keys`}</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Key</th>
                  <th scope="col">Created</th>
                  <th scope="col">Last used</th>
                  <th scope="col">Revoked</th>
                </tr>
              </thead>
              <tbody>
                {keys.map((key) => (
                  <tr key={key.id} className={key.revokedAt ? c.faint : undefined}>
                    <td>{key.name}</td>
                    <td className={c.nowrap}>
                      <code className={c.mono}>{key.hint}</code>
                    </td>
                    <td className={c.nowrap}>
                      <LocalTime iso={key.createdAt.toISOString()} style="date" />
                    </td>
                    <td className={c.nowrap}>
                      <LocalTime iso={key.lastUsedAt?.toISOString()} empty="Never" />
                    </td>
                    <td className={c.nowrap}>
                      <LocalTime iso={key.revokedAt?.toISOString()} empty="Active" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="No API keys">They haven&apos;t created a key. The Playground works without one.</EmptyState>
        )}
      </Section>

      <Section
        id="activity"
        title="Activity"
        rest={`The last ${EVENT_ROWS} events.`}
        aside={
          <Link href={`/admin/activity?user=${encodeURIComponent(user.id)}`} className={c.sectionLink}>
            All of their activity <ArrowRight size={14} />
          </Link>
        }
      >
        {events.items.length ? (
          <Timeline items={events.items} caption={`${user.name}'s activity`} />
        ) : (
          <EmptyState title="No activity yet" />
        )}
      </Section>
    </>
  );
}
