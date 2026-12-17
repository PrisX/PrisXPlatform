"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ChevronRight, ReturnIcon, SearchIcon } from "./Icons";
import styles from "./quickjump.module.css";

type Item = { group: "Console" | "Docs"; label: string; href: string; keywords: string };

/** Every page the console and the docs have. Nothing is searched beyond these names. */
const ITEMS: Item[] = [
  { group: "Console", label: "Overview", href: "/dashboard", keywords: "home dashboard stats activity" },
  { group: "Console", label: "Playground", href: "/playground", keywords: "make chart upload song audio" },
  { group: "Console", label: "Charts", href: "/charts", keywords: "jobs history download zip" },
  { group: "Console", label: "RLHF Arena", href: "/rlhf", keywords: "rlhf compare vote edit earn credits preference" },
  { group: "Console", label: "Model Card", href: "/models", keywords: "sonata 4.1 sft base aria benchmark eval" },
  { group: "Console", label: "News", href: "/news", keywords: "changelog updates release notes" },
  { group: "Console", label: "API keys", href: "/keys", keywords: "token create revoke secret" },
  { group: "Console", label: "Credits", href: "/billing", keywords: "balance quota billing" },
  { group: "Console", label: "Redeem credit code", href: "/billing#redeem", keywords: "promo code voucher credits redeem" },
  { group: "Console", label: "Credit ledger", href: "/billing#ledger", keywords: "grant charge refund rlhf history" },
  { group: "Console", label: "Pricing", href: "/billing#pricing", keywords: "cost per minute example" },
  { group: "Docs", label: "Docs overview", href: "/docs", keywords: "introduction quick start" },
  { group: "Docs", label: "Authentication", href: "/docs/authentication", keywords: "api key header bearer" },
  { group: "Docs", label: "Charts API", href: "/docs/charts", keywords: "reference endpoint create poll content" },
  { group: "Docs", label: "Models", href: "/docs/models", keywords: "sonata aria handsim controls" },
  { group: "Docs", label: "Credits and limits", href: "/docs/credits", keywords: "pricing quota limits rate" },
  { group: "Docs", label: "Errors", href: "/docs/errors", keywords: "status codes error types" },
];

const EVENT = "prisx:quick-jump";

/** Opens the quick-jump dialog from anywhere in the console. */
export function openQuickJump() {
  window.dispatchEvent(new Event(EVENT));
}

const noop = () => () => {};

function useIsMac() {
  return useSyncExternalStore(
    noop,
    () => /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent),
    () => false,
  );
}

/** "Ctrl K", or "⌘ K" on Apple keyboards (after hydration). */
export function ShortcutHint({ className }: { className?: string }) {
  const mac = useIsMac();
  return (
    <kbd className={className} aria-label={mac ? "Command K" : "Control K"}>
      {mac ? "⌘" : "Ctrl"} K
    </kbd>
  );
}

function search(query: string): Item[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return ITEMS;
  return ITEMS.filter((item) => {
    const hay = `${item.label} ${item.group} ${item.keywords} ${item.href}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

/**
 * A modal list of console and docs pages, filtered as you type: Ctrl/Cmd+K anywhere in the console,
 * arrows to move, Return to go, Escape to close. Built on <dialog>, so focus is trapped and returned.
 */
export function QuickJump() {
  const router = useRouter();
  const uid = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = search(query);
  const current = Math.min(active, Math.max(results.length - 1, 0));

  useEffect(() => {
    const show = () => {
      const d = dialog.current;
      if (!d || d.open) return;
      setQuery("");
      setActive(0);
      d.showModal();
      input.current?.focus();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      e.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else show();
    };
    window.addEventListener(EVENT, show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(EVENT, show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function go(item: Item | undefined) {
    if (!item) return;
    dialog.current?.close();
    router.push(item.href);
  }

  function onInputKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!results.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((current + step + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[current]);
    }
  }

  // Keep the highlighted option in view while arrowing through a long list.
  useEffect(() => {
    document.getElementById(`${uid}-opt-${current}`)?.scrollIntoView({ block: "nearest" });
  }, [current, uid]);

  const listId = `${uid}-list`;
  const groups = (["Console", "Docs"] as const)
    .map((g) => ({ g, items: results.map((item, i) => ({ item, i })).filter(({ item }) => item.group === g) }))
    .filter(({ items }) => items.length);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label="Jump to a page"
      onClick={(e) => {
        // A click on the backdrop (the dialog element itself, outside the panel) closes it.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.field}>
          <SearchIcon size={16} />
          <input
            ref={input}
            className={styles.input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `${uid}-opt-${current}` : undefined}
            aria-label="Page or doc name"
            placeholder="Jump to a page or doc…"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
          />
          <kbd className={styles.esc}>Esc</kbd>
        </div>

        <div className={styles.scroll}>
          <div id={listId} role="listbox" aria-label="Pages" className={styles.list}>
            {groups.map(({ g, items }) => (
              <div key={g} role="group" aria-labelledby={`${uid}-${g}`} className={styles.group}>
                <p id={`${uid}-${g}`} className={styles.groupLabel} role="presentation">
                  {g}
                </p>
                {items.map(({ item, i }) => (
                  <div
                    key={item.href}
                    id={`${uid}-opt-${i}`}
                    role="option"
                    aria-selected={i === current}
                    className={styles.option}
                    onMouseMove={() => i !== current && setActive(i)}
                    onClick={() => go(item)}
                  >
                    <span className={styles.optionLabel}>{item.label}</span>
                    <span className={styles.optionPath}>{item.href}</span>
                    {i === current ? (
                      <ReturnIcon size={14} className={styles.optionIcon} />
                    ) : (
                      <ChevronRight size={14} className={styles.optionIcon} />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
          {!results.length && (
            <p className={styles.none}>
              No page called &ldquo;{query.trim()}&rdquo;. Try &ldquo;keys&rdquo;, &ldquo;ledger&rdquo; or &ldquo;errors&rdquo;.
            </p>
          )}
        </div>
        <p className="visually-hidden" aria-live="polite">
          {results.length} {results.length === 1 ? "result" : "results"}
        </p>
      </div>
    </dialog>
  );
}
