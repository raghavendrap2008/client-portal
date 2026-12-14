import type { requireUser } from "@/lib/supabase";
import { percent, type Project, type Step, type Update } from "@/lib/steps";

type Db = Awaited<ReturnType<typeof requireUser>>["db"];
export type Full = Project & { steps: Step[]; updates: Update[]; pct: number };

/** Every project this user may see (row-level security decides), with its steps and updates, newest first. */
export async function loadProjects(db: Db): Promise<Full[]> {
  const [{ data: projects }, { data: steps }, { data: updates }] = await Promise.all([
    db.from("projects").select("*").order("created_at", { ascending: false }),
    db.from("steps").select("*").order("sort"),
    db.from("updates").select("*").order("created_at", { ascending: false }),
  ]);
  return ((projects ?? []) as Project[]).map((p) => {
    const s = ((steps ?? []) as (Step & { project_id: string })[]).filter((x) => x.project_id === p.id);
    return { ...p, steps: s, updates: ((updates ?? []) as (Update & { project_id: string })[]).filter((u) => u.project_id === p.id), pct: percent(s) };
  });
}

/** The domain a project's website lives on, from its saved link. */
export const domainOf = (url: string | null) => {
  try { return url ? new URL(url).hostname.replace(/^www\./, "") : null; } catch { return null; }
};

export const when = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
