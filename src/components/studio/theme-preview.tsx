import type { CSSProperties } from "react";
import type { Theme } from "@/lib/studio";

/** A tiny website drawn in a theme's colours, type and layout. */
export function ThemePreview({ theme, title = "Your business", word = "online" }: { theme: Theme; title?: string; word?: string }) {
  const { palette: p, type: t } = theme;
  const style = {
    "--t-bg": p.bg, "--t-sf": p.surface, "--t-ink": p.ink, "--t-ac": p.accent, "--t-ac2": p.accent2,
    "--t-fd": t.displayVar, "--t-fw": t.weight,
  } as CSSProperties;
  return (
    <div className="tp" data-layout={t.layout} style={style} aria-hidden>
      <div className="tp__bar"><i /><i /><i /></div>
      <div className="tp__body">
        <div className="tp__nav"><b>{title}</b><span /><span /><span /></div>
        <div className="tp__hero">
          <div>
            <p className="tp__h">Loved <em>{word}</em>, booked daily</p>
            <div className="tp__p"><i /><i /></div>
            <span className="tp__btn">Book now</span>
          </div>
          <div className="tp__img" />
        </div>
        <div className="tp__cards"><i /><i /><i /></div>
      </div>
    </div>
  );
}
