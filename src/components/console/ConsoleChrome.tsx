"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { Wordmark } from "@/components/Wordmark";
import styles from "./chrome.module.css";
import {
  ActivityIcon,
  ArrowUpRight,
  BookIcon,
  ChartsIcon,
  CodeIcon,
  CreditsIcon,
  DocsIcon,
  JobsIcon,
  KeyIcon,
  ModelsIcon,
  NewsIcon,
  OverviewIcon,
  PlaygroundIcon,
  RlhfIcon,
  SearchIcon,
  ShieldIcon,
  SignOutIcon,
  TicketIcon,
  UsersIcon,
} from "./Icons";
import { openQuickJump, QuickJump, ShortcutHint } from "./QuickJump";
import { SignOutButton } from "./SignOutButton";

type NavItem = {
  href: string;
  label: string;
  Icon: ComponentType<{ size?: number }>;
  external?: boolean;
  /** Active only on this exact path, not on pages below it (/admin, above /admin/users). */
  exact?: boolean;
};

const SECTIONS: { label: string; items: NavItem[] }[] = [
  {
    label: "Build",
    items: [
      { href: "/dashboard", label: "Overview", Icon: OverviewIcon },
      { href: "/playground", label: "Playground", Icon: PlaygroundIcon },
      { href: "/charts", label: "Charts", Icon: ChartsIcon },
      { href: "/rlhf", label: "RLHF Arena", Icon: RlhfIcon },
    ],
  },
  {
    label: "Account",
    items: [
      { href: "/keys", label: "API keys", Icon: KeyIcon },
      { href: "/billing", label: "Credits", Icon: CreditsIcon },
    ],
  },
  {
    label: "Learn",
    items: [
      { href: "/models", label: "Model Card", Icon: ModelsIcon },
      { href: "/news", label: "News", Icon: NewsIcon },
      { href: "/docs", label: "Docs", Icon: DocsIcon, external: true },
      { href: "/docs/charts", label: "API reference", Icon: CodeIcon, external: true },
    ],
  },
];

/** Rendered only when the layout says the signed-in user is an admin. */
const ADMIN_SECTION: { label: string; items: NavItem[] } = {
  label: "Admin",
  items: [
    { href: "/admin", label: "Admin overview", Icon: ShieldIcon, exact: true },
    { href: "/admin/users", label: "Users", Icon: UsersIcon },
    { href: "/admin/jobs", label: "Jobs", Icon: JobsIcon },
    { href: "/admin/rlhf", label: "RLHF Pool", Icon: RlhfIcon },
    { href: "/admin/codes", label: "Codes", Icon: TicketIcon },
    { href: "/admin/activity", label: "Activity", Icon: ActivityIcon },
  ],
};

export type ChromeUser = { name: string; image: string | null; email: string; balance: string };

