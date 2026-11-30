import type { Metadata } from "next";
import Link from "next/link";
import { AccessChip } from "@/components/admin/AccessChip";
import styles from "@/components/admin/admin.module.css";
import { Person } from "@/components/admin/Person";
import { href, Paging, SearchForm } from "@/components/admin/Toolbar";
import c from "@/components/console/console.module.css";
import { Credits } from "@/components/console/Credits";
import { LocalTime } from "@/components/console/LocalTime";
import { EmptyState, PageHead } from "@/components/console/Page";
import { currentAdmin } from "../current-admin";
import { listUsers, overview } from "../queries";

export const metadata: Metadata = { title: "Users · Admin" };

const one = (v: string | string[] | undefined) => (typeof v === "string" ? v.trim() : "");

export default async function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  await currentAdmin();
  const params = await searchParams;
  const q = one(params.q).slice(0, 100);
  const page = Math.max(0, Math.floor(Number(one(params.page)) || 0));
  const [{ rows, hasMore }, stats] = await Promise.all([listUsers({ q: q || undefined, page }), overview()]);

  return (
    <>
      <PageHead
        lead="Users."
        rest="Everyone who has signed in."
        lede={`${stats.users.total} ${stats.users.total === 1 ? "account" : "accounts"}, ${stats.users.suspended} suspended. Newest first.`}
      />

      <div className={styles.toolbar}>
        <SearchForm action="/admin/users" label="Search users" placeholder="Name, email or Discord id" value={q} />
      </div>
      {q && (
        <p className={styles.active} role="status">
          <span>
            {rows.length === 0 ? "No users match" : "Users matching"} <strong>&ldquo;{q}&rdquo;</strong>
          </span>
          <Link href="/admin/users">Clear search</Link>
        </p>
      )}

      {rows.length ? (
        <div className={c.tableWrap}>
          <table className={c.table}>
            <caption className="visually-hidden">Users, newest first</caption>
            <thead>
              <tr>
                <th scope="col">User</th>
                <th scope="col">Discord id</th>
                <th scope="col">Access</th>
                <th scope="col" className={c.right}>
                  Balance
                </th>
                <th scope="col" className={c.right}>
                  Charts
                </th>
                <th scope="col">Last seen</th>
                <th scope="col">Joined</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((u) => (
                <tr key={u.id}>
                  <td>
                    <Person id={u.id} name={u.name} image={u.image} sub={u.email} />
                  </td>
                  <td className={c.nowrap}>
                    {u.discordId ? <code className={`${c.mono} ${c.muted}`}>{u.discordId}</code> : <span className={c.faint}>—</span>}
                  </td>
                  <td>
                    <AccessChip
                      granted={u.accessGranted}
                      reason={u.accessReason}
                      checkedAt={u.accessCheckedAt}
                      blockedAt={u.blockedAt}
                    />
                  </td>
                  <td className={`${c.right} ${c.nowrap}`}>
                    <Credits cents={u.balanceCents} word={false} />
                  </td>
                  <td className={`${c.right} num`}>{u.charts}</td>
                  <td className={`${c.nowrap} ${c.muted}`}>
                    <LocalTime iso={u.lastSeen?.toISOString()} empty="No session" />
                  </td>
                  <td className={`${c.nowrap} ${c.muted}`}>
                    <LocalTime iso={u.createdAt.toISOString()} style="date" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title={q ? "No users match that search" : page ? "No more users" : "No users yet"}>
          {q
            ? "Search looks at names and emails (any part) and at exact Discord or user ids."
            : "Accounts appear here after their first Discord sign-in."}
        </EmptyState>
      )}

      <Paging
        newer={page > 0 ? href("/admin/users", { q, page: page - 1 }) : null}
        older={hasMore ? href("/admin/users", { q, page: page + 1 }) : null}
      />
    </>
  );
}
