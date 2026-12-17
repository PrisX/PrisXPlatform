import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ApiError } from "@/lib/errors";
import { getJob, serializeJob } from "@/lib/jobs";
import { apiBase, currentUser } from "../../../current-user";
import { RegionStudio } from "./RegionStudio";

export const metadata: Metadata = { title: "Region Studio" };

export default async function ChartStudioPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  const { id } = await params;
  let job;
  try {
    job = await getJob(user.id, id);
  } catch (error) {
    if (error instanceof ApiError && error.type === "not_found_error") notFound();
    throw error;
  }
  if (job.status !== "succeeded") {
    redirect(`/charts/${encodeURIComponent(id)}`);
  }
  return <RegionStudio chart={serializeJob(job, apiBase())} />;
}
