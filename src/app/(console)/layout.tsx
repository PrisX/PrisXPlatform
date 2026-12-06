import type { ReactNode } from "react";
import { ConsoleChrome } from "@/components/console/ConsoleChrome";
import { ConsoleFooter } from "@/components/console/ConsoleFooter";
import { formatUsd } from "@/lib/pricing";
import { currentUserContext } from "./current-user";
import styles from "./console-layout.module.css";

/**
 * Every signed-in console page. currentUserContext() resolves session, beta gate, user row, and
 * admin flag in a single Neon round trip shared with the page below.
 */
export default async function ConsoleLayout({ children }: { children: ReactNode }) {
  const { user, isAdmin: admin } = await currentUserContext();

  return (
    <div className={styles.shell}>
      <ConsoleChrome
        user={{ name: user.name, image: user.image, email: user.email, balance: formatUsd(user.balanceCents) }}
        isAdmin={admin}
      >
        <main id="main" className={styles.main} tabIndex={-1}>
          {children}
        </main>
        <ConsoleFooter />
      </ConsoleChrome>
    </div>
  );
}
