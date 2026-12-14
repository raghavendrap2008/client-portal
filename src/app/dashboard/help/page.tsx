import { OWNER, waLink } from "@/lib/studio";
import { WEBSITE_STEPS } from "@/lib/steps";
import { Icon } from "@/components/top-bar";

const FAQ: [string, string][] = [
  ["How long does my website take?", "Most sites take 1 to 3 weeks after we have your content. Your Progress tab shows exactly where it is."],
  ["What do I need to send?", "Your logo, photos and any text you want on the site. Steps marked \"Your step\" in Progress are the ones only you can do."],
  ["How do I ask for a change?", "Tap Request a change on the Website tab, or message on WhatsApp. Small changes are usually done within a day."],
  ["Who owns the domain?", "You do. It is bought in your name, and we connect it to your site."],
  ["How do I sign in next time?", "Enter your email on the sign-in page and tap the link we email you. There is no password to remember."],
];

export default function Help() {
  return (
    <main className="wrap flex flex-col gap-6 py-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Help</h1>

      <section className="grid gap-3 sm:grid-cols-2">
        <a href={waLink("Hi, I have a question about my website project.")} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-3 !p-5 transition hover:-translate-y-0.5">
          <span className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-done"><Icon name="whatsapp" className="size-5" /></span>
          <span><span className="block font-semibold">WhatsApp {OWNER.name}</span><span className="text-sm text-muted">Usually replies within a few hours</span></span>
        </a>
        <a href={`tel:+${OWNER.waNumber}`} className="card flex items-center gap-3 !p-5 transition hover:-translate-y-0.5">
          <span className="grid size-11 place-items-center rounded-xl bg-stone-100"><Icon name="phone" className="size-5" /></span>
          <span><span className="block font-semibold">Call</span><span className="text-sm tabular-nums text-muted">{OWNER.phoneShown}</span></span>
        </a>
      </section>

      <section className="card">
        <h2 className="font-display text-xl font-semibold">How it works</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-5">
          {WEBSITE_STEPS.map((s, i) => (
            <li key={s} className="rounded-xl bg-stone-50 p-3 text-sm"><span className="block font-display text-lg font-semibold">{i + 1}</span>{s}</li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h2 className="font-display text-xl font-semibold">Common questions</h2>
        <div className="mt-2 divide-y divide-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
