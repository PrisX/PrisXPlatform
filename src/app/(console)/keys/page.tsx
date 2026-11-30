import type { Metadata } from "next";
import { ArtPanel } from "@/components/art/ArtPanel";
import { CodeBlock } from "@/components/console/CodeBlock";
import c from "@/components/console/console.module.css";
import { ChevronRight } from "@/components/console/Icons";
import { LocalTime } from "@/components/console/LocalTime";
import { PageHead, Section } from "@/components/console/Page";
import { listApiKeys } from "@/lib/apikeys";
import { MAX_API_KEYS_PER_USER } from "@/lib/config";
import { currentUser } from "../current-user";
import { CreateKey, OpenCreateKey, RevokeButton } from "./KeysClient";
import styles from "./keys.module.css";

export const metadata: Metadata = { title: "API keys" };

const USAGE = `curl https://api.prisx.tech/v1/balance \\
  -H "x-api-key: $PRISX_API_KEY"`;

export default async function KeysPage() {
  const user = await currentUser();
  const keys = await listApiKeys(user.id);
  const active = keys.filter((k) => !k.revokedAt);
  const revoked = keys.filter((k) => k.revokedAt);

  return (
    <>
      <PageHead
        lead="API keys."
        rest="For calling MPR from your own code."
        lede="A key acts as you: jobs made with it use your credits. Keep keys out of public code and browsers, and revoke any you no longer use."
        actions={<CreateKey activeCount={active.length} max={MAX_API_KEYS_PER_USER} />}
      />

      {active.length > 0 ? (
        <Section
          id="keys"
          title="Your keys"
          aside={
            <span className={`${c.small} ${c.faint} num`}>
              {active.length} of {MAX_API_KEYS_PER_USER} active
            </span>
          }
        >
          <div className={c.tableWrap}>
            <table className={c.table}>
              <caption className="visually-hidden">Your active API keys</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Key</th>
                  <th scope="col">Created</th>
                  <th scope="col">Last used</th>
                  <th scope="col">Status</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {active.map((key) => (
                  <tr key={key.id}>
                    <td className={styles.name}>{key.name}</td>
                    <td className={c.nowrap}>
                      <code className={c.mono}>{key.hint}</code>
                    </td>
                    <td className={`${c.nowrap} ${c.muted}`}>
                      <LocalTime iso={key.createdAt.toISOString()} style="date" />
                    </td>
                    <td className={`${c.nowrap} ${c.muted}`}>
                      <LocalTime iso={key.lastUsedAt?.toISOString()} empty="Never" />
                    </td>
                    <td className={c.nowrap}>
                      <span className={styles.status} data-used={key.lastUsedAt ? "" : undefined}>
                        {key.lastUsedAt ? "In use" : "Not used yet"}
                      </span>
                    </td>
                    <td className={c.right}>
                      <RevokeButton keyId={key.id} name={key.name} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : (
        <section className={styles.empty} aria-labelledby="no-keys-title">
          <ArtPanel motif="dots" tone="lilac" id="empty-keys" className={styles.emptyArt} />
          <div className={styles.emptyText}>
            <h2 id="no-keys-title" className={styles.emptyTitle}>
              No active keys.
              <span> Create one to call the API; the Playground works without one.</span>
            </h2>
            <OpenCreateKey />
          </div>
        </section>
      )}

      {revoked.length > 0 && (
        <details className={styles.revoked}>
          <summary>
            <ChevronRight size={13} className={styles.chev} />
            Show revoked <span className="num">({revoked.length})</span>
          </summary>
          <div className={c.tableWrap}>
            <table className={`${c.table} ${styles.revokedTable}`}>
              <caption className="visually-hidden">Revoked API keys</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Key</th>
                  <th scope="col">Created</th>
                  <th scope="col">Revoked</th>
                </tr>
              </thead>
              <tbody>
                {revoked.map((key) => (
                  <tr key={key.id}>
                    <td>{key.name}</td>
                    <td className={c.nowrap}>
                      <code className={c.mono}>{key.hint}</code>
                    </td>
                    <td className={c.nowrap}>
                      <LocalTime iso={key.createdAt.toISOString()} style="date" />
                    </td>
                    <td className={c.nowrap}>
                      <LocalTime iso={key.revokedAt?.toISOString()} style="date" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}

      <Section id="usage" title="Using a key" rest="Send it with every request.">
        <div className={`${c.panel} ${styles.usage}`}>
          <p className={`${c.muted} ${styles.usageText}`}>
            Put the key in the <code>x-api-key</code> header, or send it as <code>Authorization: Bearer</code>. This
            request checks your balance. The <a href="/docs/authentication">authentication guide</a> has the rest.
          </p>
          <CodeBlock code={USAGE} label="Shell" />
        </div>
      </Section>
    </>
  );
}
