import Link from "next/link";
import { ViewTransition } from "react";
import "./studio.css";
import { Icon, type IconName } from "@/components/studio/icons";
import { Motion } from "@/components/studio/motion";
import { Count, Resume, TryName } from "@/components/studio/landing";
import { ThemePreview } from "@/components/studio/theme-preview";
import { ALL_FEATURES, EXTRAS, OWNER, SERVICES, THEMES, waLink } from "@/lib/studio";

const pick = (...ids: string[]) => ids.map((id) => THEMES.find((t) => t.id === id)!);
const HERO = pick("emerald-night-luxe", "linen-terracotta-editorial", "royal-ruby-bold");
const ROW_A = THEMES.filter((_, i) => i % 15 === 0);
const ROW_B = THEMES.filter((_, i) => i % 15 === 7);
const WORDS = ["Websites", "that", "make", "people", "pick", "up", "the", "phone."];

const STEPS = [
  ["Pick a service", "A business site, a booking site, a shop or an app."],
  ["Choose your design", "180 themes, 12 hero layouts and 8 page structures to choose from."],
  ["Tell me your taste", "Sliders, colours, feel and sites you like, in a few taps."],
  ["Send it on WhatsApp", "Your brief lands on my phone, and I start building."],
];

const FEATURES: [IconName, string, string][] = [
  ["whatsapp", "Floating WhatsApp", "wa-float"], ["phone", "Tap-to-call bar", "call-bar"], ["googlemaps", "Google Maps", "map"], ["directions", "Get directions", "directions"],
  ["instagram", "Instagram", "instagram"], ["facebook", "Facebook", "facebook"], ["tiktok", "TikTok", "tiktok"], ["youtube", "YouTube", "youtube"], ["calendar", "Online booking", "booking"],
  ["card", "Payments", "payments"], ["star", "Real reviews", "reviews"], ["search", "Google SEO", "seo"], ["sparkle", "AI search", "ai-search"], ["lang", "Many languages", "languages"],
  ["image", "Photo gallery", "gallery"], ["clock", "Opening hours", "hours"],
];

const NUMS: [number, string, string][] = [
  [180, "", "themes to choose from"], [12, "", "first-screen layouts"], [8, "", "page structures"],
  [ALL_FEATURES.length, "", "features to switch on"], [260, "+", "pages live on client sites"],
];

const INCLUDED: [IconName, string, string][] = [
  ["phone", "Built for phones first", "Most customers meet you on a phone, so every page is designed there first and checked on desktop too."],
  ["whatsapp", "WhatsApp and call on every page", "One tap from any page opens a chat or a call. No hunting for a number."],
  ["search", "Ready for Google", "Titles, descriptions, a sitemap and the structured data Google reads for rich results."],
  ["share", "Proper link previews", "Paste your link into WhatsApp, Facebook or X and it shows your name, line and picture."],
  ["shield", "Security on every page", "A strict security policy on every page, and nothing stored that a stranger could take."],
  ["bolt", "Light and fast", "Hand-built pages with no heavy page builder underneath, so they open quickly on mobile data."],
];

const FAQ: [string, string][] = [
  ["Do I need to know anything about websites?", "No. You tap through a few choices and the brief goes to my WhatsApp. If anything is missing, I ask you there."],
  ["What if I can't pick a theme?", "Skip that step. Move the taste sliders, tap colours you love and name a site you like, and I'll choose a theme that fits."],
  ["What should I have ready?", "Your business name, what you do and where. A logo and photos help, but you can choose \"make me a logo\" or \"use good stock photos for now\"."],
  ["How long does it take, and what does it cost?", "It depends on the pages and features you pick. Put your deadline and budget in the brief, and I'll reply on WhatsApp with a plan."],
  ["Will people find me on Google?", "Every site ships with titles, descriptions, a sitemap and structured data. Add SEO and AI search for pages that target your city and services."],
  ["Is what I type kept private?", "Yes. Your brief stays in this browser until you choose to send it on WhatsApp. Nothing is saved on a server."],
];

const WORK = [
  { href: "https://psychicvasu.com", img: "/work/vasudev-full.jpg", name: "Psychic Vasudev", line: "Black and gold, New York", facts: ["Google Lighthouse SEO 100", "Accessibility 100", "102 pages", "WhatsApp booking form"] },
  { href: "https://psychicmastersai.com", img: "/work/mastersai-full.jpg", name: "Psychic Master Sai", line: "Ruby and saffron, Brooklyn", facts: ["Google Lighthouse SEO 100", "Best practices 100", "165 pages", "Tap-to-call on every page"] },
];

const NAV = { "nav-forward": "page", "nav-back": "page", default: "none" };
const HELLO = `Hi ${OWNER.name}, I'd like a website. Can we talk?`;

