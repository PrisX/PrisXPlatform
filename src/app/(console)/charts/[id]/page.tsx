import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/errors";
import { getJob, serializeJob } from "@/lib/jobs";
import { apiBase, currentUser } from "../../current-user";
import { ChartDetail } from "./ChartDetail";

export const metadata: Metadata = { title: "Chart" };

export default async function ChartPage({ params }: PageProps<"/charts/[id]">) {
  const user = await currentUser();
  const { id } = await params;
  let job;
  try {
    job = await getJob(user.id, id);
  } catch (error) {
    if (error instanceof ApiError && error.type === "not_found_error") notFound();
    throw error;
  }
  return <ChartDetail initial={serializeJob(job, apiBase())} />;
}
