import { requireUser } from "@/lib/supabase";
import { loadProjects } from "@/lib/portal-data";
import { Checklist, Timeline } from "@/components/project-view";

export default async function Progress() {
  const { db } = await requireUser();
  const all = await loadProjects(db);
  return (
    <main className="wrap flex flex-col gap-8 py-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Progress</h1>
      {!all.length && <p className="card text-muted">No project yet.</p>}
      {all.map((p) => (
        <section key={p.id} className="flex flex-col gap-4">
          {all.length > 1 && <h2 className="font-display text-2xl font-semibold">{p.business}</h2>}
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Timeline title="Your website" steps={p.steps.filter((s) => s.kind === "website")} />
            <Checklist title="Your business setup" steps={p.steps.filter((s) => s.kind === "business")} />
          </div>
        </section>
      ))}
    </main>
  );
}
