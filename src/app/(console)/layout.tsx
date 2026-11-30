import type { ReactNode } from "react";
import { ConsoleChrome } from "@/components/console/ConsoleChrome";
import { ConsoleFooter } from "@/components/console/ConsoleFooter";
import { isAdmin } from "@/lib/admin";
import { formatUsd } from "@/lib/pricing";
import { currentUser } from "./current-user";
import styles from "./console-layout.module.css";

/**
 * Every signed-in console page. requireUser() sends signed-out visitors to /login and anyone the
 * Discord gate refuses to /no-access, so pages below can assume an allowed user. Admins also see
 * the Admin section in the navigation.
 */
export default async function ConsoleLayout({ children }: { children: ReactNode }) {
  const user = await currentUser();
  const admin = await isAdmin(user.id);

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