function Avatar({ user, size }: { user: ChromeUser; size: number }) {
  if (user.image) {
    return <Image className={styles.avatar} src={user.image} alt="" width={size} height={size} unoptimized />;
  }
  return (
    <span className={styles.avatar} style={{ width: size, height: size }} aria-hidden="true">
      {user.name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

function NavSections({ onNavigate, isAdmin }: { onNavigate?: () => void; isAdmin?: boolean }) {
  const pathname = usePathname();
  const sections = isAdmin ? [...SECTIONS, ADMIN_SECTION] : SECTIONS;
  return (
    <>
      {sections.map((section) => (
        <div key={section.label} className={styles.navSection}>
          <p className={styles.navLabel} id={`nav-${section.label}${onNavigate ? "-sheet" : ""}`}>
            {section.label}
          </p>
          <ul className={styles.navList} aria-labelledby={`nav-${section.label}${onNavigate ? "-sheet" : ""}`}>
            {section.items.map(({ href, label, Icon, external, exact }) => {
              if (external) {
                return (
                  <li key={href}>
                    <a href={href} className={styles.navLink} target="_blank" rel="noopener" onClick={onNavigate}>
                      <Icon />
                      {label}
                      <ArrowUpRight size={13} className={styles.navExt} />
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </li>
                );
              }
              const active = pathname === href || (!exact && pathname.startsWith(`${href}/`));
              return (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    className={styles.navLink}
                    aria-current={active ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    <Icon />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}

function UserBlock({ user }: { user: ChromeUser }) {
  return (
    <div className={styles.user}>
      <Avatar user={user} size={32} />
      <div className={styles.userText}>
        <span className={styles.userName}>{user.name}</span>
        <span className={styles.userMeta}>Closed beta</span>
      </div>
      <SignOutButton className={styles.signOut}>
        <SignOutIcon />
        <span className="visually-hidden">Sign out</span>
      </SignOutButton>
    </div>
  );
}

function BalancePill({ user, onClick }: { user: ChromeUser; onClick?: () => void }) {
  return (
    <Link href="/billing" prefetch={false} className={styles.balance} onClick={onClick} aria-label={`$${user.balance} credits left. Open Credits`}>
      <span className="num">${user.balance}</span>
      <span className={styles.balanceWord}>credits</span>
    </Link>
  );
}

/**
 * The console's frame. Over 860px: a left sidebar (sections, user block) and a sticky top bar over
 * the content (quick jump, docs, balance). Under it: one top bar with a menu sheet. The active link
 * is marked with aria-current. `children` is the page column (main and footer).
 */
export function ConsoleChrome({
  user,
  isAdmin = false,
  children,
}: {
  user: ChromeUser;
  /** Adds the Admin section to the navigation. */
  isAdmin?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // While the sheet is open: lock page scroll, close on Escape or on widening past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    sheet.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>

      <aside className={styles.sidebar} aria-label="Console">
        <div className={styles.sideHead}>
          <Link href="/dashboard" prefetch={false} className={styles.home} aria-label="PrisX AI Platform, overview">
            <Wordmark />
            <span className={styles.homeRest}>Platform</span>
          </Link>
        </div>
        <nav aria-label="Console" className={styles.nav}>
          <NavSections isAdmin={isAdmin} />
        </nav>
        <div className={styles.sideFoot}>
          <UserBlock user={user} />
        </div>
      </aside>

      {/* Narrow screens */}
      <header className={styles.topbar} data-open={open || undefined}>
        <Link href="/dashboard" prefetch={false} className={styles.home} aria-label="PrisX AI Platform, overview" onClick={() => setOpen(false)}>
          <Wordmark />
          <span className={styles.homeRest}>Platform</span>
        </Link>
        <BalancePill user={user} onClick={() => setOpen(false)} />
        <button
          type="button"
          className={styles.iconButton}
          onClick={() => {
            setOpen(false);
            openQuickJump();
          }}
        >
          <SearchIcon size={17} />
          <span className="visually-hidden">Jump to a page</span>
        </button>
        <button
          ref={button}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="console-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </header>
      <div id="console-menu" ref={sheet} className={styles.sheet} hidden={!open}>
        <nav aria-label="Console menu" className={styles.nav}>
          <NavSections onNavigate={() => setOpen(false)} isAdmin={isAdmin} />
        </nav>
        <div className={styles.sheetFoot}>
          <UserBlock user={user} />
        </div>
      </div>

      <div className={styles.column}>
        {/* Wide screens */}
        <header className={styles.bar}>
          <button type="button" className={styles.jump} onClick={openQuickJump} aria-haspopup="dialog">
            <SearchIcon size={15} />
            <span className={styles.jumpText}>Jump to a page or doc…</span>
            <ShortcutHint className={styles.kbd} />
          </button>
          <div className={styles.barEnd}>
            <a href="/docs" className={styles.barLink} target="_blank" rel="noopener">
              <BookIcon />
              Docs
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <BalancePill user={user} />
          </div>
        </header>
        {children}
      </div>

      <QuickJump />
    </>
  );
}
