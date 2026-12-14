"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase";
import { BUSINESS_STEPS, WEBSITE_STEPS } from "@/lib/steps";

// Admin-only, but still checked: these values end up in the database and on clients' pages.
const text = (f: FormData, k: string, max = 500) => String(f.get(k) ?? "").trim().slice(0, max);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const id = (f: FormData, k: string) => { const v = text(f, k); if (!UUID.test(v)) throw new Error("Bad id."); return v; };
/** Only http(s) links are saved, so a link can never run script (e.g. javascript:). */
function siteUrl(raw: string) {
  if (!raw) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (u.protocol !== "https:" && u.protocol !== "http:") throw 0;
    return u.toString();
  } catch { throw new Error("Website must be a normal web address."); }
}

export async function createProject(f: FormData) {
  const { db } = await requireAdmin();
  const client_email = text(f, "client_email", 254).toLowerCase();
  const client_name = text(f, "client_name", 120);
  const business = text(f, "business", 160);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(client_email) || !client_name || !business) throw new Error("Name, business and a valid email are required.");
  const site_url = siteUrl(text(f, "site_url"));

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
  const { error } = await db.from("steps").update({ status }).eq("id", id(f, "id"));
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/${id(f, "project")}`);
}

export async function addUpdate(f: FormData) {
  const { db } = await requireAdmin();
  const body = text(f, "body", 4000);
  if (!body) return;
  const project = id(f, "project");
  const { error } = await db.from("updates").insert({ project_id: project, body });
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/${project}`);
}

export async function saveSite(f: FormData) {
  const { db } = await requireAdmin();
  const project = id(f, "project");
  const { error } = await db.from("projects").update({ site_url: siteUrl(text(f, "site_url")) }).eq("id", project);
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/${project}`);
}

/** Removes a project with its steps and updates (the database cascades). The client keeps their sign-in. */
export async function deleteProject(f: FormData) {
  const { db } = await requireAdmin();
  const { error } = await db.from("projects").delete().eq("id", id(f, "project"));
  if (error) throw new Error(error.message);
  redirect("/admin/clients");
}
