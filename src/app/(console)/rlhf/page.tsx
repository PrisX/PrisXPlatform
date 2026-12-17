import type { Metadata } from "next";
import Link from "next/link";
import ui from "@/app/ui.module.css";
import { ArrowRight } from "@/components/console/Icons";
import { PageHead } from "@/components/console/Page";
import { isAdmin } from "@/lib/admin";
import {
  RLHF_EDIT_REWARD_CENTS,
  RLHF_REWRITE_REWARD_CENTS,
  RLHF_VOTE_REWARD_CENTS,
} from "@/lib/config";
import { formatUsd } from "@/lib/pricing";
import { getNextClipForUser } from "@/lib/rlhf";
import { currentUser } from "../current-user";
import { RlhfArena } from "./RlhfArena";

export const metadata: Metadata = { title: "RLHF Arena" };

export default async function RlhfPage() {
  const user = await currentUser();
  const [{ assignment, stats }, admin] = await Promise.all([getNextClipForUser(user.id), isAdmin(user.id)]);

  return (
    <>
      <PageHead
        lead="RLHF Arena."
        rest="Compare short 4-bar clips, fix phrasing in simai, earn credits."
        lede={`Watch two blind Sonata 4.1 SFT takes on the exact same 4-bar phrase and vote (+$${formatUsd(RLHF_VOTE_REWARD_CENTS)}), edit either version (+$${formatUsd(RLHF_EDIT_REWARD_CENTS)}), or write your own take (+$${formatUsd(RLHF_REWRITE_REWARD_CENTS)}) — with no daily cap.`}
        actions={
          <Link href="/models" className={`${ui.pill} ${ui.pillDark}`}>
            Sonata 4.1 Model Card
            <ArrowRight size={14} />
          </Link>
        }
      />

      <RlhfArena initialAssignment={assignment} initialStats={stats} isAdmin={admin} />
    </>
  );
}
