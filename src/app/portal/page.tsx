import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase";

export default async function Home() {
  const { isAdmin } = await requireUser();
  redirect(isAdmin ? "/admin" : "/dashboard");
}
