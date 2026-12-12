import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase";
import { LABEL, type Project, type Step, type Update } from "@/lib/steps";
import { ProjectHeader, StepList, Updates } from "@/components/project-view";
import { TopBar } from "@/components/top-bar";
import { addUpdate, saveSite, setStatus } from "../actions";

export default async function ProjectAdmin({ params }: PageProps<"/admin/[id]">) {
  const { id } = await params;
  const { db, user } = await requireAdmin();
  const [{ data: p }, { data: steps }, { data: updates }] = await Promise.all([
    db.from("projects").select("*").eq("id", id).maybeSingle(),
    db.from("steps").select("*").eq("project_id", id).order("sort"),
    db.from("updates").select("*").eq("project_id", id).order("created_at", { ascending: false }),
  ]);
  if (!p) notFound();
  const all = (steps ?? []) as Step[];

  const picker = (s: Step) => (
    <form action={setStatus} className="flex gap-1">
      <input type="hidden" name="id" value={s.id} />
      <input type="hidden" name="project" value={id} />
      {(["todo", "doing", "done"] as const).map((v) => (
        <button key={v} name="status" value={v} aria-pressed={s.status === v}
          className={`h-9 rounded-md px-2 text-xs ${s.status === v ? "bg-stone-900 text-white" : "bg-stone-100 hover:bg-stone-200"}`}>
          {LABEL[v]}
        </button>
      ))}
    </form>
  );

  return (
    <>
      <TopBar email={user.email ?? ""} admin />
      <main className="wrap flex flex-col gap-6 py-10">
        <Link href="/admin" className="link w-fit text-sm">← All clients</Link>
        <ProjectHeader p={p as Project} />
        <p className="text-sm text-stone-600">Client signs in with <b>{(p as Project).client_email}</b></p>

        <form action={saveSite} className="card flex flex-col gap-2 sm:flex-row sm:items-end">
          <input type="hidden" name="project" value={id} />
          <label className="flex flex-1 flex-col gap-1 text-sm font-medium">
            Website link
            <input name="site_url" defaultValue={(p as Project).site_url ?? ""} className="h-11 rounded-lg border border-stone-300 px-3 text-base font-normal" />
          </label>
          <button className="btn-primary h-11">Save link</button>
        </form>

        <div className="grid gap-6 lg:grid-cols-2">
          <StepList title="Website" steps={all.filter((s) => s.kind === "website")} action={picker} />
          <StepList title="Business setup" steps={all.filter((s) => s.kind === "business")} action={picker} />
        </div>

        <form action={addUpdate} className="card flex flex-col gap-3">
          <input type="hidden" name="project" value={id} />
          <label htmlFor="body" className="text-lg font-semibold">Post an update</label>
          <textarea id="body" name="body" rows={3} required className="rounded-lg border border-stone-300 p-3 text-base"
            placeholder="Example: The home page design is ready for your review." />
          <button className="btn-primary h-11 w-fit px-5">Post update</button>
        </form>
        <Updates updates={(updates ?? []) as Update[]} />
      </main>
    </>
  );
}
