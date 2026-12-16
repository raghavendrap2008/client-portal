import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase";
import { LABEL, type Project, type Step, type Update } from "@/lib/steps";
import { Checklist, ProjectHeader, Timeline, Updates } from "@/components/project-view";
import { HoldButton, SubmitButton } from "@/components/craft";
import { addUpdate, deleteProject, saveSite, setStatus } from "../actions";

export default async function ProjectAdmin({ params }: PageProps<"/admin/[id]">) {
  const { id } = await params;
  const { db } = await requireAdmin();
  const [{ data: p }, { data: steps }, { data: updates }] = await Promise.all([
    db.from("projects").select("*").eq("id", id).maybeSingle(),
    db.from("steps").select("*").eq("project_id", id).order("sort"),
    db.from("updates").select("*").eq("project_id", id).order("created_at", { ascending: false }),
  ]);
  if (!p) notFound();
  const all = (steps ?? []) as Step[];

  const picker = (s: Step) => (
    <form action={setStatus} className="flex gap-0.5 rounded-lg bg-stone-100 p-0.5">
      <input type="hidden" name="id" value={s.id} />
      <input type="hidden" name="project" value={id} />
      {(["todo", "doing", "done"] as const).map((v) => (
        <button key={v} name="status" value={v} aria-pressed={s.status === v}
          className={`h-9 rounded-md px-2.5 text-xs font-medium transition ${s.status === v ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"}`}>
          {LABEL[v]}
        </button>
      ))}
    </form>
  );

  return (
      <main className="wrap flex flex-col gap-6 py-8">
        <Link href="/admin/clients" className="link w-fit text-sm">← All clients</Link>
        <ProjectHeader p={p as Project} steps={all} />
        <p className="text-sm text-muted">Client signs in with <b>{(p as Project).client_email}</b></p>

        <form action={saveSite} className="card flex flex-col gap-2 sm:flex-row sm:items-end">
          <input type="hidden" name="project" value={id} />
          <label className="flex flex-1 flex-col gap-1 text-sm font-medium">
            Website link
            <input name="site_url" defaultValue={(p as Project).site_url ?? ""} className="input font-normal" />
          </label>
          <SubmitButton className="btn-primary h-11">Save link</SubmitButton>
        </form>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Timeline title="Website" steps={all.filter((s) => s.kind === "website")} action={picker} />
          <Checklist title="Business setup" steps={all.filter((s) => s.kind === "business")} action={picker} />
        </div>

        <form action={addUpdate} className="card flex flex-col gap-3">
          <input type="hidden" name="project" value={id} />
          <label htmlFor="body" className="font-display text-xl font-semibold">Post an update</label>
          <textarea id="body" name="body" rows={3} required className="input h-auto py-3"
            placeholder="Example: The home page design is ready for your review." />
          <SubmitButton className="btn-primary h-11 w-fit px-5" done="Posted">Post update</SubmitButton>
        </form>
        <Updates updates={(updates ?? []) as Update[]} />

        {/* Open, then press and hold to delete: a slip of the finger cannot remove a project. */}
        <details className="card text-sm">
          <summary className="cursor-pointer font-medium text-red-700">Delete this project</summary>
          <form action={deleteProject} className="mt-3 flex flex-col gap-3">
            <input type="hidden" name="project" value={id} />
            <p className="text-muted">This removes the project, its checklist and its updates for good. Use it for duplicates or test projects.</p>
            <HoldButton className="h-11 w-fit rounded-xl bg-red-700 px-5 font-semibold text-white">Hold to delete {(p as Project).business}</HoldButton>
          </form>
        </details>
      </main>
  );
}
