import { formatUsd } from "@/lib/pricing";

/**
 * A credit amount: always "$X.XX", tabular, and followed by the word "credits" unless the
 * surrounding text already says it. Credits are a free usage quota shown in US-dollar units, not money.
 */
export function Credits({
  cents,
  word = true,
  signed = false,
  className,
}: {
  cents: number;
  /** Append " credits". */
  word?: boolean;
  /** Show "+" for positive amounts and a true minus for negative ones (ledger rows). */
  signed?: boolean;
  className?: string;
}) {
  const abs = formatUsd(Math.abs(cents));
  const sign = signed ? (cents > 0 ? "+" : cents < 0 ? "−" : "") : cents < 0 ? "−" : "";
  return (
    <span className={`num ${className ?? ""}`}>
      {sign}${abs}
      {word && " credits"}
    </span>
  );
}
