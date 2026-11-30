import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getSession } from "@/lib/auth";

export default async function Home() {
  await connection(); // per request: never prerendered at build time
  const session = await getSession();
  redirect(session ? "/dashboard" : "/login");
}
