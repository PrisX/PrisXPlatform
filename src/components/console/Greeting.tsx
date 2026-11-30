"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

function partOfDay(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  return "Good evening";
}

/**
 * "Good evening, owen0924." in the viewer's own time of day. The server doesn't know the time zone,
 * so it renders "Hello" and the browser swaps in the right greeting after hydration.
 */
export function Greeting({ name }: { name: string }) {
  const greeting = useSyncExternalStore(
    noop,
    () => partOfDay(new Date().getHours()),
    () => "Hello",
  );
  return (
    <>
      {greeting}, {name}.
    </>
  );
}
