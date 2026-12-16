"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { SitePreview } from "./site-preview";
import { EMPTY_ORDER, SERVICES, THEMES, cleanOrder, type Order } from "@/lib/studio";

const KEY = "rs-order-v1";
const LOOKS: [theme: string, hero: string][] = [
  ["midnight-gold-luxe", "statement"], ["linen-terracotta-editorial", "split"], ["emerald-night-modern", "fullbleed"],
  ["sky-pastel-minimal", "booking"], ["royal-ruby-bold", "cards"], ["paper-sage-editorial", "map"],
];

/** Type a business name and watch six real looks take it. */
export function TryName() {
  const [name, setName] = useState("");
  const [pick, setPick] = useState(LOOKS[0][0]);
  const shown = name.trim() || "Your business";
  const href = `/start?business=${encodeURIComponent(name.trim().slice(0, 80))}&theme=${pick}`;
  return (
    <div className="try">
      <label className="try__field">
        <span className="sr-only">Your business name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="Type your business name" autoComplete="organization" />
        <Link href={href} transitionTypes={["nav-forward"]} className="s-btn" data-magnetic>Start with this look <Icon name="arrow" /></Link>
      </label>
      <div className="try__grid" role="radiogroup" aria-label="Pick a look">
        {LOOKS.map(([theme, hero], i) => {
          const o: Order = { ...EMPTY_ORDER, business: shown, industry: "", theme, hero, motion: "smooth", features: ["wa-float", "reviews", "map"] };
          const t = THEMES.find((x) => x.id === theme)!;
          return (
            <button type="button" role="radio" aria-checked={pick === theme} key={theme} className="try__card" data-tilt data-reveal style={{ "--i": i % 3 } as React.CSSProperties} onClick={() => setPick(theme)}>
              <SitePreview o={o} />
              <span className="try__name">{t.name}<i><Icon name="check" /></i></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Counts up once when it scrolls into view. */
export function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - k, 4))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    // Below the fold: start from zero so the count is seen; on screen already: leave the real number.
    if (el.getBoundingClientRect().top > innerHeight) { setN(0); io.observe(el); }
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

/** A brief left half-done in the builder: offer to pick it up again. */
export function Resume() {
  const [o, setO] = useState<Order | null>(null);
  const [hide, setHide] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const saved = raw ? cleanOrder(JSON.parse(raw)) : null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable in the browser
      if (saved && (saved.service || saved.business.trim())) setO(saved);
    } catch {}
  }, []);
  if (!o || hide) return null;
  const what = o.business.trim() || SERVICES.find((s) => s.id === o.service)?.name || "your site";
  return (
    <div className="resume" role="status">
      <span className="resume__dot" />
      <span>Your brief for <b>{what}</b> is saved.</span>
      <Link href="/start" transitionTypes={["nav-forward"]}>Continue <Icon name="arrow" /></Link>
      <button type="button" onClick={() => setHide(true)} aria-label="Hide">×</button>
    </div>
  );
}
