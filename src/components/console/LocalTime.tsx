"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** False during server render and hydration, true once running in the browser. */
function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

function format(date: Date, style: "datetime" | "date", timeZone?: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...(style === "datetime" ? { hour: "numeric", minute: "2-digit" } : {}),
    timeZone,
  }).format(date);
}

/**
 * A timestamp in the viewer's own time zone. The server renders it in UTC (and says so), and the
 * browser swaps in local time after hydration, so the markup always matches.
 */
export function LocalTime({
  iso,
  style = "datetime",
  empty = "—",
}: {
  iso: string | null | undefined;
  style?: "datetime" | "date";
  empty?: string;
}) {
  const hydrated = useHydrated();
  if (!iso) return <span className="num">{empty}</span>;
  const date = new Date(iso);
  const text = hydrated ? format(date, style) : `${format(date, style, "UTC")}${style === "datetime" ? " UTC" : ""}`;
  return (
    <time className="num" dateTime={iso} title={date.toISOString()}>
      {text}
    </time>
  );
}
