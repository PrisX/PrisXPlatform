"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CheckIcon } from "@/components/console/Icons";
import { DEFAULT_MODEL, MODELS, type ModelId } from "@/lib/config";
import styles from "./ModelSelect.module.css";

function tagKind(id: ModelId): "primary" | "preview" | "neutral" {
  if (id === DEFAULT_MODEL) return "primary";
  if (id === "mpr-2.5-sft") return "preview";
  return "neutral";
}

/**
 * Editorial custom listbox dropdown for choosing an MPR model in the Playground.
 * Supports full keyboard navigation (ArrowUp/Down, Home/End, Enter/Space, Escape) and outside-click close.
 */
export function ModelSelect({
  value,
  onChange,
  disabled = false,
}: {
  value: ModelId;
  onChange: (next: ModelId) => void;
  disabled?: boolean;
}) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const selectedIdx = Math.max(
    0,
    MODELS.findIndex((m) => m.id === value),
  );
  const [activeIdx, setActiveIdx] = useState(selectedIdx);

  const current = MODELS[selectedIdx] ?? MODELS[0];
  const isOpen = open && !disabled;

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  function openMenu(initialIndex = selectedIdx) {
    if (disabled) return;
    setActiveIdx(initialIndex);
    setOpen(true);
  }

  function pick(idx: number) {
    const item = MODELS[idx];
    if (!item) return;
    onChange(item.id);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onTriggerKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) {
        openMenu(selectedIdx);
      } else {
        setActiveIdx((i) => (i + 1) % MODELS.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen) {
        openMenu(selectedIdx);
      } else {
        setActiveIdx((i) => (i - 1 + MODELS.length) % MODELS.length);
      }
    } else if (e.key === "Home" && isOpen) {
      e.preventDefault();
      setActiveIdx(0);
    } else if (e.key === "End" && isOpen) {
      e.preventDefault();
      setActiveIdx(MODELS.length - 1);
    } else if ((e.key === "Enter" || e.key === " ") && isOpen) {
      e.preventDefault();
      pick(activeIdx);
    } else if (e.key === "Tab" && isOpen) {
      setOpen(false);
    }
  }

  const listId = `${uid}-listbox`;

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        aria-activedescendant={isOpen ? `${uid}-opt-${MODELS[activeIdx]?.id}` : undefined}
        aria-label={`Model: ${current.name}`}
        onClick={() => (isOpen ? setOpen(false) : openMenu(selectedIdx))}
        onKeyDown={onTriggerKeyDown}
      >
        <span className={styles.triggerBody}>
          <span className={styles.headRow}>
            <span className={styles.name}>{current.name}</span>
            <span className={styles.codeId}>{current.id}</span>
            <span className={styles.tag} data-kind={tagKind(current.id)}>
              {current.badge}
            </span>
          </span>
          <span className={styles.tagline}>{current.tagline}</span>
        </span>
        <span className={styles.chevron} aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <ul id={listId} role="listbox" aria-label="Choose a model" className={styles.menu}>
          {MODELS.map((m, idx) => {
            const selected = m.id === value;
            const active = idx === activeIdx;
            const kind = tagKind(m.id);
            return (
              <li
                key={m.id}
                id={`${uid}-opt-${m.id}`}
                role="option"
                aria-selected={selected}
                data-active={active || undefined}
                data-preview={kind === "preview" || undefined}
                className={styles.option}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseDown={(e) => {
                  // Prevent trigger blur before selection completes.
                  e.preventDefault();
                }}
                onClick={() => pick(idx)}
              >
                <div className={styles.optionBody}>
                  <div className={styles.headRow}>
                    <span className={styles.name}>{m.name}</span>
                    <span className={styles.codeId}>{m.id}</span>
                    <span className={styles.tag} data-kind={kind}>
                      {m.badge}
                    </span>
                  </div>
                  <p className={styles.optionDesc}>{m.description}</p>
                </div>
                <span className={styles.check} aria-hidden="true">
                  <CheckIcon size={15} />
                </span>
              </li>
            );
          })}
          <li className={styles.menuFoot} aria-hidden="true">
            <span>All models share the same per-minute credit rate</span>
            <span>↑↓ · Enter</span>
          </li>
        </ul>
      )}
    </div>
  );
}
