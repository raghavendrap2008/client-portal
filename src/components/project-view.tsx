import { LABEL, percent, type Project, type Step, type Update } from "@/lib/steps";

// Timeline structure adapted from 21st.dev "Process Timeline" (shadcnui-blocks/timeline-05);
// checklist structure from 21st.dev "Onboarding Checklist" (ssychui). Colours and type are this app's.

function Check({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" fill="none" className={className} aria-hidden>
      <path d="M1.5 5.2 4 7.6 8.5 2.4" className="check-draw" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function YourStep() {
  return <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 align-middle text-xs font-medium text-amber-900">Your step</span>;
}

function Header({ title, steps }: { title: string; steps: Step[] }) {
  const pct = percent(steps);
  const done = steps.filter((s) => s.status === "done").length;
  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <span className="text-sm tabular-nums text-muted">{done} of {steps.length} done</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-stone-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${title} progress`}>
        <div className="bar-grow h-full rounded-full bg-done" style={{ width: `${pct}%` }} />
      </div>
    </>
  );
}

type ListProps = { title: string; steps: Step[]; action?: (s: Step) => React.ReactNode };

/** Website build: a vertical timeline, one numbered stop per stage. */
export function Timeline({ title, steps, action }: ListProps) {
  return (
    <section className="card rise">
      <Header title={title} steps={steps} />
      <ol className="relative mt-7 ml-4">
        <span className="absolute inset-y-2 left-0 border-l border-dashed border-line" aria-hidden />
        {steps.map((s, i) => (
          <li key={s.id} className="relative pb-7 pl-8 last:pb-0">
            <span
              className={`absolute left-px flex size-8 -translate-x-1/2 items-center justify-center rounded-full text-sm font-semibold ring-4 ring-white ${
                s.status === "done" ? "bg-done text-white" : s.status === "doing" ? "breathe bg-doing text-white" : "border border-stone-300 bg-stone-50 text-muted"
              }`}
              aria-hidden
            >
              {s.status === "done" ? <Check /> : i + 1}
            </span>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <p className={`font-medium ${s.status === "todo" ? "text-stone-500" : ""}`}>
                {s.title}
                {s.owner === "client" && s.status !== "done" && <YourStep />}
              </p>
              {action ? action(s) : <span className={`text-sm ${s.status === "doing" ? "font-medium text-doing" : "text-muted"}`}>{LABEL[s.status]}</span>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Business setup: a checklist; ticks draw in, done items settle grey. */
export function Checklist({ title, steps, action }: ListProps) {
  return (
    <section className="card rise [animation-delay:80ms]">
      <Header title={title} steps={steps} />
      <ul className="mt-5 flex flex-col">
        {steps.map((s) => {
          const on = s.status === "done";
          return (
            <li key={s.id} className="-mx-2 flex min-h-12 items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-stone-50">
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                  on ? "border-done/60 bg-done/10 text-done" : s.status === "doing" ? "breathe border-doing bg-doing/10" : "border-stone-300"
                }`}
                aria-hidden
              >
                {on && <Check className="size-2.5" />}
              </span>
              <span className={`flex-1 ${on ? "text-muted line-through decoration-stone-300" : ""}`}>
                {s.title}
                {s.owner === "client" && !on && <YourStep />}
              </span>
              {action ? action(s) : <span className={`text-sm ${s.status === "doing" ? "font-medium text-doing" : "text-muted"}`}>{LABEL[s.status]}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Updates({ updates }: { updates: Update[] }) {
  return (
    <section className="card rise [animation-delay:160ms]">
      <h2 className="font-display text-xl font-semibold">Updates</h2>
      {updates.length === 0 ? (
        <p className="mt-2 text-muted">No updates yet. News from us will show up here.</p>
      ) : (
        <ol className="relative mt-5 ml-1.5 border-l border-line">
          {updates.map((u, i) => (
            <li key={u.id} className="relative pb-6 pl-6 last:pb-0">
              <span className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full ring-4 ring-white ${i === 0 ? "bg-wine" : "bg-stone-300"}`} aria-hidden />
              <time className="eyebrow" dateTime={u.created_at}>
                {new Date(u.created_at).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" })}
              </time>
              <p className="mt-1 whitespace-pre-line leading-relaxed">{u.body}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Ring({ pct }: { pct: number }) {
  const r = 34, full = 2 * Math.PI * r;
  return (
    <div className="relative grid size-24 shrink-0 place-items-center" role="img" aria-label={`${pct}% of everything done`}>
      <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#efeae3" strokeWidth="7" />
        <circle cx="40" cy="40" r={r} fill="none" stroke="var(--color-done)" strokeWidth="7" strokeLinecap="round"
          strokeDasharray={full} strokeDashoffset={full * (1 - pct / 100)} className="ring-draw" style={{ "--full": full } as React.CSSProperties} />
      </svg>
      <span className="font-display text-2xl font-semibold tabular-nums">{pct}<span className="text-sm">%</span></span>
    </div>
  );
}

export function ProjectHeader({ p, steps }: { p: Project; steps: Step[] }) {
  const next = steps.find((s) => s.status === "doing") ?? steps.find((s) => s.status === "todo");
  return (
    <header className="rise flex flex-col gap-6 rounded-3xl bg-wine p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex flex-col gap-2">
        <p className="eyebrow !text-stone-400">{p.client_name}</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.business}</h1>
        {p.site_url && (
          <a href={p.site_url} target="_blank" rel="noreferrer" className="link w-fit text-stone-300 hover:text-white">
            {p.site_url.replace(/^https?:\/\//, "")} ↗
          </a>
        )}
        {next && <p className="text-sm text-stone-400">Next up: <span className="text-white">{next.title}</span></p>}
      </div>
      <div className="flex items-center gap-4 rounded-2xl bg-white p-3 pr-5 text-ink">
        <Ring pct={percent(steps)} />
        <p className="text-sm leading-snug text-muted">Overall<br /><span className="font-medium text-ink">progress</span></p>
      </div>
    </header>
  );
}
