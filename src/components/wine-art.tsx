// Faint wine stains behind the page: a glass ring and a splash with drops. Seeded, so every render matches.
function rnd(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** A closed wobbly loop around (cx, cy): wobble 0 is a circle, higher is a splash. */
function blob(cx: number, cy: number, r: number, wobble: number, seed: number, n = 28) {
  const R = rnd(seed);
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = r * (1 + (R() - 0.5) * wobble + (R() < 0.18 ? R() * wobble : 0));
    return [cx + Math.cos(a) * k, cy + Math.sin(a) * k];
  });
  // Smooth through the points with midpoint quadratics.
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${mid(pts[n - 1], pts[0]).map((v) => v.toFixed(1)).join(" ")}`;
  pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % n]); d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; });
  return d + "Z";
}

function Ring({ x, y, r, seed }: { x: number; y: number; r: number; seed: number }) {
  return (
    <g fill="none" stroke="var(--color-wine)" strokeLinecap="round">
      <path d={blob(x, y, r, 0.05, seed, 40)} strokeWidth={r * 0.06} opacity=".55" />
      <path d={blob(x + 3, y - 2, r * 0.97, 0.04, seed + 7, 40)} strokeWidth={r * 0.015} opacity=".7" strokeDasharray={`${r * 1.4} ${r * 0.5}`} />
    </g>
  );
}

function Splash({ x, y, r, seed }: { x: number; y: number; r: number; seed: number }) {
  const R = rnd(seed + 3);
  const drops = Array.from({ length: 9 }, () => {
    const a = R() * Math.PI * 2, dist = r * (1.25 + R() * 1.1);
    return { cx: x + Math.cos(a) * dist, cy: y + Math.sin(a) * dist, s: r * (0.03 + R() * 0.07) };
  });
  return (
    <g fill="var(--color-wine)">
      <path d={blob(x, y, r, 0.55, seed)} opacity=".55" />
      <path d={blob(x - r * 0.15, y + r * 0.1, r * 0.55, 0.35, seed + 1)} fill="var(--color-wine-deep)" opacity=".35" />
      {drops.map((d, i) => <circle key={i} cx={d.cx} cy={d.cy} r={d.s} opacity=".6" />)}
    </g>
  );
}

export function WineArt() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="absolute -right-24 -top-20 w-[420px] opacity-[.09] sm:w-[520px]" viewBox="0 0 400 400"><Ring x={200} y={200} r={130} seed={11} /><Splash x={110} y={290} r={34} seed={5} /></svg>
      <svg className="absolute -bottom-28 -left-28 w-[380px] opacity-[.08] sm:w-[480px]" viewBox="0 0 400 400"><Splash x={200} y={200} r={95} seed={23} /><Ring x={300} y={110} r={48} seed={41} /></svg>
    </div>
  );
}
