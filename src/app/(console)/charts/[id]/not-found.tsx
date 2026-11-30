import Link from "next/link";
import ui from "@/app/ui.module.css";
import { EmptyState, PageHead } from "@/components/console/Page";

export default function ChartNotFound() {
  return (
    <>
      <PageHead lead="Chart not found." rest="Check the link and try again." />
      <EmptyState
        title="There's no chart job with that id on your account"
        action={
          <Link href="/charts" className={`${ui.pill} ${ui.pillDark} ${ui.pillSm}`}>
            Back to Charts
          </Link>
        }
      >
        The id may be mistyped, or the job may belong to a different account. Your own jobs are all listed under Charts.
      </EmptyState>
    </>
  );
}
