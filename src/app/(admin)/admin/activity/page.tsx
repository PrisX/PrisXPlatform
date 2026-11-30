import type { Metadata } from "next";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import styles from "@/components/admin/admin.module.css";
import { Timeline } from "@/components/admin/Timeline";
import { FilterLinks, href, Paging, SearchForm } from "@/components/admin/Toolbar";
import { EmptyState, PageHead } from "@/components/console/Page";
import { currentAdmin } from "../current-admin";
import { findUserIds, TIMELINE_TYPES, timeline, type TimelineType } from "../queries";

export const metadata: Metadata = { title: "Activity · Admin" };

const PAGE = 50;

const TYPE_LABEL: Record<TimelineType, string> = {
  all: "All",
  admin: "Admin actions",
  access: "Access checks",
  credits: "Credits",
  jobs: "Jobs",
  "sign-ins": "Sign-ins",
};

const one = (v: string | string[] | undefined) => (typeof v === "string" ? v.trim() : "");

export default async function AdminActivityPage({ searchParams }: PageProps<"/admin/activity">) {
  await currentAdmin();
  const params = await searchParams;
  const rawType = one(params.type);
  const type: TimelineType = (TIMELINE_TYPES as string[]).includes(rawType) ? (rawType as TimelineType) : "all";
  const userId = one(params.user).slice(0, 100);
  const q = one(params.q).slice(0, 100);
  const page = Math.max(0, Math.floor(Number(one(params.page)) || 0));

  // One exact user (from a profile link), or everyone whose name, email or Discord id matches q.
  const [userIds, named] = await Promise.all([
    userId ? Promise.resolve([userId]) : q ? findUserIds(q) : Promise.resolve(undefined),
    userId
      ? db().select({ name: schema.user.name }).from(schema.user).where(eq(schema.user.id, userId))
      : Promise.resolve([]),
  ]);
  const { items, hasMore } = await timeline({ type, userIds, limit: PAGE, offset: page * PAGE });
  const keep = { user: userId || undefined, q: userId ? undefined : q };
  const who = userId ? (named[0]?.name ?? userId) : q;

  return (
    <>
      <PageHead
        lead="Activity."
        rest="Everything that happened, newest first."
        lede="Admin actions, access checks, credit changes, jobs and sign-ins in one timeline. Sign-ins come from sessions still on record: the auth library deletes expired and signed-out ones."
      />

      <div className={styles.toolbar}>
        <FilterLinks
          label="Filter by type"
          items={TIMELINE_TYPES.map((t) => ({
            href: href("/admin/activity", { type: t === "all" ? undefined : t, ...keep }),
            label: TYPE_LABEL[t],
            current: t === type,
          }))}
        />
        <SearchForm
          action="/admin/activity"
          label="Filter by user"
          placeholder="User name, email or Discord id"
          value={userId ? "" : q}
          hidden={{ type: type === "all" ? undefined : type }}
        />
      </div>
      {who && (
        <p className={styles.active} role="status">
          <span>
            {userId ? "Events about or by" : "Events about or by users matching"} <strong>{userId ? who : `“${who}”`}</strong>
            {!userId && userIds?.length === 0 && " (no users match)"}
          </span>
          <Link href={href("/admin/activity", { type: type === "all" ? undefined : type })}>Show everyone</Link>
        </p>
      )}

      {items.length ? (
        <Timeline items={items} caption="Platform activity, newest first" />
      ) : (
        <EmptyState title={page ? "No older events" : "Nothing here"}>
          {page
            ? "You've reached the start of the record."
            : "No events match these filters. Try another type, or show everyone."}
        </EmptyState>
      )}

      <Paging
        newer={page > 0 ? href("/admin/activity", { type: type === "all" ? undefined : type, ...keep, page: page - 1 }) : null}
        older={hasMore ? href("/admin/activity", { type: type === "all" ? undefined : type, ...keep, page: page + 1 }) : null}
      />
    </>
  );
}
