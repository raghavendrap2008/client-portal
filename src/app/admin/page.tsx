import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { loadProjects, when } from "@/lib/portal-data";
import { Icon } from "@/components/top-bar";

export default async function AdminHome() {
  const { db } = await requireAdmin();
  const all = await loadProjects(db);
  const live = all.filter((p) => p.steps.some((s) => s.title === "Live on your domain" && s.status === "done"));
  const waiting = all.flatMap((p) => p.steps.filter((s) => s.owner === "client" && s.status !== "done").map((s) => ({ p, s })));
  const recent = all.flatMap((p) => p.updates.map((u) => ({ p, u }))).sort((a, b) => b.u.created_at.localeCompare(a.u.created_at)).slice(0, 5);
  const stats = [
    { label: "Clients", value: all.length, href: "/admin/clients" },
    { label: "In progress", value: all.filter((p) => p.pct < 100).length, href: "/admin/clients" },
    { label: "Live sites", value: live.length, href: "/admin/websites" },
    { label: "Waiting on clients", value: waiting.length, href: "#waiting" },
  ];

  return (
    <main className="wrap flex flex-col gap-8 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Overview</p>
          <h1 className="font-display text-4xl font-semibold tracking-tight">Your studio</h1>
        </div>
        <Link href="/admin/new" className="btn-primary h-11">+ New project</Link>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card rise !p-5 transition hover:-translate-y-0.5">
            <span className="block font-display text-4xl font-semibold tabular-nums">{s.value}</span>
            <span className="mt-1 block text-sm text-muted">{s.label}</span>
          </Link>
        ))}
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section id="waiting" className="card">
          <h2 className="font-display text-xl font-semibold">Waiting on clients</h2>
          {!waiting.length && <p className="mt-3 text-sm text-muted">Nothing waiting. Every client step is done.</p>}
          <ul className="mt-3 divide-y divide-line">
            {waiting.slice(0, 8).map(({ p, s }) => (
              <li key={s.id}>
                <Link href={`/admin/${p.id}`} className="flex items-center justify-between gap-3 py-3 text-sm hover:text-ink">
                  <span className="min-w-0"><span className="block truncate font-medium">{s.title}</span><span className="block truncate text-muted">{p.business}</span></span>
                  <span className="text-muted" aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="font-display text-xl font-semibold">Latest updates</h2>
          {!recent.length && <p className="mt-3 text-sm text-muted">No updates posted yet.</p>}
          <ul className="mt-3 divide-y divide-line">
            {recent.map(({ p, u }) => (
              <li key={u.id}>
                <Link href={`/admin/${p.id}`} className="block py-3 text-sm">
                  <span className="flex justify-between gap-3 text-muted"><span className="truncate font-medium text-ink">{p.business}</span><span className="shrink-0 tabular-nums">{when(u.created_at)}</span></span>
                  <span className="mt-0.5 line-clamp-2 block">{u.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        {([["users", "Clients", "/admin/clients"], ["globe", "Websites", "/admin/websites"], ["tag", "Domains", "/admin/domains"]] as const).map(([icon, label, href]) => (
          <Link key={href} href={href} className="card flex items-center gap-3 !p-4 transition hover:-translate-y-0.5">
            <span className="grid size-10 place-items-center rounded-xl bg-stone-100"><Icon name={icon} className="size-5" /></span>
            <span className="font-medium">{label}</span><span className="ml-auto text-muted" aria-hidden>→</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
