import { MIN_BILLED_SECONDS, PRICE_CENTS_PER_AUDIO_MINUTE } from "./config";

/** Seconds billed for one chart of a song this long: whole seconds, at least the minimum. */
export function billedSeconds(durationSeconds: number): number {
  return Math.max(MIN_BILLED_SECONDS, Math.ceil(durationSeconds));
}

/** Cents for one chart (one difficulty) of a song this long, rounded up to the cent. */
export function chartCostCents(durationSeconds: number): number {
  return Math.ceil((billedSeconds(durationSeconds) * PRICE_CENTS_PER_AUDIO_MINUTE) / 60);
}

/** Cents for a request: every chart is billed for the full song. */
export function jobCostCents(durationSeconds: number, charts: number): number {
  return chartCostCents(durationSeconds) * charts;
}

/** "2.57" from 257. Credits are shown in US dollars but are not money. */
export function formatUsd(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}