export default function Home() {
  return (
    <ViewTransition enter={NAV} exit={NAV} default="none">
    <div className="studio">
      <Motion />
      <header className="s-nav">
        <div className="s-wrap s-nav__in">
          <Link href="/" className="s-logo"><ViewTransition name="brand-mark" share="auto" default="none"><span className="s-logo__mark">R</span></ViewTransition>{OWNER.name}</Link>
          <nav className="s-nav__links" aria-label="Main">
            <a href="#try">Try it</a><a href="#work">Work</a><a href="#services">Services</a><a href="#faq">Questions</a><Link href="/portal">Client login</Link>
          </nav>
          <Link href="/start" transitionTypes={["nav-forward"]} className="s-btn" data-magnetic>Start your project</Link>
        </div>
        <div className="s-progress" aria-hidden />
      </header>

      <main>
        <section className="s-hero">
          <div className="s-aurora" aria-hidden><span /><span /><span /></div>
          <div className="s-wrap s-hero__grid">
            <div>
              <p className="s-badge s-rise" style={{ "--d": ".05s" } as React.CSSProperties}><b>Taking new projects</b> Replies on WhatsApp</p>
              <h1 className="s-display s-h1">
                {WORDS.map((w, i) => (
                  <span key={i}><span className="w"><span style={{ "--i": i } as React.CSSProperties}>{i === 4 || i === 5 ? <em className="s-grad-text">{w}</em> : w}</span></span>{" "}</span>
                ))}
              </h1>
              <p className="s-lead s-rise" style={{ "--d": ".85s" } as React.CSSProperties}>
                I&apos;m {OWNER.name}. Pick a service, choose from 180 designs, tell me your taste, and send it to my WhatsApp. I build it exactly that way.
              </p>
              <div className="s-ctas s-rise" style={{ "--d": "1s" } as React.CSSProperties}>
                <Link href="/start" transitionTypes={["nav-forward"]} className="s-btn" data-magnetic>Start your project <Icon name="arrow" /></Link>
                <a href={waLink(HELLO)} className="s-btn s-btn--ghost" target="_blank" rel="noopener"><Icon name="whatsapp" /> {OWNER.phoneShown}</a>
              </div>
              <div className="s-proof s-rise" style={{ "--d": "1.15s" } as React.CSSProperties}>
                <span><Icon name="check" /> Built for phones first</span>
                <span><Icon name="check" /> WhatsApp, maps and socials built in</span>
                <span><Icon name="check" /> Ready for Google and AI search</span>
              </div>
            </div>
            <div className="s-stack" aria-hidden>
              <ThemePreview theme={HERO[0]} title="Aurum Spa" word="calm" />
              <ThemePreview theme={HERO[1]} title="Terra Cafe" word="fresh" />
              <ThemePreview theme={HERO[2]} title="Sai Healing" word="trusted" />
              <span className="s-stack__chip s-stack__chip--a"><Icon name="whatsapp" /> New brief on WhatsApp</span>
              <span className="s-stack__chip s-stack__chip--b"><Icon name="palette" /> 180 themes</span>
              <span className="s-stack__chip s-stack__chip--c"><Icon name="googlemaps" /> Maps and directions</span>
            </div>
          </div>
        </section>

        <section aria-label="A few of the 180 themes" className="s-marquee">
          {[ROW_A, ROW_B].map((row, r) => (
            <div className="s-marquee__row" key={r}>
              {[...row, ...row].map((t, i) => <ThemePreview key={i} theme={t} title={t.palette.name} />)}
            </div>
          ))}
        </section>

        <section id="try" className="s-sec">
          <div className="s-wrap">
            <div className="s-sec__head" data-reveal>
              <span className="s-eyebrow">Try it now</span>
              <h2 className="s-display s-h2">Type your name. <span className="s-grad-text">See your site.</span></h2>
              <p className="s-muted">Six of the 180 looks, drawn live with your business name. Tap the one you like and start from it.</p>
            </div>
            <TryName />
          </div>
        </section>

        <section id="how" className="s-sec" style={{ paddingTop: 0 }}>
          <div className="s-wrap">
            <div className="s-sec__head" data-reveal>
              <span className="s-eyebrow">How it works</span>
              <h2 className="s-display s-h2">From your taste to a <span className="s-grad-text">finished site</span>, in four steps.</h2>
            </div>
            <div className="s-steps">
              {STEPS.map(([h, p], i) => (
                <div className="s-step" data-reveal style={{ "--i": i } as React.CSSProperties} key={h}><h3>{h}</h3><p>{p}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="s-sec" style={{ paddingTop: 0 }}>
          <div className="s-wrap">
            <div className="s-sec__head" data-reveal>
              <span className="s-eyebrow">Recent work</span>
              <h2 className="s-display s-h2">Live sites, taking real bookings.</h2>
            </div>
            <div className="s-work">
              {WORK.map((w, i) => (
                <a className="s-shot" data-tilt href={w.href} target="_blank" rel="noopener" data-reveal style={{ "--i": i } as React.CSSProperties} key={w.href}>
                  <div className="s-shot__frame"><img src={w.img} alt={`${w.name} website home page`} loading="lazy" width={960} height={3000} /><span className="s-shot__hint">Hover to scroll the site</span></div>
                  <div className="s-shot__bar"><div><b>{w.name}</b><br /><span>{w.line}</span></div><span className="s-shot__go"><Icon name="arrow" /></span></div>
                  <div className="s-shot__facts">{w.facts.map((f) => <span key={f}><Icon name="check" />{f}</span>)}</div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="s-nums" aria-label="The studio in numbers">
          <div className="s-wrap s-nums__in">
            {NUMS.map(([n, suf, label], i) => (
              <div key={label} data-reveal style={{ "--i": i } as React.CSSProperties}><b className="s-display"><Count to={n} suffix={suf} /></b><span>{label}</span></div>
            ))}
          </div>
        </section>

        <section id="services" className="s-sec">
          <div className="s-wrap">
            <div className="s-sec__head" data-reveal>
              <span className="s-eyebrow">Services</span>
              <h2 className="s-display s-h2">Everything your business needs online.</h2>
              <p className="s-muted">Start with the site, then add the pieces that bring people in.</p>
            </div>
            <div className="s-cards">
              {[...SERVICES, ...EXTRAS].map((s, i) => (
                <Link href={`/start?service=${s.id}`} transitionTypes={["nav-forward"]} className="s-card" data-reveal style={{ "--i": i % 3 } as React.CSSProperties} key={s.id}>
                  <span className="s-icon"><Icon name={s.icon as IconName} /></span>
                  <h3>{s.name}</h3>
                  <p>{s.line}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="s-sec" style={{ paddingTop: 0 }}>
          <div className="s-wrap">
            <div className="s-sec__head" data-reveal>
              <span className="s-eyebrow">In every site</span>
              <h2 className="s-display s-h2">The parts most sites <span className="s-grad-text">forget</span>.</h2>
            </div>
            <div className="s-incl">
              {INCLUDED.map(([icon, h, p], i) => (
                <div className="s-incl__item" data-reveal style={{ "--i": i % 3 } as React.CSSProperties} key={h}>
                  <span className="s-icon"><Icon name={icon} /></span><h3>{h}</h3><p>{p}</p>
                </div>
              ))}
            </div>
            <div className="s-sec__head" data-reveal style={{ marginTop: "clamp(3.5rem, 7vw, 5rem)" }}>
              <span className="s-eyebrow">Built in</span>
              <h2 className="s-display s-h2">Pick the buttons your customers tap.</h2>
            </div>
            <div className="s-cloud">
              {FEATURES.map(([icon, name, id], i) => (
                <Link href={`/start?feature=${id}`} transitionTypes={["nav-forward"]} className="s-pill" data-reveal style={{ "--i": i % 8 } as React.CSSProperties} key={name}><Icon name={icon} /> {name}</Link>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="s-sec" style={{ paddingTop: 0 }}>
          <div className="s-wrap s-faq">
            <div className="s-sec__head" data-reveal>
              <span className="s-eyebrow">Questions</span>
              <h2 className="s-display s-h2">Before you start.</h2>
            </div>
            <div className="s-faq__list">
              {FAQ.map(([q, a], i) => (
                <details key={q} data-reveal style={{ "--i": i % 3 } as React.CSSProperties} name="faq"><summary>{q}<i aria-hidden /></summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="s-sec" style={{ paddingTop: 0 }}>
          <div className="s-wrap">
            <div className="s-cta" data-reveal>
              <span className="s-eyebrow">Five minutes</span>
              <h2 className="s-display s-h2" style={{ marginTop: "1rem" }}>Tell me your taste.<br /><span className="s-grad-text">I&apos;ll build it.</span></h2>
              <p className="s-lead" style={{ marginInline: "auto" }}>Your choices arrive on my WhatsApp as one clear brief, so nothing gets lost.</p>
              <div className="s-ctas">
                <Link href="/start" transitionTypes={["nav-forward"]} className="s-btn" data-magnetic>Start your project <Icon name="arrow" /></Link>
                <a href={waLink(HELLO)} className="s-btn s-btn--wa" target="_blank" rel="noopener"><Icon name="whatsapp" /> Message me</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="s-foot">
        <div className="s-wrap s-foot__in">
          <span className="s-logo"><span className="s-logo__mark">R</span>{OWNER.name}</span>
          <a href={waLink(HELLO)} target="_blank" rel="noopener">WhatsApp {OWNER.phoneShown}</a>
          <Link href="/portal">Client login</Link>
          <span>© {OWNER.name}</span>
        </div>
      </footer>

      <Resume />
      <a className="s-wa" href={waLink(HELLO)} target="_blank" rel="noopener" aria-label={`WhatsApp ${OWNER.name}`}><Icon name="whatsapp" /></a>
    </div>
    </ViewTransition>
  );
}
