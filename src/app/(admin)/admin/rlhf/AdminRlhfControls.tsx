"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ui from "@/app/ui.module.css";
import c from "@/components/console/console.module.css";
import { DownloadIcon, RefreshIcon } from "@/components/console/Icons";
import { errorMessage } from "@/components/console/types";
import type { OriginRlhfStatus } from "@/lib/origin";

export function AdminRlhfControls({ originStatus }: { originStatus: OriginRlhfStatus | null }) {
  const router = useRouter();
  const [syncing, setSyncing] = useState(false);
  const [refilling, setRefilling] = useState(false);
  const [count, setCount] = useState("12");
  const [bars, setBars] = useState("4");
  const [songsDir, setSongsDir] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSync() {
    setSyncing(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch("/admin/rlhf/sync", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ limit: 300 }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setError(errorMessage(body, `Sync failed (HTTP ${res.status}).`));
        return;
      }
      const d = body as { fetched: number; inserted: number; totalActive: number };
      setMessage(`Synced ${d.fetched} clips from origin (${d.inserted} new, ${d.totalActive} active in DB).`);
      router.refresh();
    } catch {
      setError("Could not reach /admin/rlhf/sync.");
    } finally {
      setSyncing(false);
    }
  }

  async function handleRefill() {
    setRefilling(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch("/admin/rlhf/refill", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          count: Number(count) || 12,
          bars: Number(bars) || 4,
          songs_dir: songsDir.trim() || undefined,
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setError(errorMessage(body, `Refill failed (HTTP ${res.status}).`));
        return;
      }
      const d = body as { started: boolean; refilling: boolean; message?: string; count?: number };
      setMessage(
        d.started
          ? `Origin started generating ${d.count ?? count} new clips in the background. Click "Sync from Origin" once ready.`
          : (d.message ?? "Origin refill is already running."),
      );
      router.refresh();
    } catch {
      setError("Could not reach /admin/rlhf/refill.");
    } finally {
      setRefilling(false);
    }
  }

  return (
    <div className={c.panel} style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <div>
          <strong style={{ fontSize: "1rem" }}>Origin clip pool</strong>
          <p className={`${c.small} ${c.muted}`} style={{ marginTop: 4 }}>
            {originStatus ? (
              <>
                Online · <span className="num">{originStatus.clip_count}</span> clip(s) on disk ·{" "}
                {originStatus.songs_configured
                  ? `${originStatus.songs_count} songs in ${originStatus.songs_dir}`
                  : "MPR_RLHF_SONGS_DIR not set (pass a path below or set env var on origin)"}
                {originStatus.refilling ? " · Refill running…" : ""}
              </>
            ) : (
              "Origin offline or unreachable right now."
            )}
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button
            type="button"
            className={`${ui.pill} ${ui.pillLight} ${ui.pillSm} ${c.btnLight}`}
            onClick={() => void handleSync()}
            disabled={syncing}
          >
            <RefreshIcon size={14} />
            {syncing ? "Syncing…" : "Sync from Origin"}
          </button>
          <a href="/admin/rlhf/export" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
            <DownloadIcon size={14} />
            Export DPO JSONL
          </a>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) 90px 80px auto",
          gap: 10,
          alignItems: "end",
          paddingTop: 12,
          borderTop: "1px solid var(--line)",
        }}
      >
        <label style={{ display: "grid", gap: 4, fontSize: "0.82rem", color: "var(--fg-2)" }}>
          <span>Origin songs folder (optional override)</span>
          <input
            className="field"
            value={songsDir}
            onChange={(e) => setSongsDir(e.target.value)}
            placeholder={originStatus?.songs_dir || "Uses $MPR_RLHF_SONGS_DIR on origin"}
          />
        </label>
        <label style={{ display: "grid", gap: 4, fontSize: "0.82rem", color: "var(--fg-2)" }}>
          <span>Clips</span>
          <input
            className="field num"
            type="number"
            min={1}
            max={60}
            value={count}
            onChange={(e) => setCount(e.target.value)}
          />
        </label>
        <label style={{ display: "grid", gap: 4, fontSize: "0.82rem", color: "var(--fg-2)" }}>
          <span>Bars</span>
          <input
            className="field num"
            type="number"
            min={2}
            max={8}
            value={bars}
            onChange={(e) => setBars(e.target.value)}
          />
        </label>
        <button
          type="button"
          className={`${ui.pill} ${ui.pillDark} ${ui.pillSm} ${c.btnGhost}`}
          onClick={() => void handleRefill()}
          disabled={refilling}
          style={{ height: 40 }}
        >
          {refilling ? "Starting…" : "Generate batch"}
        </button>
      </div>

      {message && <p className={c.notice}>{message}</p>}
      {error && (
        <p className={c.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
