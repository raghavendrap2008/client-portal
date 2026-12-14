import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { domainOf, loadProjects } from "@/lib/portal-data";
import { LABEL } from "@/lib/steps";

export default async function Domains() {
  const { db } = await requireAdmin();
  const all = await loadProjects(db);
  return (
    <main className="wrap flex flex-col gap-4 py-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Domains</h1>
      <p className="text-sm text-muted">Who has bought their domain, and which sites are live on it. The domain comes from each project&apos;s website link.</p>
      {!all.length && <p className="card text-muted">No projects yet.</p>}
      <ul className="card divide-y divide-line !py-2">
        {all.map((p) => {
          const bought = p.steps.find((s) => s.title === "Buy the domain name");
          const live = p.steps.find((s) => s.title === "Live on your domain");
          const d = domainOf(p.site_url);
          return (
            <li key={p.id}>
              <Link href={`/admin/${p.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                <span className="min-w-0 flex-1"><span className="block truncate font-medium">{d ?? "No domain yet"}</span><span className="block truncate text-sm text-muted">{p.business}</span></span>
                <Pill label="Bought" status={bought?.status} />
                <Pill label="Live" status={live?.status} />
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function Pill({ label, status }: { label: string; status?: "todo" | "doing" | "done" }) {
  const tone = status === "done" ? "bg-emerald-50 text-done" : status === "doing" ? "bg-amber-50 text-amber-800" : "bg-stone-100 text-muted";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${tone}`}>{label}: {status ? LABEL[status] : "—"}</span>;
}
