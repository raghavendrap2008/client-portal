import { requireUser } from "@/lib/supabase";
import type { Project, Step, Update } from "@/lib/steps";
import { ProjectHeader, StepList, Updates } from "@/components/project-view";
import { TopBar } from "@/components/top-bar";

export default async function Dashboard() {
  const { db, user, isAdmin } = await requireUser();
  // Row-level security returns only the projects sent to this user's email.
  const { data: projects } = await db.from("projects").select("*").order("created_at");

  return (
    <>
      <TopBar email={user.email ?? ""} admin={isAdmin} />
      <main className="wrap flex flex-col gap-10 py-10">
        {!projects?.length && (
          <p className="card text-stone-700">No project is linked to {user.email} yet. We will add yours shortly.</p>
        )}
        {(projects as Project[] | null)?.map((p) => <ClientProject key={p.id} p={p} db={db} />)}
      </main>
    </>
  );
}

async function ClientProject({ p, db }: { p: Project; db: Awaited<ReturnType<typeof requireUser>>["db"] }) {
  const [{ data: steps }, { data: updates }] = await Promise.all([
    db.from("steps").select("*").eq("project_id", p.id).order("sort"),
    db.from("updates").select("*").eq("project_id", p.id).order("created_at", { ascending: false }),
  ]);
  const all = (steps ?? []) as Step[];
  return (
    <article className="flex flex-col gap-6">
      <ProjectHeader p={p} />
      <div className="grid gap-6 lg:grid-cols-2">
        <StepList title="Your website" steps={all.filter((s) => s.kind === "website")} />
        <StepList title="Your business setup" steps={all.filter((s) => s.kind === "business")} />
      </div>
      <Updates updates={(updates ?? []) as Update[]} />
    </article>
  );
}
