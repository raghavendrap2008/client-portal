"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase";
import { BUSINESS_STEPS, WEBSITE_STEPS } from "@/lib/steps";

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function createProject(f: FormData) {
  const { db } = await requireAdmin();
  const client_email = text(f, "client_email").toLowerCase();
  const client_name = text(f, "client_name");
  const business = text(f, "business");
  const url = text(f, "site_url");
  if (!client_email.includes("@") || !client_name || !business) throw new Error("Name, business and a valid email are required.");
  const site_url = url && !/^https?:\/\//.test(url) ? `https://${url}` : url || null;

  const { data, error } = await db.from("projects").insert({ client_email, client_name, business, site_url }).select("id").single();
  if (error) throw new Error(error.message);
  const steps = [
    ...WEBSITE_STEPS.map((title, i) => ({ project_id: data.id, kind: "website", title, owner: "us", sort: i })),
    ...BUSINESS_STEPS.map(([title, owner], i) => ({ project_id: data.id, kind: "business", title, owner, sort: 100 + i })),
  ];
  const { error: e2 } = await db.from("steps").insert(steps);
  if (e2) throw new Error(e2.message);
  redirect(`/admin/${data.id}`);
}

export async function setStatus(f: FormData) {
  const { db } = await requireAdmin();
  const status = text(f, "status");
  if (!["todo", "doing", "done"].includes(status)) throw new Error("Unknown status.");
  const { error } = await db.from("steps").update({ status }).eq("id", text(f, "id"));
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/${text(f, "project")}`);
}

export async function addUpdate(f: FormData) {
  const { db } = await requireAdmin();
  const body = text(f, "body");
  if (!body) return;
  const { error } = await db.from("updates").insert({ project_id: text(f, "project"), body });
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/${text(f, "project")}`);
}

export async function saveSite(f: FormData) {
  const { db } = await requireAdmin();
  const url = text(f, "site_url");
  const site_url = url && !/^https?:\/\//.test(url) ? `https://${url}` : url || null;
  const { error } = await db.from("projects").update({ site_url }).eq("id", text(f, "project"));
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/${text(f, "project")}`);
}
