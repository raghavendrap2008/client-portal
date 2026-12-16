"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";

/* Craft motions, mounted once in the root layout. Elements opt in with data attributes:
   data-magnetic (leans toward the pointer), data-tilt (leans with the pointer's speed), data-glide (one indicator
   travels to the pressed or current item; data-glide-box inside an item names the part it should hug).
   Mouse-only effects stay off on touch screens; with "reduce motion" on, things change state without moving. */

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Where the last tap or click landed, so a dialog can open out of it. */
export const lastPoint = { x: -1, y: -1 };

function magnetic(el: HTMLElement) {
  let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0, raf = 0;
  const step = () => {
    vx = (vx + (tx - x) * 0.2) * 0.72; vy = (vy + (ty - y) * 0.2) * 0.72; x += vx; y += vy;
    el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > 0.02) raf = requestAnimationFrame(step);
    else { raf = 0; if (!tx && !ty) el.style.removeProperty("translate"); }
  };
  const to = (nx: number, ny: number) => { tx = nx; ty = ny; if (!raf) raf = requestAnimationFrame(step); };
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    to(((e.clientX - r.left) / r.width - 0.5) * 12, ((e.clientY - r.top) / r.height - 0.5) * 8);
  });
  el.addEventListener("pointerleave", () => to(0, 0));
}

function tilt(el: HTMLElement) {
  let lx = 0, lt = 0, a = 0, target = 0, raf = 0;
  const step = () => {
    target *= 0.86; a += (target - a) * 0.18;
    el.style.rotate = `${a.toFixed(3)}deg`;
    if (Math.abs(a) > 0.01 || Math.abs(target) > 0.01) raf = requestAnimationFrame(step);
    else { raf = 0; el.style.removeProperty("rotate"); }
  };
  el.addEventListener("pointerenter", (e) => { lx = e.clientX; lt = e.timeStamp; });
  el.addEventListener("pointermove", (e) => {
    const v = (e.clientX - lx) / Math.max(8, e.timeStamp - lt); lx = e.clientX; lt = e.timeStamp;
    target = clamp(target * 0.5 + v * 2.4, -3, 3);
    if (!raf) raf = requestAnimationFrame(step);
  });
}

/** One indicator for a group: on a change it stretches over the old and new item, then settles on the new one. */
function glide(group: HTMLElement) {
  // the indicator is rendered with the group (<GlidePill />), so React's markup is never changed under it
  const pill = group.querySelector<HTMLElement>(":scope > .cr-glide");
  if (!pill) return;
  let cur: Element | null = null, t = 0;
  const box = (el: Element) => {
    const g = group.getBoundingClientRect(), r = (el.querySelector("[data-glide-box]") ?? el).getBoundingClientRect();
    return { x: r.left - g.left + group.scrollLeft, y: r.top - g.top + group.scrollTop, w: r.width, h: r.height };
  };
  const set = (b: { x: number; y: number; w: number; h: number }) => {
    for (const [k, v] of Object.entries(b)) pill.style.setProperty(`--${k}`, `${v}px`);
  };
  const place = (now = false) => {
    const el = group.querySelector('[aria-pressed="true"], [aria-current="page"], [aria-checked="true"]');
    if (!el || !(el as HTMLElement).offsetParent) { pill.classList.remove("is-on"); cur = null; return; }
    const b = box(el);
    if (cur && cur !== el && cur.isConnected && !now && !reduced()) {
      const c = box(cur), x = Math.min(c.x, b.x), y = Math.min(c.y, b.y);
      set({ x, y, w: Math.max(c.x + c.w, b.x + b.w) - x, h: Math.max(c.y + c.h, b.y + b.h) - y });
      clearTimeout(t); t = window.setTimeout(() => set(b), 130);
    } else set(b);
    if (!pill.classList.contains("is-on")) {
      pill.classList.add("is-on", "no-move");
      requestAnimationFrame(() => requestAnimationFrame(() => pill.classList.remove("no-move")));
    }
    cur = el;
  };
  new MutationObserver(() => place()).observe(group, { subtree: true, attributes: true, attributeFilter: ["aria-pressed", "aria-current", "aria-checked"] });
  new ResizeObserver(() => place(true)).observe(group);
  place(true);
}

