/**
 * Small stroke icons drawn in currentColor (paper or dim paper only). 16px by default; every one is
 * decorative, so the text beside it carries the meaning.
 */

import type { ReactNode } from "react";

type IconProps = { size?: number; className?: string };

function Svg({ size = 16, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function ArrowRight(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </Svg>
  );
}

export function ArrowLeft(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M13 8H3M7 4 3 8l4 4" />
    </Svg>
  );
}

/** Opens elsewhere (the public docs). */
export function ArrowUpRight(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 11 11 5M6 5h5v5" />
    </Svg>
  );
}

export function CopyIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" />
    </Svg>
  );
}

export function CheckIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m3 8.5 3.2 3L13 4.5" />
    </Svg>
  );
}

export function DownloadIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
    </Svg>
  );
}

export function PlayIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 3.5 12.5 8 5 12.5z" />
    </Svg>
  );
}

export function UploadIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 10.5v-8M4.5 6 8 2.5 11.5 6M3 13.5h10" />
    </Svg>
  );
}

export function OverviewIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
    </Svg>
  );
}

export function PlaygroundIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M2 8h1.5M5 5v6M8 2.5v11M11 5.5v5M14 8h-.5" />
    </Svg>
  );
}

export function ChartsIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="M8 2.5v2M8 11.5v2M2.5 8h2M11.5 8h2" />
    </Svg>
  );
}

export function KeyIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="5.5" cy="10.5" r="3" />
      <path d="m7.7 8.3 5.8-5.8M11 5l1.8 1.8M9.6 6.4l1.4 1.4" />
    </Svg>
  );
}

export function CreditsIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="M2 6.5h12M4.5 10h3" />
    </Svg>
  );
}

export function DocsIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M3 2.5h7l3 3v8H3z" />
      <path d="M10 2.5v3h3M5.5 8.5h5M5.5 11h3.5" />
    </Svg>
  );
}

export function SearchIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3 3" />
    </Svg>
  );
}

/** An open book: the docs link in the top bar. */
export function BookIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 4.5C6.8 3.4 5 3 2.5 3v9.5c2.5 0 4.3.4 5.5 1.5 1.2-1.1 3-1.5 5.5-1.5V3C11 3 9.2 3.4 8 4.5Z" />
      <path d="M8 4.5V14" />
    </Svg>
  );
}

/** Angle brackets: the API reference. */
export function CodeIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3 7 13" />
    </Svg>
  );
}

/** A padlock: authentication. */
export function LockIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2M8 10v1.5" />
    </Svg>
  );
}

/** A dial: credits and limits. */
export function GaugeIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M2.5 11.5a5.5 5.5 0 1 1 11 0" />
      <path d="M8 11.5 10.5 7M2.5 13.5h11" />
    </Svg>
  );
}

/** A shield: the admin overview. */
export function ShieldIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 1.75 13 3.5v4c0 3.1-2.1 5.5-5 6.75C5.1 13 3 10.6 3 7.5v-4z" />
      <path d="m5.75 8 1.6 1.6 2.9-3.1" />
    </Svg>
  );
}

/** A ticket: invite and credit codes in admin. */
export function TicketIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M2 5a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 14 5v1.5a1.5 1.5 0 0 0 0 3V11a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11V9.5a1.5 1.5 0 0 0 0-3Z" />
      <path d="M6.5 3.75v8.5" strokeDasharray="1.5 2" />
    </Svg>
  );
}

/** Two people: the admin user list. */
export function UsersIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="6" cy="5.5" r="2.5" />
      <path d="M1.75 13.5c.4-2.4 2.1-3.75 4.25-3.75s3.85 1.35 4.25 3.75" />
      <path d="M10.5 3.2a2.5 2.5 0 0 1 0 4.6M12 9.9c1.2.5 2 1.7 2.25 3.6" />
    </Svg>
  );
}

/** Stacked rows: every chart job on the platform. */
export function JobsIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="2.5" y="2.5" width="11" height="3.5" rx="1" />
      <rect x="2.5" y="10" width="11" height="3.5" rx="1" />
      <path d="M4.5 8h7" />
    </Svg>
  );
}

/** A pulse line: the activity timeline. */
export function ActivityIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M1.75 8.5h2.5l1.75-4.5 3 9 1.75-4.5h3.5" />
    </Svg>
  );
}

/** A circular arrow: refresh, check again. */
export function RefreshIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M13 8a5 5 0 1 1-1.6-3.7" />
      <path d="M13 2.5v3h-3" />
    </Svg>
  );
}

export function ChevronRight(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m6 3.5 4.5 4.5L6 12.5" />
    </Svg>
  );
}

/** An enter key, for "press Return to open" in the quick-jump list. */
export function ReturnIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M13 3.5v4a2 2 0 0 1-2 2H3M6 6.5l-3 3 3 3" />
    </Svg>
  );
}

export function SignOutIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M6.5 13.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3M10.5 11 13.5 8l-3-3M13.5 8H6" />
    </Svg>
  );
}

export function CloseIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </Svg>
  );
}

/** Side-by-side comparison frames: the RLHF arena. */
export function RlhfIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="2" y="3" width="5" height="10" rx="1.2" />
      <rect x="9" y="3" width="5" height="10" rx="1.2" />
      <path d="M4.5 6.5h.01M11.5 9.5h.01" />
    </Svg>
  );
}

/** Stacked cards / layers: the Model Card page. */
export function ModelsIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 2.25 13.5 5.25 8 8.25 2.5 5.25z" />
      <path d="m2.5 8.25 5.5 3 5.5-3" />
      <path d="m2.5 11.25 5.5 3 5.5-3" />
    </Svg>
  );
}

/** Dispatch sheet: release news and changelog. */
export function NewsIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
      <path d="M5 6h6M5 9h6M5 11.5h3.5" />
    </Svg>
  );
}

/** Discord's mark, filled in currentColor (ink on the paper button). */
export function DiscordMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        stroke="none"
        d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1 0-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1 0 .13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.78 1.36 1.23 1.99a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42Z"
      />
    </svg>
  );
}

/** Google's "G", drawn in one colour to sit quietly on a disabled ghost button. */
export function GoogleMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        stroke="none"
        d="M21.6 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.39a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.9-1.74 2.98-4.3 2.98-7.33ZM12 22c2.7 0 4.96-.9 6.62-2.43l-3.23-2.5c-.9.6-2.04.96-3.39.96-2.6 0-4.81-1.76-5.6-4.12H3.07v2.58A10 10 0 0 0 12 22Zm-5.6-8.09a6 6 0 0 1 0-3.82V7.51H3.07a10 10 0 0 0 0 8.98l3.33-2.58ZM12 5.96c1.47-.02 2.89.53 3.95 1.55l2.86-2.86A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.51L6.4 10.1C7.18 7.73 9.4 5.96 12 5.96Z"
      />
    </svg>
  );
}
