import { requireUser } from "@/lib/supabase";
import type { Project, Step, Update } from "@/lib/steps";
import { Checklist, ProjectHeader, Timeline, Updates } from "@/components/project-view";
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
          <div className="card rise mx-auto mt-10 max-w-md text-center">
            <h1 className="font-display text-2xl font-semibold">Welcome</h1>
            <p className="mt-2 text-muted">No project is linked to {user.email} yet. We will add yours shortly.</p>
          </div>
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
      <ProjectHeader p={p} steps={all} />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Timeline title="Your website" steps={all.filter((s) => s.kind === "website")} />
        <Checklist title="Your business setup" steps={all.filter((s) => s.kind === "business")} />
      </div>
      <Updates updates={(updates ?? []) as Update[]} />
    </article>
  );
}
