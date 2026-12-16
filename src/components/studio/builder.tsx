"use client";
import Link from "next/link";
import { ViewTransition, createContext, startTransition, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import { GlidePill, LiquidHeart, lastPoint } from "@/components/craft";
import { ThemePreview } from "./theme-preview";
import { SitePreview } from "./site-preview";
import {
  ALL_FEATURES, EMPTY_ORDER, EXTRAS, FEATURE_GROUPS, GOALS, HEROES, MOTION, OWNER, PAGES, SERVICES, SLIDERS, STRUCTURES, SWATCHES,
  THEME_FILTERS, THEMES, VIBES, buildPrompt, cleanOrder, waLink, type Layout, type Order,
} from "@/lib/studio";

const STEPS = ["Service", "Business", "Design", "Layout", "Taste", "Features", "Details", "Send"];
const KEY = "rs-order-v1";
const PAGE = 24;
const NAV = { "nav-forward": "page", "nav-back": "page", default: "none" };

const FEATURE_ICON: Record<string, IconName> = {
  "wa-float": "whatsapp", "call-bar": "phone", "contact-form": "form", booking: "calendar", "live-chat": "chat", email: "mail",
  map: "googlemaps", directions: "directions", hours: "clock", branches: "branches",
  instagram: "instagram", facebook: "facebook", tiktok: "tiktok", youtube: "youtube", x: "x", linkedin: "linkedin", pinterest: "pinterest", "ig-feed": "image",
  reviews: "star", "google-reviews": "star", gallery: "image", "before-after": "split", faq: "help", team: "users",
  payments: "card", prices: "list", offers: "tag", shop: "bag",
  seo: "search", "ai-search": "sparkle", analytics: "chart", newsletter: "mail", blog: "news", languages: "lang", "dark-toggle": "moon",
};

const toggle = (list: string[], v: string, max = 99) => (list.includes(v) ? list.filter((x) => x !== v) : list.length >= max ? list : [...list, v]);
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

/** A ring that spreads from where the finger or pointer touched. */
export function ripple(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.setProperty("--rx", `${(e.clientX || r.left + r.width / 2) - r.left}px`);
  el.style.setProperty("--ry", `${(e.clientY || r.top + r.height / 2) - r.top}px`);
  el.removeAttribute("data-rip"); void el.offsetWidth; el.setAttribute("data-rip", "");
}

/** An order packed into a short link: only what differs from a new order, deflated, base64url. */
async function pack(o: Order) {
  const diff = Object.fromEntries(Object.entries(o).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(EMPTY_ORDER[k as keyof Order])));
  const z = new Blob([JSON.stringify(diff)]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  const bytes = new Uint8Array(await new Response(z).arrayBuffer());
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function unpack(code: string): Promise<Order> {
  if (code.length > 4000) throw new Error("too long");
  const bytes = Uint8Array.from(atob(code.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const z = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return cleanOrder(JSON.parse(await new Response(z).text()));
}

/** Hovering a theme or layout shows it in the live preview before it is chosen (mouse only). */
const Peek = createContext<(p: Partial<Order> | null) => void>(() => {});
function usePeek(p?: Partial<Order>) {
  const peek = useContext(Peek);
  if (!p) return {};
  return {
    onPointerEnter: (e: { pointerType: string }) => { if (e.pointerType === "mouse") peek(p); },
    onPointerLeave: () => peek(null),
  };
}

/** How complete the brief is, and the most useful thing to add next. */
const CHECKS: [number, (o: Order) => boolean, number, string][] = [
  [10, (o) => !!o.service, 0, "Pick a service"],
  [8, (o) => !!o.business.trim(), 1, "Add your business name"],
  [6, (o) => !!o.industry.trim(), 1, "Say what you do"],
  [5, (o) => !!o.city.trim(), 1, "Add your city or area"],
  [4, (o) => !!o.customers.trim(), 1, "Say who your customers are"],
  [5, (o) => o.goals.length > 0, 1, "Pick what the site should get you"],
  [10, (o) => !!o.theme, 2, "Choose a theme"],
  [6, (o) => !!o.hero, 3, "Choose a first screen"],
  [5, (o) => !!o.structure, 3, "Choose a page structure"],
  [5, (o) => o.vibes.length > 0, 4, "Pick the feel you want"],
  [4, (o) => o.love.length > 0, 4, "Tap colours you love"],
  [6, (o) => !!o.references.trim(), 4, "Name a website you like"],
  [5, (o) => !!o.notes.trim(), 4, "Describe your taste in your own words"],
  [6, (o) => o.features.length > 4, 5, "Switch on a few more features"],
  [5, (o) => Object.values(o.answers).some((v) => v.trim()), 5, "Add your handles and numbers"],
  [3, (o) => !!o.logo, 6, "Say if you have a logo"],
  [3, (o) => !!o.photos, 6, "Say if you have photos"],
  [3, (o) => !!o.deadline, 6, "Pick when you need it"],
  [5, (o) => !!o.name.trim(), 6, "Add your name"],
  [4, (o) => !!o.phone.trim(), 6, "Add your WhatsApp number"],
];
const TOTAL = CHECKS.reduce((n, [w]) => n + w, 0);
export function strength(o: Order) {
  const pct = Math.round((CHECKS.reduce((n, [w, ok]) => n + (ok(o) ? w : 0), 0) / TOTAL) * 100);
  const next = CHECKS.find(([, ok]) => !ok(o));
  return { pct, tip: next?.[3], step: next?.[2] };
}

export function Builder({ initialService, initialBusiness, initialTheme, initialFeature }: { initialService?: string; initialBusiness?: string; initialTheme?: string; initialFeature?: string }) {
  const [o, setO] = useState<Order>(EMPTY_ORDER);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [ready, setReady] = useState(false);
  const [shared, setShared] = useState(false);
  const [pv, setPv] = useState(false);
  const [peek, setPeek] = useState<Partial<Order> | null>(null);

  // Restore a half-finished order; a service picked on the home page wins.
  useEffect(() => {
    let saved: Order = EMPTY_ORDER;
    try { const raw = localStorage.getItem(KEY); if (raw) saved = cleanOrder(JSON.parse(raw)); } catch {}
    if (initialService) {
      if (SERVICES.some((s) => s.id === initialService)) saved = { ...saved, service: initialService };
      else if (EXTRAS.some((s) => s.id === initialService) && !saved.extras.includes(initialService)) saved = { ...saved, extras: [...saved.extras, initialService] };
    }
    if (initialBusiness?.trim()) saved = { ...saved, business: initialBusiness.trim().slice(0, 80) };
    if (initialFeature && ALL_FEATURES.some((f) => f.id === initialFeature) && !saved.features.includes(initialFeature)) saved = { ...saved, features: [...saved.features, initialFeature] };
    if (initialTheme && THEMES.some((t) => t.id === initialTheme)) saved = { ...saved, theme: initialTheme, backups: saved.backups.filter((x) => x !== initialTheme) };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage has to wait for the browser
    setO(saved); setReady(true);
    // A brief opened from its link (#b=...): show it, but never save over this browser's own brief.
    if (location.hash.startsWith("#b=")) {
      unpack(location.hash.slice(3)).then((x) => { setShared(true); setO(x); setStep(7); }).catch(() => {});
    }
  }, [initialService, initialBusiness, initialTheme, initialFeature]);
  useEffect(() => { if (ready && !shared) localStorage.setItem(KEY, JSON.stringify(o)); }, [o, ready, shared]);

  const set = <K extends keyof Order>(k: K, v: Order[K]) => setO((p) => ({ ...p, [k]: v }));
  const go = (n: number) => { setPeek(null); setDir(n < step ? "back" : "fwd"); setStep(n); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const canNext = [!!o.service, !!o.business.trim(), true, true, true, true, !!o.name.trim(), true][step];
  const hint = ["Pick a service to go on", "Add your business name to go on", "", "", "", "", "Add your name to go on", ""][step];

  return (
    <ViewTransition enter={NAV} exit={NAV} default="none">
    <div className="studio">
      <header className="b-top">
        <div className="s-wrap b-top__in">
          <Link href="/" className="s-logo" transitionTypes={["nav-back"]}><ViewTransition name="brand-mark" share="auto" default="none"><span className="s-logo__mark">R</span></ViewTransition><span className="hidden sm:inline">{OWNER.name}</span></Link>
          <span className="s-muted" style={{ fontSize: ".9rem" }}>Step {step + 1} of {STEPS.length} · <b style={{ color: "var(--ink)" }}>{STEPS[step]}</b></span>
          <a href={waLink(`Hi ${OWNER.name}, I have a question about my website.`)} className="s-btn s-btn--ghost" style={{ marginLeft: "auto", minHeight: "2.75rem", padding: "0 1rem", fontSize: ".9rem" }} aria-label={`Ask ${OWNER.name} on WhatsApp`} target="_blank" rel="noopener">
            <Icon name="whatsapp" /><span className="hidden sm:inline">Ask me</span>
          </a>
        </div>
        <div className="b-progress"><span style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} /></div>
      </header>

      <Peek.Provider value={setPeek}>
      <div className="s-wrap b-shell">
        <nav className="b-rail" aria-label="Steps">
          {STEPS.map((s, i) => (
            <button key={s} type="button" onClick={(e) => { ripple(e); go(i); }} aria-current={i === step ? "step" : undefined} data-done={i < step || undefined}>
              <i>{i < step ? <Icon name="check" className="size-3.5" /> : i + 1}</i>{s}
            </button>
          ))}
        </nav>

        <main className="b-main">
          {shared && (
            <div className="b-shared" role="status">
              <Icon name="lock" /><span>You are looking at a brief opened from its link. Changes here are not saved.</span>
              <a href="/start">Open my own brief</a>
            </div>
          )}
          {/* A form so Enter in a text field moves on, like any form would */}
          <form className="b-step" data-dir={dir} key={step} onSubmit={(e) => { e.preventDefault(); if (canNext && step < 7) go(step + 1); }}>
            {step === 0 && <ServiceStep o={o} set={set} />}
            {step === 1 && <BusinessStep o={o} set={set} />}
            {step === 2 && <DesignStep o={o} set={set} />}
            {step === 3 && <LayoutStep o={o} set={set} />}
            {step === 4 && <TasteStep o={o} set={set} />}
            {step === 5 && <FeatureStep o={o} set={set} />}
            {step === 6 && <DetailStep o={o} set={set} />}
            {step === 7 && <SendStep o={o} reset={() => { setO(EMPTY_ORDER); go(0); }} />}
            <button type="submit" className="sr-only" tabIndex={-1} aria-hidden>Next</button>
          </form>
        </main>

        <aside className="b-aside"><Summary o={o} peek={peek} go={go} open={() => setPv(true)} /></aside>
      </div>
      </Peek.Provider>

      <PreviewDialog o={o} open={pv} close={() => setPv(false)} />
      {step < 7 && (
        <button type="button" className="b-peek" onClick={() => setPv(true)}>
          <span className="b-peek__dot" key={`${o.theme}${o.hero}${o.features.length}${o.motion}`} style={{ background: THEMES.find((t) => t.id === o.theme)?.palette.accent ?? "var(--gold)" }} />
          See your site <b>{strength(o).pct}%</b>
        </button>
      )}

      {step < 7 && (
        <div className="b-bar">
          <div className="s-wrap b-bar__in">
            {step > 0 && <button type="button" className="s-btn s-btn--ghost" onClick={() => go(step - 1)} aria-label="Back"><Icon name="back" /></button>}
            <span className="b-bar__count">{canNext ? <><b>{STEPS[step + 1]}</b> next</> : hint}</span>
            <button type="button" className="s-btn" disabled={!canNext} onClick={() => go(step + 1)}>
              {step === 6 ? "See my brief" : "Next"} <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}
    </div>
    </ViewTransition>
  );
}

type StepProps = { o: Order; set: <K extends keyof Order>(k: K, v: Order[K]) => void };

function Head({ title, sub }: { title: ReactNode; sub: string }) {
  return <><h1 className="b-h" style={idx(0)}>{title}</h1><p className="b-sub" style={idx(1)}>{sub}</p></>;
}

function Opt({ on, onClick, title, line, children, i = 0, peek }: { on: boolean; onClick: () => void; title: string; line?: string; children?: ReactNode; i?: number; peek?: Partial<Order> }) {
  const hover = usePeek(peek);
  return (
    <button type="button" className="opt" aria-pressed={on} {...hover} onClick={(e) => { ripple(e); onClick(); }} style={{ "--d": `${i * 50}ms` } as CSSProperties}>
      {children}
      <b>{title}</b>
      {line && <span>{line}</span>}
      <span className="opt__tick"><Icon name="check" /></span>
    </button>
  );
}

function Chips({ list, on, onPick, small }: { list: string[]; on: string[]; onPick: (v: string) => void; small?: boolean }) {
  return (
    <div className="chips">
      {list.map((v) => <button type="button" key={v} className={`chip${small ? " chip--sm" : ""}`} aria-pressed={on.includes(v)} onClick={(e) => { ripple(e); onPick(v); }}>{v}</button>)}
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}

/* ---------- Steps ---------- */

function ServiceStep({ o, set }: StepProps) {
  return (
    <>
      <Head title={<>What are we <span className="s-grad-text">building</span>?</>} sub="Pick the main thing you need. You can add extras below." />
      <span className="b-label" style={idx(2)}>Main service</span>
      <div className="b-opts" style={idx(3)}>
        {SERVICES.map((s, i) => (
          <Opt key={s.id} i={i} on={o.service === s.id} onClick={() => set("service", s.id)} title={s.name} line={s.line}>
            <span className="s-icon"><Icon name={s.icon as IconName} /></span>
          </Opt>
        ))}
      </div>
      <span className="b-label" style={idx(4)}>Add extras (optional)</span>
      <div className="b-opts" style={idx(5)}>
        {EXTRAS.map((s, i) => (
          <Opt key={s.id} i={i} on={o.extras.includes(s.id)} onClick={() => set("extras", toggle(o.extras, s.id))} title={s.name} line={s.line}>
            <span className="s-icon"><Icon name={s.icon as IconName} /></span>
          </Opt>
        ))}
      </div>
    </>
  );
}

function BusinessStep({ o, set }: StepProps) {
  return (
    <>
      <Head title="Tell me about the business" sub="A few lines is enough. This is what the site will say about you." />
      <div className="fields fields--2" style={{ ...idx(2), marginTop: "2rem" }}>
        <Field label="Business name"><input value={o.business} onChange={(e) => set("business", e.target.value)} placeholder="e.g. Ravi Hair Studio" autoComplete="organization" /></Field>
        <Field label="What you do"><input value={o.industry} onChange={(e) => set("industry", e.target.value)} placeholder="e.g. Salon for men and women" /></Field>
        <Field label="City or area"><input value={o.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Jayanagar, Bengaluru" /></Field>
        <Field label="Who your customers are"><input value={o.customers} onChange={(e) => set("customers", e.target.value)} placeholder="e.g. Young professionals nearby" /></Field>
      </div>
      <span className="b-label" style={idx(3)}>What should the site get you?</span>
      <div style={idx(4)}><Chips list={GOALS} on={o.goals} onPick={(v) => set("goals", toggle(o.goals, v))} /></div>
      <span className="b-label" style={idx(5)}>Pages you want</span>
      <div style={idx(6)}><Chips list={PAGES} on={o.pages} onPick={(v) => set("pages", toggle(o.pages, v))} /></div>
    </>
  );
}

function DesignStep({ o, set }: StepProps) {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    const byTag = filter === "all" ? THEMES : THEMES.filter((t) => t.tags.includes(filter));
    if (!k) return byTag;
    const words = [k, ...(COLOUR_WORDS[k] ?? [])];
    return byTag.filter((t) => { const hay = `${t.name} ${t.tags.join(" ")} ${t.palette.tags.join(" ")}`.toLowerCase(); return words.some((w) => hay.includes(w)); });
  }, [filter, q]);
  // In a transition, so the chosen card flies into the live preview.
  const choose = (id: string) => startTransition(() => { set("theme", o.theme === id ? "" : id); if (o.backups.includes(id)) set("backups", o.backups.filter((x) => x !== id)); });
  const like = (id: string) => { if (id !== o.theme) set("backups", toggle(o.backups, id, 3)); };
  const peek = useContext(Peek);
  const [spin, setSpin] = useState<string | null>(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  // Shuffle through the cards on screen, slowing down, then land on one.
  const surprise = () => {
    const all = list.slice(0, shown).filter((t) => t.id !== o.theme);
    const onScreen = all.filter((t) => { const b = document.getElementById(`card-${t.id}`)?.getBoundingClientRect(); return b && b.bottom > 140 && b.top < innerHeight - 260; });
    const pool = onScreen.length >= 3 ? onScreen : all;
    const seq = Array.from({ length: 10 }, () => pool[Math.floor(Math.random() * pool.length)].id);
    const land = seq[seq.length - 1];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { choose(land); return; }
    let k = 0;
    const tick = () => {
      if (k < seq.length) { setSpin(seq[k]); peek({ theme: seq[k] }); k++; timer.current = window.setTimeout(tick, 55 + k * k * 2.5); return; }
      setSpin(null); peek(null); choose(land);
      document.getElementById(`card-${land}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
    };
    tick();
  };
  return (
    <>
      <Head title={<>Choose your <span className="s-grad-text">look</span></>} sub={`${THEMES.length} themes. Tap one to make it yours, and tap the heart on up to three more you also like.`} />
      <div className="b-filters" style={{ ...idx(2), marginTop: "1.6rem" }} role="group" aria-label="Filter themes" data-glide="chip">
        <ThemeSearch q={q} setQ={(v) => { setQ(v); setShown(PAGE); }} />
        <button type="button" className="chip chip--sm b-surprise" onClick={(e) => { ripple(e); surprise(); }} disabled={!!spin}><Icon name="sparkle" /> Surprise me</button>
        {THEME_FILTERS.map(([id, name]) => (
          <button type="button" key={id} className="chip chip--sm" aria-pressed={filter === id} onClick={() => { setFilter(id); setShown(PAGE); }}>{name}</button>
        ))}
        <GlidePill kind="chip" />
      </div>
      {!list.length && <p className="b-none" role="status">No theme matches &ldquo;{q.trim()}&rdquo;. Try a colour or mood, like gold, green, dark or calm.</p>}
      <div className="b-themes" key={filter}>
        {list.slice(0, shown).map((t, i) => {
          const pick = o.theme === t.id ? "main" : o.backups.includes(t.id) ? "backup" : undefined;
          return (
            <ThemeCard key={t.id} id={t.id} pick={pick} i={i} spin={spin === t.id}>
              <button type="button" onClick={() => choose(t.id)} aria-pressed={pick === "main"} aria-label={`Choose ${t.name}`} style={{ borderRadius: "1rem", overflow: "hidden" }}>
                {/* Keyed so React sees one card leave and the preview arrive: that pair is the morph. */}
                <ViewTransition key={pick === "main" ? "on" : "off"} name={pick === "main" ? undefined : `th-${t.id}`} share="th-morph" default="none">
                  <ThemePreview theme={t} title={o.business || t.palette.name} />
                </ViewTransition>
              </button>
              <div className="b-theme__name">
                <span>{t.name}</span>
                {pick ? <small data-k={pick}>{pick === "main" ? "Chosen" : "Also"}</small> : null}
              </div>
              <div className="b-theme__dots" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "flex", gap: ".25rem" }}>{[t.palette.bg, t.palette.accent, t.palette.accent2, t.palette.ink].map((c, j) => <i key={j} style={{ background: c }} />)}</span>
                <button type="button" className="b-heart" onClick={() => like(t.id)} aria-pressed={pick === "backup"} aria-label={`Also like ${t.name}`}
                  style={{ width: "2.75rem", height: "2.75rem", display: "grid", placeItems: "center", marginBlock: "-.7rem", color: pick === "backup" ? "#ff5a6e" : "var(--muted)" }}>
                  <LiquidHeart on={pick === "backup"} />
                </button>
              </div>
            </ThemeCard>
          );
        })}
      </div>
      {shown < list.length && (
        <div className="b-more"><button type="button" className="s-btn s-btn--ghost" onClick={() => setShown(shown + PAGE)}>Show {Math.min(PAGE, list.length - shown)} more of {list.length - shown}</button></div>
      )}
      <p className="b-sub" style={{ marginTop: "1.5rem", fontSize: ".95rem" }}>Not sure? Skip this step and I&apos;ll pick a theme from your taste.</p>
    </>
  );
}

function ThemeCard({ id, pick, i, spin, children }: { id: string; pick?: string; i: number; spin: boolean; children: ReactNode }) {
  const hover = usePeek({ theme: id });
  return <div className="b-theme" id={`card-${id}`} data-pick={pick} data-spin={spin || undefined} style={idx(i % PAGE)} {...hover}>{children}</div>;
}

function Wire({ l }: { l: Layout }) {
  return <div className="wf">{l.blocks.map(([x, y, w, h, k], i) => <i key={i} data-k={k} style={{ left: `${x}%`, top: `${(y / 64) * 100}%`, width: `${w}%`, height: `${(h / 64) * 100}%` }} />)}</div>;
}

function LayoutStep({ o, set }: StepProps) {
  return (
    <>
      <Head title="How should it be laid out?" sub="The first screen matters most. Then pick how the pages flow and how much it moves." />
      <span className="b-label" style={idx(2)}>First screen (hero)</span>
      <div className="b-opts b-opts--3" style={idx(3)}>
        {HEROES.map((l, i) => <Opt key={l.id} i={i} peek={{ hero: l.id }} on={o.hero === l.id} onClick={() => set("hero", o.hero === l.id ? "" : l.id)} title={l.name} line={l.line}><Wire l={l} /></Opt>)}
      </div>
      <span className="b-label" style={idx(4)}>Page structure</span>
      <div className="b-opts b-opts--3" style={idx(5)}>
        {STRUCTURES.map((l, i) => <Opt key={l.id} i={i} on={o.structure === l.id} onClick={() => set("structure", o.structure === l.id ? "" : l.id)} title={l.name} line={l.line}><Wire l={l} /></Opt>)}
      </div>
      <span className="b-label" style={idx(6)}>Animation</span>
      <div className="b-opts" style={idx(7)}>
        {MOTION.map((m, i) => <Opt key={m.id} i={i} peek={{ motion: m.id }} on={o.motion === m.id} onClick={() => set("motion", m.id)} title={m.name} line={m.line} />)}
      </div>
    </>
  );
}

function TasteStep({ o, set }: StepProps) {
  return (
    <>
      <Head title={<>Your <span className="s-grad-text">taste</span>, in a few taps</>} sub="Slide toward what you like. The more you tell me, the closer the first version lands." />
      <div className="b-sliders" style={{ ...idx(2), marginTop: "2rem" }}>
        {SLIDERS.map((s) => {
          const v = o.sliders[s.id] ?? 50;
          return (
            <label className="b-slider" key={s.id}>
              <span className="b-slider__ends"><span>{s.left}</span><span>{s.right}</span></span>
              <input type="range" min={0} max={100} value={v} style={{ "--v": `${v}%` } as CSSProperties} aria-label={`${s.left} to ${s.right}`}
                onChange={(e) => set("sliders", { ...o.sliders, [s.id]: Number(e.target.value) })} />
            </label>
          );
        })}
      </div>
      <span className="b-label" style={idx(3)}>The feel</span>
      <div style={idx(4)}><Chips list={VIBES} on={o.vibes} onPick={(v) => set("vibes", toggle(o.vibes, v))} small /></div>
      <span className="b-label" style={idx(5)}>Colours you love</span>
      <div className="swatches" style={idx(6)}>
        {SWATCHES.map((c) => <button type="button" key={c} className="swatch" style={{ "--c": c } as CSSProperties} aria-label={`Love ${c}`} aria-pressed={o.love.includes(c)} onClick={() => set("love", toggle(o.love, c))} />)}
      </div>
      <span className="b-label" style={idx(7)}>Colours to avoid</span>
      <div className="swatches" style={idx(8)}>
        {SWATCHES.map((c) => <button type="button" key={c} className="swatch" style={{ "--c": c } as CSSProperties} aria-label={`Avoid ${c}`} aria-pressed={o.avoid.includes(c)} onClick={() => set("avoid", toggle(o.avoid, c))} />)}
      </div>
      <div className="fields" style={{ ...idx(9), marginTop: "2rem" }}>
        <Field label="Websites you like (links or names)"><input value={o.references} onChange={(e) => set("references", e.target.value)} placeholder="e.g. apple.com, a competitor's site" /></Field>
        <Field label="Anything you don't want"><input value={o.dislikes} onChange={(e) => set("dislikes", e.target.value)} placeholder="e.g. no white backgrounds, nothing cartoonish" /></Field>
        <Field label="Anything else about your taste"><textarea value={o.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Tell me in your own words." /></Field>
      </div>
    </>
  );
}

function FeatureStep({ o, set }: StepProps) {
  const flip = (id: string) => set("features", toggle(o.features, id));
  return (
    <>
      <Head title="What should people be able to tap?" sub={`${o.features.length} switched on. Add your handles and numbers so every button opens the right place.`} />
      <div style={{ marginTop: "2rem" }}>
        {FEATURE_GROUPS.map((g, gi) => (
          <div className="b-feat-group" key={g.name} style={idx(gi + 2)}>
            <h3>{g.name}</h3>
            <div className="b-feats">
              {g.items.map((f) => {
                const on = o.features.includes(f.id);
                return (
                  <div className="feat" data-on={on || undefined} key={f.id}>
                    <button type="button" onClick={(e) => { ripple(e); flip(f.id); }} aria-pressed={on}>
                      <span className="feat__ic"><Icon name={FEATURE_ICON[f.id] ?? "check"} /></span>{f.name}<span className="feat__sw" aria-hidden />
                    </button>
                    {on && f.ask && <input aria-label={`${f.name}: ${f.ask}`} placeholder={f.ask} value={o.answers[f.id] ?? ""} onChange={(e) => set("answers", { ...o.answers, [f.id]: e.target.value })} />}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function DetailStep({ o, set }: StepProps) {
  const one = (k: "logo" | "photos" | "deadline" | "budget", v: string) => set(k, o[k] === v ? "" : v);
  return (
    <>
      <Head title="Last few details" sub="What you already have, when you need it, and how I reach you." />
      <span className="b-label" style={idx(2)}>Logo</span>
      <div style={idx(3)}><Chips list={["I have a logo", "Make me a logo", "Not sure"]} on={[o.logo]} onPick={(v) => one("logo", v)} /></div>
      <span className="b-label" style={idx(4)}>Photos</span>
      <div style={idx(5)}><Chips list={["I have photos", "Need photos taken", "Use good stock photos for now"]} on={[o.photos]} onPick={(v) => one("photos", v)} /></div>
      <span className="b-label" style={idx(6)}>Needed by</span>
      <div style={idx(7)}><Chips list={["As soon as possible", "In 2 weeks", "In a month", "No rush"]} on={[o.deadline]} onPick={(v) => one("deadline", v)} /></div>
      <span className="b-label" style={idx(8)}>Budget (optional)</span>
      <div style={idx(9)}><Chips list={["Under ₹15,000", "₹15,000 – ₹40,000", "₹40,000 – ₹1,00,000", "₹1,00,000+", "Let's discuss"]} on={[o.budget]} onPick={(v) => one("budget", v)} /></div>
      <div className="fields fields--2" style={{ ...idx(10), marginTop: "2rem" }}>
        <Field label="Domain (if you have one)"><input value={o.domain} onChange={(e) => set("domain", e.target.value)} placeholder="e.g. ravisalon.com, or 'need one'" /></Field>
        <Field label="Your name"><input value={o.name} onChange={(e) => set("name", e.target.value)} placeholder="Your full name" autoComplete="name" /></Field>
        <Field label="Your WhatsApp number"><input value={o.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 ..." inputMode="tel" autoComplete="tel" /></Field>
      </div>
    </>
  );
}

function SendStep({ o, reset }: { o: Order; reset: () => void }) {
  const [link, setLink] = useState<string>();
  useEffect(() => {
    let live = true;
    pack(o).then((c) => { if (live) setLink(`${location.origin}/start#b=${c}`); }).catch(() => {});
    return () => { live = false; };
  }, [o]);
  const text = useMemo(() => buildPrompt(o, link), [o, link]);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = `${(o.business || "website").replace(/[^\w]+/g, "-").toLowerCase()}-brief.txt`;
    a.click(); URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <Head title={<>Your brief is <span className="s-grad-text">ready</span></>} sub={`Send it to ${OWNER.name} on WhatsApp. It opens with everything filled in; just tap send.`} />
      <div className="b-fin" style={idx(2)}>
        <div>
          <div className="b-send" style={{ marginTop: 0 }}>
            <a href={waLink(text)} target="_blank" rel="noopener" className="s-btn s-btn--wa" onClick={() => setSent(true)}><Icon name="whatsapp" /> Send to {OWNER.phoneShown}</a>
            <button type="button" className="s-btn s-btn--ghost" onClick={copy}><Icon name="copy" /> {copied ? "Copied" : "Copy brief"}</button>
            <button type="button" className="s-btn s-btn--ghost" onClick={download}><Icon name="download" /> Save as file</button>
          </div>
          {sent && (
            <>
              <div className="b-done">WhatsApp opened with your brief. Once you tap send there, {OWNER.name} gets it and replies on WhatsApp.</div>
              <Burst />
            </>
          )}
          <ol className="b-next">
            <li data-on={sent || undefined}><b>You tap send in WhatsApp</b><span>The brief is already typed in for you.</span></li>
            <li><b>{OWNER.name} reads it and replies</b><span>On WhatsApp, with any questions about your photos, words or timing.</span></li>
            <li><b>Your site is built the way you chose it</b><span>Same theme, layout and features as in your brief.</span></li>
          </ol>
        </div>
        <WaPhone text={text} />
      </div>
      <div className="b-prompt" style={idx(3)}>
        <div className="b-prompt__head"><span>What {OWNER.name} receives</span><span>{text.length.toLocaleString()} characters</span></div>
        <pre>{text}</pre>
      </div>
      <div className="b-send" style={idx(4)}>
        <button type="button" className="s-btn s-btn--ghost" onClick={reset}><Icon name="reset" /> Start a new brief</button>
      </div>
    </>
  );
}

/** What lands on the phone: the first lines of the brief in a WhatsApp chat. */
function WaPhone({ text }: { text: string }) {
  const lines = text.split("\n").filter((l) => l.trim() && !l.startsWith("Build this")).slice(0, 9);
  return (
    <div className="wa-phone" aria-hidden>
      <div className="wa-phone__top"><Icon name="back" /><span className="wa-phone__av">{OWNER.name[0]}</span><span><b>{OWNER.name}</b><small>WhatsApp</small></span></div>
      <div className="wa-phone__chat">
        <div className="wa-msg">
          {lines.map((l, i) => <span key={i} style={idx(i)} data-h={l.startsWith("#") || l.startsWith("NEW") || undefined}>{l.replace(/^#+\s*/, "")}</span>)}
          <span style={idx(lines.length)} className="wa-msg__more">and {Math.max(0, text.split("\n").filter((l) => l.trim()).length - lines.length)} more lines</span>
          <small className="wa-msg__meta">now <svg viewBox="0 0 18 12" width="16" height="11" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m1 6 3.5 3.5L11 2M7 9.5 8 10.5 16.5 2" /></svg></small>
        </div>
      </div>
      <div className="wa-phone__bar"><span>Message</span><i><Icon name="arrow" /></i></div>
    </div>
  );
}

function Burst() {
  const bits = useMemo(() => Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const r = 180 + (i % 5) * 60;
    return { x: `${Math.cos(a) * r}px`, y: `${Math.sin(a) * r - 260}px`, rot: `${(i * 47) % 360}deg`, c: ["#9c6b34", "#e2c08d", "#1a1714", "#25d366", "#c98d4b"][i % 5] };
  }), []);
  return <div className="b-burst" aria-hidden>{bits.map((b, i) => <i key={i} style={{ "--x": b.x, "--y": b.y, "--rot": b.rot, "--c": b.c } as CSSProperties} />)}</div>;
}

/** Plain colour words, for theme names that say emerald or ruby rather than green or red. */
const COLOUR_WORDS: Record<string, string[]> = {
  green: ["emerald", "sage", "mint", "lime", "jungle", "pistachio"],
  blue: ["ocean", "ice", "cloud", "lagoon", "sky", "electric", "teal"],
  red: ["ruby", "carbon red", "ember", "coral"],
  pink: ["rose", "blush", "peach"],
  yellow: ["butter", "mango", "marigold", "saffron", "gold"],
  orange: ["saffron", "marigold", "mango", "ember", "terracotta", "peach", "coral"],
  brown: ["espresso", "clay", "sand", "terracotta", "stone"],
  white: ["ivory", "snow", "paper", "linen", "cloud", "champagne"],
  black: ["midnight", "obsidian", "noir", "graphite", "carbon"],
};

/** Search expand: a round button that opens into a field and narrows the 180 themes as you type. */
function ThemeSearch({ q, setQ }: { q: string; setQ: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const toggle = () => {
    const on = !open;
    setOpen(on);
    if (on) input.current?.focus({ preventScroll: true }); // inside the tap, so a phone opens its keyboard
    else setQ("");
  };
  return (
    <div className={`cr-search${open ? " is-open" : ""}`}>
      <div className="cr-search__field">
        <button type="button" className="cr-search__btn" aria-expanded={open} aria-controls="theme-q" aria-label={open ? "Close theme search" : "Search themes"} onClick={toggle}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12.6 12.6 17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        <input ref={input} id="theme-q" className="cr-search__in" type="search" placeholder="Gold, green, calm…" aria-label="Search themes by name, colour or mood" autoComplete="off"
          value={q} tabIndex={open ? 0 : -1} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault(); if (e.key === "Escape") { e.stopPropagation(); setOpen(false); setQ(""); } }} />
      </div>
    </div>
  );
}

type Device = "desktop" | "phone";

function DeviceToggle({ device, set }: { device: Device; set: (d: Device) => void }) {
  return (
    <div className="b-dev" role="group" aria-label="Preview size" data-glide="dev">
      {(["desktop", "phone"] as const).map((d) => (
        <button key={d} type="button" aria-pressed={device === d} onClick={() => startTransition(() => set(d))}>{d === "desktop" ? "Desktop" : "Phone"}</button>
      ))}
      <GlidePill kind="dev" />
    </div>
  );
}

function Meter({ o, go }: { o: Order; go?: (n: number) => void }) {
  const { pct, tip, step } = strength(o);
  const word = pct < 40 ? "A good start" : pct < 70 ? "Getting clear" : pct < 90 ? "Strong brief" : "Perfect brief";
  return (
    <div className="b-meter" data-full={pct >= 90 || undefined}>
      <div className="b-meter__top"><span>Brief strength · {word}</span><b key={pct}>{pct}%</b></div>
      <div className="b-meter__bar"><span style={{ transform: `scaleX(${pct / 100})` }} /></div>
      {tip && go && step !== undefined && <button type="button" onClick={() => go(step)}>Next: {tip} <Icon name="arrow" /></button>}
    </div>
  );
}

function Summary({ o, peek, go, open }: { o: Order; peek: Partial<Order> | null; go: (n: number) => void; open: () => void }) {
  const shown = peek ? { ...o, ...peek } : o;
  const peekName = peek?.theme ? THEMES.find((t) => t.id === peek.theme)?.name : peek?.hero ? HEROES.find((h) => h.id === peek.hero)?.name : peek?.motion ? MOTION.find((m) => m.id === peek.motion)?.name : undefined;
  const [device, setDevice] = useState<Device>("desktop");
  const svc = SERVICES.find((s) => s.id === o.service);
  const theme = THEMES.find((t) => t.id === o.theme);
  const hero = HEROES.find((h) => h.id === o.hero);
  const feats = o.features.map((id) => ALL_FEATURES.find((f) => f.id === id)?.name).filter(Boolean);
  return (
    <div className="b-sum">
      <div className="b-sum__head"><h2>Your site, live</h2><DeviceToggle device={device} set={setDevice} /></div>
      <ViewTransition key={o.theme || "none"} name={o.theme ? `th-${o.theme}` : undefined} share="th-morph" default="none">
        <button type="button" className="b-sum__pv" onClick={open} aria-label="Open the full preview">
          <SitePreview o={shown} device={device} still={!!peek} />
          {peekName && <span className="b-sum__peek">Trying {peekName}</span>}
          <span className="b-sum__zoom"><Icon name="search" /> Open full preview</span>
        </button>
      </ViewTransition>
      <Meter o={o} go={go} />
      <dl>
        <div><dt>Service</dt><dd key={o.service}>{svc?.name ?? "Not chosen yet"}</dd></div>
        {o.business && <div><dt>Business</dt><dd>{o.business}{o.city ? `, ${o.city}` : ""}</dd></div>}
        <div><dt>Theme</dt><dd key={o.theme}>{theme ? theme.name : "Not chosen yet"}</dd></div>
        {hero && <div><dt>Hero</dt><dd key={hero.id}>{hero.name}</dd></div>}
        {feats.length > 0 && <div><dt>Features</dt><dd key={feats.length}>{feats.slice(0, 6).join(", ")}{feats.length > 6 ? ` and ${feats.length - 6} more` : ""}</dd></div>}
      </dl>
    </div>
  );
}

function PreviewDialog({ o, open, close }: { o: Order; open: boolean; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [device, setDevice] = useState<Device>("desktop");
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      // origin-aware: the preview grows out of the spot that was tapped, and shrinks back into it
      if (lastPoint.x >= 0) { d.style.setProperty("--ox", `${lastPoint.x - d.offsetLeft}px`); d.style.setProperty("--oy", `${lastPoint.y - d.offsetTop}px`); }
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="b-dlg" onClose={close} onClick={(e) => { if (e.target === e.currentTarget) close(); }} aria-label="Preview of your site">
      <div className="b-dlg__in">
        <div className="b-dlg__head">
          <b>{o.business.trim() || "Your site"}, as you have chosen it</b>
          <DeviceToggle device={device} set={setDevice} />
          <button type="button" className="b-dlg__x" onClick={close} aria-label="Close preview">×</button>
        </div>
        {open && <SitePreview o={o} device={device} />}
        <Meter o={o} />
        <p className="b-dlg__note">A quick sketch of your choices. The real site is built by hand from your brief, with your photos and words.</p>
      </div>
    </dialog>
  );
}
