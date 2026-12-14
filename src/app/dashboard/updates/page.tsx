import { requireUser } from "@/lib/supabase";
import { loadProjects } from "@/lib/portal-data";
import { Updates } from "@/components/project-view";

export default async function UpdatesPage() {
  const { db } = await requireUser();
  const all = await loadProjects(db);
  return (
    <main className="wrap flex flex-col gap-6 py-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Updates</h1>
      {!all.length && <p className="card text-muted">No project yet.</p>}
      {all.map((p) => (
        <section key={p.id} className="flex flex-col gap-3">
          {all.length > 1 && <h2 className="font-display text-2xl font-semibold">{p.business}</h2>}
          <Updates updates={p.updates} />
        </section>
      ))}
    </main>
  );
}
