import type { ReactNode } from "react";
import styles from "@/app/(console)/console-layout.module.css";
import { ConsoleChrome } from "@/components/console/ConsoleChrome";
import { ConsoleFooter } from "@/components/console/ConsoleFooter";
import { formatUsd } from "@/lib/pricing";
import { currentAdmin } from "./admin/current-admin";

/**
 * The admin area, in the console's own frame. requireAdmin() answers anyone who isn't an admin
 * with a plain 404. Pages check again on their own: a layout never guards the page below it.
 */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await currentAdmin();

  return (
    <div className={styles.shell}>
      <ConsoleChrome
        user={{ name: admin.name, image: admin.image, email: admin.email, balance: formatUsd(admin.balanceCents) }}
        isAdmin
      >
        <main id="main" className={styles.main} tabIndex={-1}>
          {children}
        </main>
        <ConsoleFooter />
      </ConsoleChrome>
    </div>
  );
}