export function Craft() {
  useEffect(() => {
    const down = (e: PointerEvent) => { lastPoint.x = e.clientX; lastPoint.y = e.clientY; };
    addEventListener("pointerdown", down, true);
    const seen = new WeakSet<Element>();
    const once = (sel: string, fn: (el: HTMLElement) => void) => {
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => { if (!seen.has(el)) { seen.add(el); fn(el); } });
    };
    const scan = () => {
      if (finePointer() && !reduced()) { once("[data-magnetic]", magnetic); once("[data-tilt]", tilt); }
      once("[data-glide]", glide);
    };
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); removeEventListener("pointerdown", down, true); };
  }, []);
  return null;
}

const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** The travelling indicator of a data-glide group; craft.tsx only moves it. */
export const GlidePill = ({ kind }: { kind: string }) => <span className={`cr-glide cr-glide--${kind}`} aria-hidden="true" />;

/** Button to progress: while the form's server action runs the button fills like a bar, then shows a tick. */
export function SubmitButton({ children, done = "Saved", className = "" }: { children: ReactNode; done?: string; className?: string }) {
  const { pending } = useFormStatus();
  const [phase, setPhase] = useState<"" | "fill" | "done">("");
  const was = useRef(false);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    if (pending) { was.current = true; return; }
    if (!was.current) return;
    was.current = false;
    setPhase("fill");
    timers.current.push(window.setTimeout(() => setPhase("done"), 450), window.setTimeout(() => setPhase(""), 2400));
  }, [pending]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const cls = pending ? " is-wait" : phase === "fill" ? " is-fill" : phase === "done" ? " is-fill is-done" : "";
  return (
    <button className={`${className} cr-prog${cls}`} disabled={pending} aria-busy={pending || undefined}>
      {children}
      <span className="cr-prog__fill" aria-hidden="true" />
      <span className="cr-prog__ok" aria-hidden="true"><Tick />{done}</span>
      <span className="sr-only" role="status">{phase === "done" ? done : ""}</span>
    </button>
  );
}

/** Hold to confirm: the button fills while it is held (mouse, finger, Space or Enter) and only acts when full. */
export function HoldButton({ children, className = "", ms = 1200 }: { children: ReactNode; className?: string; ms?: number }) {
  const ref = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const [held, setHeld] = useState(false);
  const start = () => {
    if (timer.current) return;
    setHeld(true);
    timer.current = window.setTimeout(() => { timer.current = 0; ref.current?.form?.requestSubmit(); }, reduced() ? 400 : ms);
  };
  const stop = () => { clearTimeout(timer.current); timer.current = 0; setHeld(false); };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button ref={ref} type="button" className={`${className} cr-hold${held ? " is-held" : ""}`} style={{ "--hold": `${ms}ms` } as React.CSSProperties}
      onPointerDown={(e) => { if (e.button === 0) start(); }} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } }}
      onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") stop(); }}
      onContextMenu={(e) => e.preventDefault()}>
      <span className="cr-hold__fill" aria-hidden="true" />
      <span className="cr-hold__label">{children}</span>
    </button>
  );
}

const HEART = "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z";
const DROPS = [[-9, -6], [9, -6], [-11, 3], [11, 3], [-5, 10], [5, 10]];

/** Liquid heart: liking fills it from the bottom with a small wave, and a few drops spring out. */
export function LiquidHeart({ on, size = 20 }: { on: boolean; size?: number }) {
  const clip = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="lh" data-on={on || undefined} aria-hidden="true" overflow="visible">
      <defs><clipPath id={clip}><path d={HEART} /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <g className="lh__level"><path className="lh__liquid" d="M-8 12q2-1.6 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0V30H-8Z" fill="currentColor" /></g>
      </g>
      <path d={HEART} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      {DROPS.map(([dx, dy], i) => <circle key={i} className="lh__drop" cx="12" cy="11" r="1.4" fill="currentColor" style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as React.CSSProperties} />)}
    </svg>
  );
}
