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
          <h1 className="text-3xl font-semibold tracking-tight">Clients</h1>
          {!projects?.length && <p className="card text-stone-600">No clients yet. Add the first one.</p>}
          <ul className="flex flex-col gap-3">
            {(projects as Project[] | null)?.map((p) => {
              const pct = percent(((steps ?? []) as (Step & { project_id: string })[]).filter((s) => s.project_id === p.id));
              return (
                <li key={p.id}>
                  <Link href={`/admin/${p.id}`} className="card flex items-center justify-between gap-4 transition hover:-translate-y-0.5 hover:shadow-md">
                    <span>
                      <span className="block font-semibold">{p.business}</span>
                      <span className="text-sm text-stone-600">{p.client_name} · {p.client_email}</span>
                    </span>
                    <span className="text-sm font-medium tabular-nums">{pct}%</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card h-fit">
          <h2 className="text-lg font-semibold">Add a client</h2>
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
      <input name={name} type={type} required={required} className="h-11 rounded-lg border border-stone-300 bg-white px-3 text-base font-normal outline-none focus:border-stone-900" />
    </label>
  );
}
