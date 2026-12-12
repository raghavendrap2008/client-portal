import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { percent, type Project, type Step } from "@/lib/steps";
import { TopBar } from "@/components/top-bar";
import { createProject } from "./actions";

export default async function Admin() {
  const { db, user } = await requireAdmin();
  const [{ data: projects }, { data: steps }] = await Promise.all([
    db.from("projects").select("*").order("created_at", { ascending: false }),
    db.from("steps").select("project_id,status"),
  ]);

  return (
    <>
      <TopBar email={user.email ?? ""} admin />
      <main className="wrap grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-4">
          <div className="flex items-end justify-between">
            <h1 className="font-display text-4xl font-semibold tracking-tight">Clients</h1>
            <span className="text-sm tabular-nums text-muted">{projects?.length ?? 0} total</span>
          </div>
          {!projects?.length && <p className="card text-muted">No clients yet. Add the first one.</p>}
          <ul className="flex flex-col gap-3">
            {(projects as Project[] | null)?.map((p) => {
              const pct = percent(((steps ?? []) as (Step & { project_id: string })[]).filter((s) => s.project_id === p.id));
              return (
                <li key={p.id}>
                  <Link href={`/admin/${p.id}`} className="card group flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-lg">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink font-display text-lg font-semibold text-white" aria-hidden>
                      {p.business.charAt(0).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{p.business}</span>
                      <span className="block truncate text-sm text-muted">{p.client_name} · {p.client_email}</span>
                      <span className="mt-2 block h-1 overflow-hidden rounded-full bg-stone-100">
                        <span className="bar-grow block h-full rounded-full bg-done" style={{ width: `${pct}%` }} />
                      </span>
                    </span>
                    <span className="font-display text-lg font-semibold tabular-nums">{pct}%</span>
                    <span className="text-muted transition group-hover:translate-x-0.5" aria-hidden>→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card h-fit lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-semibold">Add a client</h2>
          <form action={createProject} className="mt-4 flex flex-col gap-3">
            <Field name="client_name" label="Client's name" />
            <Field name="business" label="Business name" />
            <Field name="client_email" label="Client's email (they sign in with it)" type="email" />
            <Field name="site_url" label="Website (optional)" required={false} />
            <button className="btn-primary h-12">Add client</button>
          </form>
        </section>
      </main>
    </>
  );
}

function Field({ name, label, type = "text", required = true }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input name={name} type={type} required={required} className="input h-11 font-normal" />
    </label>
  );
}
