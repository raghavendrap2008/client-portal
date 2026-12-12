import { LABEL, percent, type Project, type Step, type Update } from "@/lib/steps";

const DOT = { todo: "bg-stone-300", doing: "bg-amber-500", done: "bg-emerald-600" } as const;

export function StepList({ title, steps, action }: { title: string; steps: Step[]; action?: (s: Step) => React.ReactNode }) {
  const pct = percent(steps);
  return (
    <section className="card">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-sm text-stone-600">{pct}% done</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-200" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${title} progress`}>
        <div className="h-full rounded-full bg-emerald-600 transition-[width]" style={{ width: `${pct}%` }} />
      </div>
      <ol className="mt-4 divide-y divide-stone-200">
        {steps.map((s) => (
          <li key={s.id} className="flex min-h-12 items-center gap-3 py-2">
            <span className={`size-2.5 shrink-0 rounded-full ${DOT[s.status]}`} aria-hidden />
            <span className="flex-1">
              {s.title}
              {s.owner === "client" && <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-900">Your step</span>}
            </span>
            {action ? action(s) : <span className="text-sm text-stone-600">{LABEL[s.status]}</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Updates({ updates }: { updates: Update[] }) {
  return (
    <section className="card">
      <h2 className="text-lg font-semibold">Updates</h2>
      {updates.length === 0 ? (
        <p className="mt-2 text-stone-600">No updates yet.</p>
      ) : (
        <ul className="mt-3 space-y-4">
          {updates.map((u) => (
            <li key={u.id}>
              <time className="text-xs text-stone-500" dateTime={u.created_at}>
                {new Date(u.created_at).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" })}
              </time>
              <p className="whitespace-pre-line">{u.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function ProjectHeader({ p }: { p: Project }) {
  return (
    <header className="flex flex-col gap-1">
      <p className="text-sm text-stone-600">{p.client_name}</p>
      <h1 className="text-3xl font-semibold tracking-tight">{p.business}</h1>
      {p.site_url && (
        <a href={p.site_url} target="_blank" rel="noreferrer" className="link w-fit">{p.site_url.replace(/^https?:\/\//, "")} ↗</a>
      )}
    </header>
  );
}
