import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { loadProjects } from "@/lib/portal-data";

export default async function Clients() {
  const { db } = await requireAdmin();
  const all = await loadProjects(db);
  return (
    <main className="wrap flex flex-col gap-4 py-8">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold tracking-tight">Clients</h1>
        <Link href="/admin/new" className="btn-primary h-11">+ New</Link>
      </div>
      <p className="text-sm tabular-nums text-muted">{all.length} total</p>
      {!all.length && <p className="card text-muted">No clients yet. <Link href="/admin/new" className="link">Add the first one</Link>.</p>}
      <ul className="flex flex-col gap-3">
        {all.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/${p.id}`} className="card group flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-wine font-display text-lg font-semibold text-white" aria-hidden>{p.business.charAt(0).toUpperCase()}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{p.business}</span>
                <span className="block truncate text-sm text-muted">{p.client_name} · {p.client_email}</span>
                <span className="mt-2 block h-1 overflow-hidden rounded-full bg-stone-100"><span className="bar-grow block h-full rounded-full bg-done" style={{ width: `${p.pct}%` }} /></span>
              </span>
              <span className="font-display text-lg font-semibold tabular-nums">{p.pct}%</span>
              <span className="text-muted transition group-hover:translate-x-0.5" aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
