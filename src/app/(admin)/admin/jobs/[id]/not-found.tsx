import Link from "next/link";
import ui from "@/app/ui.module.css";
import { EmptyState, PageHead } from "@/components/console/Page";

export default function AdminJobNotFound() {
  return (
    <>
      <PageHead lead="Job not found." rest="Check the link and try again." />
      <EmptyState
        title="There's no chart job with that id"
        action={
          <Link href="/admin/jobs" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
            Back to Jobs
          </Link>
        }
      >
        Job ids look like chart_… and are listed under Jobs, newest first.
      </EmptyState>
    </>
  );
}
