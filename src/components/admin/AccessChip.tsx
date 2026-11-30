import styles from "./admin.module.css";
import { reasonLabel } from "./labels";

type State = "granted" | "refused" | "suspended" | "unchecked";

function Glyph({ state }: { state: State }) {
  const common = {
    width: 12,
    height: 12,
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };
  switch (state) {
    case "granted":
      return (
        <svg {...common}>
          <path d="m2.5 6.25 2.25 2.25L9.5 3.75" />
        </svg>
      );
    case "refused":
      return (
        <svg {...common}>
          <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
        </svg>
      );
    case "suspended":
      return (
        <svg {...common}>
          <path d="M4.5 3v6M7.5 3v6" />
        </svg>
      );
    case "unchecked":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="4.25" strokeDasharray="2 2" />
        </svg>
      );
  }
}

/**
 * A user's access at a glance: granted (outline, check), refused with the reason (dashed),
 * suspended (solid paper, the state an admin must not miss) or not checked yet.
 */
export function AccessChip({
  granted,
  reason,
  checkedAt,
  blockedAt,
}: {
  granted: boolean;
  reason: string | null;
  checkedAt: Date | null;
  blockedAt: Date | null;
}) {
  const state: State = blockedAt ? "suspended" : !checkedAt ? "unchecked" : granted ? "granted" : "refused";
  const text =
    state === "suspended"
      ? "Suspended"
      : state === "unchecked"
        ? "Not checked"
        : state === "granted"
          ? "Granted"
          : reasonLabel(reason);
  return (
    <span className={styles.access} data-state={state}>
      <Glyph state={state} />
      {state === "refused" && <span className="visually-hidden">Refused: </span>}
      {text}
    </span>
  );
}
