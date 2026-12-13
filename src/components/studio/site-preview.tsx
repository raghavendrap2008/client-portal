import type { CSSProperties } from "react";
import { Icon, type IconName } from "./icons";
import { THEMES, type Order } from "@/lib/studio";

const FALLBACK = THEMES.find((t) => t.id === "champagne-editorial")!;
const SOCIAL: IconName[] = ["instagram", "facebook", "tiktok", "youtube", "x", "linkedin", "pinterest"];
const IMG_HEROES = new Set(["split", "fullbleed", "video", "slider", "product", "editorial", "collage", "cards", "bento"]);

function cta(o: Order) {
  const g = o.goals[0];
  if (o.service === "store" || g === "Online sales") return "Shop now";
  if (o.service === "booking-site" || g === "Bookings") return "Book now";
  if (g === "Phone calls") return "Call now";
  if (g === "WhatsApp messages") return "WhatsApp us";
  return "Get in touch";
}

/** The client's own site, drawn live from the brief: theme, hero, features, name. */
export function SitePreview({ o, device = "desktop", still }: { o: Order; device?: "desktop" | "phone"; still?: boolean }) {
  const theme = THEMES.find((t) => t.id === o.theme) ?? FALLBACK;
  const { palette: p, type: t } = theme;
  const hero = o.hero || "split";
  const name = o.business.trim() || "Your business";
  const words = (o.industry.trim() || "Loved by locals").split(" ");
  const last = words.pop();
  const sub = [o.city.trim(), o.customers.trim()].filter(Boolean).join(" · ") || "One clear line on why people choose you.";
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourbusiness"; // names in other scripts have no latin letters
  const domain = (o.domain.trim() && !/need/i.test(o.domain) ? o.domain.trim() : `${slug}.com`).replace(/^https?:\/\//, "");
  const has = (id: string) => o.features.includes(id);
  const socials = SOCIAL.filter(has);
  const links = o.pages.filter((x) => x !== "Home").slice(0, 3);
  const style = {
    "--t-bg": p.bg, "--t-sf": p.surface, "--t-ink": p.ink, "--t-ac": p.accent, "--t-ac2": p.accent2, "--t-fd": t.displayVar, "--t-fw": t.weight,
  } as CSSProperties;
  const badges: [IconName, string][] = [];
  if (has("reviews") || has("google-reviews")) badges.push(["star", "5.0 reviews"]);
  if (has("map") || has("directions")) badges.push(["googlemaps", o.city.trim() || "Find us"]);
  if (has("hours")) badges.push(["clock", "Open today"]);
  if (has("booking")) badges.push(["calendar", "Book online"]);
  if (has("payments")) badges.push(["card", "Pay online"]);

  return (
    <div className="sp" data-device={device} data-hero={hero} data-motion={o.motion} data-caps={t.caps || undefined} data-still={still || undefined} style={style} aria-label={`Preview of ${name}'s website`} role="img">
      <div className="sp__chrome"><i /><i /><i /><span className="sp__url"><Icon name="lock" />{domain}</span></div>
      <div className="sp__page" key={`${theme.id}|${hero}|${o.motion}|${device}`}>
        <div className="sp__nav">
          <b>{name}</b>
          <span className="sp__links">{links.map((l) => <span key={l}>{l}</span>)}</span>
          <em className="sp__btn sp__btn--sm">{cta(o)}</em>
        </div>
        <div className="sp__hero">
          {IMG_HEROES.has(hero) && <div className="sp__art"><i /><i /><i /></div>}
          {hero === "map" && <div className="sp__map"><Icon name="googlemaps" /></div>}
          {hero === "booking" && <div className="sp__form"><i /><i /><i /><em className="sp__btn">{cta(o)}</em></div>}
          <div className="sp__copy">
            <h3 className="sp__h">{words.join(" ")} <em>{last}</em></h3>
            <p className="sp__sub">{sub}</p>
            <div className="sp__ctas"><em className="sp__btn">{cta(o)}</em>{has("directions") && <em className="sp__btn sp__btn--ghost">Directions</em>}</div>
          </div>
          {hero === "slider" && <div className="sp__dots"><i /><i /><i /></div>}
        </div>
        {badges.length > 0 && <div className="sp__badges">{badges.slice(0, 4).map(([ic, l]) => <span key={l}><Icon name={ic} />{l}</span>)}</div>}
        <div className="sp__cards"><i /><i /><i /></div>
        <div className="sp__foot"><b>{name}</b>{socials.map((s) => <Icon key={s} name={s} />)}</div>
      </div>
      {has("wa-float") && <span className="sp__wa"><Icon name="whatsapp" /></span>}
      {has("call-bar") && device === "phone" && <span className="sp__call"><Icon name="phone" /> Call {name}</span>}
    </div>
  );
}
