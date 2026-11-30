import Link from "next/link";
import ui from "@/app/ui.module.css";
import { EmptyState, PageHead } from "@/components/console/Page";

export default function AdminUserNotFound() {
  return (
    <>
      <PageHead lead="User not found." rest="Check the link and try again." />
      <EmptyState
        title="There's no user with that id"
        action={
          <Link href="/admin/users" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
            Back to Users
          </Link>
        }
      >
        The account may have been deleted, or the id may be mistyped. Search Users by name, email or Discord id.
      </EmptyState>
    </>
  );
}
