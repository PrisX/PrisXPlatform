"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { signOut } from "@/lib/auth-client";

/**
 * Signs out, then replaces the page with /login and refreshes, so no signed-in page is left in the
 * router cache. Still goes to /login if the sign-out request fails (e.g. the session was already gone).
 */
export function SignOutButton({ className, children }: { className?: string; children: ReactNode }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    try {
      await signOut();
    } catch {
      // Nothing to undo: the next page asks for sign-in either way.
    }
    router.replace("/login");
    router.refresh();
  }

  return (
    <button type="button" className={className} onClick={run} disabled={busy} aria-busy={busy || undefined}>
      {children}
    </button>
  );
}
