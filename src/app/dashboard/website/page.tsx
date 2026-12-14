import { requireUser } from "@/lib/supabase";
import { domainOf, loadProjects } from "@/lib/portal-data";
import { LABEL } from "@/lib/steps";
import { waLink } from "@/lib/studio";

export default async function Website() {
  const { db } = await requireUser();
  const all = await loadProjects(db);
  return (
    <main className="wrap flex flex-col gap-6 py-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Your website</h1>
      {!all.length && <p className="card text-muted">No project yet.</p>}
      {all.map((p) => {
        const d = domainOf(p.site_url);
        const bought = p.steps.find((s) => s.title === "Buy the domain name");
        const live = p.steps.find((s) => s.title === "Live on your domain");
        return (
          <section key={p.id} className="card flex flex-col gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">{p.business}</h2>
              <p className="mt-1 text-muted">{d ?? "Your web address appears here once it is set up."}</p>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-stone-50 p-4"><dt className="text-sm text-muted">Domain</dt><dd className="font-semibold">{bought ? LABEL[bought.status] : "—"}</dd></div>
              <div className="rounded-xl bg-stone-50 p-4"><dt className="text-sm text-muted">Live on your domain</dt><dd className="font-semibold">{live ? LABEL[live.status] : "—"}</dd></div>
            </dl>
            <div className="flex flex-wrap gap-2">
              {p.site_url && <a href={p.site_url} target="_blank" rel="noopener noreferrer" className="btn-primary h-11">Open my website ↗</a>}
              <a href={waLink(`Hi, a change request for ${p.business}: `)} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex h-11 items-center border border-line">Request a change</a>
            </div>
          </section>
        );
      })}
    </main>
  );
}
