import Link from "next/link";
import { requireUser } from "@/lib/supabase";
import { loadProjects, when } from "@/lib/portal-data";
import { LABEL } from "@/lib/steps";
import { ProjectHeader } from "@/components/project-view";

export default async function Dashboard() {
  const { db, user } = await requireUser();
  const all = await loadProjects(db);
  if (!all.length) return <Empty email={user.email ?? ""} />;

  return (
    <main className="wrap flex flex-col gap-8 py-8">
      {all.map((p) => {
        const next = p.steps.find((s) => s.owner === "client" && s.status !== "done");
        const now = p.steps.find((s) => s.kind === "website" && s.status !== "done");
        const latest = p.updates[0];
        return (
          <article key={p.id} className="flex flex-col gap-4">
            <ProjectHeader p={p} steps={p.steps} />
            <div className="grid gap-3 md:grid-cols-3">
              <Tile href="/dashboard/progress" label="Where we are" title={now ? now.title : "Your website is live"} sub={now ? LABEL[now.status] : "All website steps done"} />
              <Tile href="/dashboard/progress" label="Your next step" title={next ? next.title : "Nothing for you right now"} sub={next ? "Only you can do this one" : "We will tell you when we need you"} />
              <Tile href="/dashboard/updates" label="Latest update" title={latest ? latest.body : "No updates yet"} sub={latest ? when(latest.created_at) : "We post here as we go"} />
            </div>
          </article>
        );
      })}
    </main>
  );
}

function Tile({ href, label, title, sub }: { href: string; label: string; title: string; sub: string }) {
  return (
    <Link href={href} className="card rise flex flex-col gap-1 !p-5 transition hover:-translate-y-0.5">
      <span className="text-sm text-muted">{label}</span>
      <span className="line-clamp-2 font-semibold">{title}</span>
      <span className="text-sm text-muted">{sub}</span>
    </Link>
  );
}

function Empty({ email }: { email: string }) {
  return (
    <main className="wrap py-10">
      <div className="card rise mx-auto mt-10 max-w-md text-center">
        <h1 className="font-display text-2xl font-semibold">Welcome</h1>
        <p className="mt-2 text-muted">No project is linked to {email} yet. We will add yours shortly.</p>
      </div>
    </main>
  );
}
