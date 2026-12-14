import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { loadProjects } from "@/lib/portal-data";
import { LABEL, percent } from "@/lib/steps";

export default async function Websites() {
  const { db } = await requireAdmin();
  const all = await loadProjects(db);
  return (
    <main className="wrap flex flex-col gap-4 py-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Websites</h1>
      <p className="text-sm text-muted">Every client site, its link and where the build is.</p>
      {!all.length && <p className="card text-muted">No projects yet.</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {all.map((p) => {
          const web = p.steps.filter((s) => s.kind === "website");
          const now = web.find((s) => s.status !== "done");
          return (
            <article key={p.id} className="card flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><h2 className="truncate font-semibold">{p.business}</h2><p className="truncate text-sm text-muted">{p.client_name}</p></div>
                <span className="font-display text-lg font-semibold tabular-nums">{percent(web)}%</span>
              </div>
              <p className="text-sm">{now ? <>Now: <b>{now.title}</b> · {LABEL[now.status]}</> : <b className="text-done">Built and live</b>}</p>
              <div className="flex flex-wrap gap-2 text-sm">
                {p.site_url
                  ? <a href={p.site_url} target="_blank" rel="noopener noreferrer" className="btn-ghost border border-line">Open site ↗</a>
                  : <span className="btn-ghost inline-flex items-center border border-dashed border-line text-muted">No link yet</span>}
                <Link href={`/admin/${p.id}`} className="btn-ghost inline-flex items-center border border-line">Manage</Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
