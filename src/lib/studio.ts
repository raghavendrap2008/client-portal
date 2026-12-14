// Everything the "Start your project" builder offers, and the brief it writes for WhatsApp.

export const OWNER = {
  name: "Raghavendra",
  phoneShown: "+91 98454 51199",
  waNumber: "919845451199",
};

export const waLink = (text: string) => `https://wa.me/${OWNER.waNumber}?text=${encodeURIComponent(text)}`;

/* ---------- Services ---------- */

export type Service = { id: string; name: string; line: string; icon: string };

export const SERVICES: Service[] = [
  { id: "business-site", name: "Business website", line: "A full site that brings calls, WhatsApp messages and walk-ins.", icon: "globe" },
  { id: "booking-site", name: "Booking website", line: "Clients pick a service and a time, and you get the booking.", icon: "calendar" },
  { id: "store", name: "Online store", line: "Products, prices, cart and payments.", icon: "bag" },
  { id: "landing", name: "Landing page", line: "One sharp page for an offer, launch or ad campaign.", icon: "bolt" },
  { id: "portfolio", name: "Portfolio", line: "Show your work, your story and how to hire you.", icon: "frame" },
  { id: "web-app", name: "Web app or client portal", line: "Logins, dashboards and tools your customers use.", icon: "app" },
];

export const EXTRAS: Service[] = [
  { id: "branding", name: "Logo and branding", line: "Logo, colours and type that match the site.", icon: "pen" },
  { id: "gbp", name: "Google Business Profile", line: "Show up on Google Maps with photos and reviews.", icon: "pin" },
  { id: "seo", name: "SEO and AI search", line: "Rank on Google and get named by ChatGPT and Perplexity.", icon: "search" },
  { id: "social", name: "Social media setup", line: "Instagram, Facebook and TikTok pages ready to post.", icon: "share" },
  { id: "domain", name: "Domain and hosting", line: "Your .com bought, connected and kept running.", icon: "server" },
  { id: "care", name: "Monthly care", line: "Updates, fixes and new pages every month.", icon: "shield" },
];

/* ---------- Themes: 36 palettes x 5 type styles = 180 ---------- */

export type Palette = { name: string; bg: string; surface: string; ink: string; accent: string; accent2: string; tags: string[] };

const P = (name: string, bg: string, surface: string, ink: string, accent: string, accent2: string, tags: string): Palette =>
  ({ name, bg, surface, ink, accent, accent2, tags: tags.split(" ") });

export const PALETTES: Palette[] = [
  P("Midnight Gold", "#0b0b0e", "#17171c", "#f5efe3", "#e3b55b", "#8a6a2f", "dark luxury"),
  P("Obsidian Lime", "#0a0c0a", "#151915", "#eef3e8", "#c6f432", "#5b7a10", "dark tech bold"),
  P("Royal Ruby", "#3a0509", "#5f0b18", "#fff1e2", "#ffc94a", "#c8102e", "dark spiritual vibrant"),
  P("Deep Ocean", "#04121c", "#0b2232", "#e6f4fb", "#38bdf8", "#0e7490", "dark tech calm"),
  P("Emerald Night", "#05140f", "#0c241b", "#e8f5ee", "#34d399", "#d4af37", "dark luxury nature"),
  P("Ember", "#140906", "#24110b", "#fbe9df", "#ff6a3d", "#ffb347", "dark bold warm"),
  P("Graphite Ice", "#111315", "#1c1f22", "#e9edf0", "#a5f3fc", "#64748b", "dark minimal tech"),
  P("Noir Rose", "#120a0d", "#201217", "#f8e8ee", "#f472b6", "#be185d", "dark bold beauty"),
  P("Saffron Temple", "#2a0f05", "#43180a", "#fff3e0", "#ff9f1c", "#ffd166", "dark spiritual warm"),
  P("Cosmic Teal", "#071615", "#0f2826", "#e2f7f4", "#2dd4bf", "#f59e0b", "dark vibrant"),
  P("Espresso", "#1a120d", "#2a1d15", "#f3e9dd", "#c08552", "#e6c9a8", "dark earthy warm"),
  P("Carbon Red", "#0d0d0d", "#1a1a1a", "#f2f2f2", "#ef4444", "#fca5a5", "dark bold"),
  P("Ivory Ink", "#faf7f0", "#ffffff", "#1c1917", "#1c1917", "#b45309", "light minimal"),
  P("Paper Sage", "#f4f6f0", "#ffffff", "#1f2a1f", "#4d7c0f", "#a3b18a", "light nature calm"),
  P("Linen Terracotta", "#f8f1e9", "#fffaf4", "#2b1d14", "#c2552d", "#e9a178", "light earthy warm"),
  P("Cloud Blue", "#f3f7fb", "#ffffff", "#0f1b2d", "#2563eb", "#93c5fd", "light tech calm"),
  P("Blush", "#fbf2f1", "#ffffff", "#2a1a1c", "#e11d48", "#fda4af", "light beauty"),
  P("Mint Fresh", "#effaf5", "#ffffff", "#0f2a20", "#10b981", "#a7f3d0", "light calm nature"),
  P("Butter", "#fffaeb", "#ffffff", "#2a2208", "#eab308", "#f97316", "light vibrant warm"),
  P("Stone", "#f2f0ec", "#fafaf9", "#292524", "#57534e", "#a8a29e", "light minimal luxury"),
  P("Champagne", "#f7f1e6", "#fffdf8", "#2b2418", "#b08d57", "#d9c3a0", "light luxury"),
  P("Lagoon", "#eefbfb", "#ffffff", "#083344", "#0891b2", "#f59e0b", "light vibrant calm"),
  P("Clay", "#f5ede6", "#fffaf6", "#3b2a20", "#9a5b3c", "#d6b49a", "light earthy"),
  P("Snow Coral", "#ffffff", "#f6f6f6", "#111111", "#ff5a5f", "#ffb4b6", "light bold"),
  P("Mango Pop", "#ffb703", "#ffd166", "#1b1b1b", "#d00000", "#023047", "vibrant bold warm"),
  P("Electric Blue", "#1d4ed8", "#2563eb", "#ffffff", "#facc15", "#93c5fd", "vibrant bold tech"),
  P("Tropical", "#0f766e", "#14b8a6", "#fefce8", "#fde047", "#fb7185", "vibrant nature"),
  P("Hot Coral", "#ff6b4a", "#ff8a6e", "#1f0a06", "#1f0a06", "#ffe3d8", "vibrant bold warm"),
  P("Jungle", "#14532d", "#166534", "#ecfccb", "#bef264", "#fbbf24", "vibrant nature"),
  P("Marigold Festival", "#c2410c", "#ea580c", "#fff7ed", "#fde047", "#7c2d12", "vibrant spiritual warm"),
  P("Peach Cream", "#ffe8d6", "#fff4ea", "#3d2b1f", "#e76f51", "#f4a261", "pastel warm"),
  P("Sky Pastel", "#e0f2fe", "#f0f9ff", "#0c2d48", "#0284c7", "#fda4af", "pastel calm"),
  P("Pistachio", "#ecf8e0", "#f6fcef", "#1f3311", "#65a30d", "#f59e0b", "pastel nature"),
  P("Rosewater", "#fde2e4", "#fff1f2", "#3f1d24", "#db2777", "#fbcfe8", "pastel beauty"),
  P("Sand Dune", "#f1e3c8", "#f8eedb", "#3a2c17", "#b7791f", "#2f855a", "pastel earthy"),
  P("Ocean Mist", "#dff3ef", "#effaf8", "#123c36", "#0f766e", "#f97316", "pastel calm"),
];

export type TypeStyle = { id: string; name: string; display: string; displayVar: string; body: string; layout: "editorial" | "split" | "centered" | "poster" | "minimal"; weight: number; caps?: boolean };

export const TYPE_STYLES: TypeStyle[] = [
  { id: "editorial", name: "Editorial", display: "Fraunces", displayVar: "var(--font-fraunces)", body: "Geist", layout: "editorial", weight: 500 },
  { id: "modern", name: "Modern", display: "Space Grotesk", displayVar: "var(--font-space)", body: "Geist", layout: "split", weight: 600 },
  { id: "luxe", name: "Luxe", display: "Playfair Display", displayVar: "var(--font-playfair)", body: "Geist", layout: "centered", weight: 500, caps: true },
  { id: "bold", name: "Bold", display: "Bricolage Grotesque", displayVar: "var(--font-bricolage)", body: "Geist", layout: "poster", weight: 800 },
  { id: "minimal", name: "Minimal", display: "Instrument Serif", displayVar: "var(--font-instrument)", body: "Geist", layout: "minimal", weight: 400 },
];

export type Theme = { id: string; name: string; palette: Palette; type: TypeStyle; tags: string[] };

export const THEMES: Theme[] = PALETTES.flatMap((p) =>
  TYPE_STYLES.map((t) => ({
    id: `${p.name}-${t.id}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: `${p.name} ${t.name}`,
    palette: p,
    type: t,
    tags: [...p.tags, t.id],
  })),
);

export const THEME_FILTERS = [
  ["all", "All"], ["dark", "Dark"], ["light", "Light"], ["vibrant", "Vibrant"], ["pastel", "Pastel"],
  ["luxury", "Luxury"], ["spiritual", "Spiritual"], ["bold", "Bold"], ["minimal", "Minimal"], ["calm", "Calm"],
  ["warm", "Warm"], ["nature", "Nature"], ["earthy", "Earthy"], ["beauty", "Beauty"], ["tech", "Tech"],
] as const;

/* ---------- Layouts: wireframes are blocks on a 100 x 64 board ---------- */

export type Block = [x: number, y: number, w: number, h: number, kind?: "img" | "text" | "btn" | "accent"];
export type Layout = { id: string; name: string; line: string; blocks: Block[] };

export const HEROES: Layout[] = [
  { id: "split", name: "Split hero", line: "Headline on the left, big photo on the right.", blocks: [[6, 14, 38, 8, "text"], [6, 25, 30, 4], [6, 33, 16, 6, "btn"], [52, 8, 42, 48, "img"]] },
  { id: "fullbleed", name: "Full-screen photo", line: "One photo fills the screen, words on top.", blocks: [[0, 0, 100, 64, "img"], [10, 22, 50, 9, "text"], [10, 35, 18, 6, "btn"]] },
  { id: "statement", name: "Big statement", line: "Huge centred words, no photo.", blocks: [[14, 16, 72, 10, "text"], [24, 30, 52, 10, "text"], [40, 46, 20, 6, "btn"]] },
  { id: "video", name: "Video background", line: "A moving film behind the headline.", blocks: [[0, 0, 100, 64, "img"], [30, 24, 40, 8, "text"], [44, 36, 12, 6, "btn"], [47, 48, 6, 6, "accent"]] },
  { id: "slider", name: "Slider banner", line: "Three to five slides that change on their own.", blocks: [[4, 6, 92, 46, "img"], [10, 18, 34, 8, "text"], [10, 30, 16, 6, "btn"], [42, 56, 4, 2, "accent"], [48, 56, 4, 2], [54, 56, 4, 2]] },
  { id: "product", name: "Product spotlight", line: "Your product big in the middle.", blocks: [[30, 6, 40, 36, "img"], [22, 45, 56, 6, "text"], [42, 54, 16, 6, "btn"]] },
  { id: "bento", name: "Bento grid", line: "Tiles of photos and facts in one screen.", blocks: [[4, 6, 44, 30, "text"], [52, 6, 44, 30, "img"], [4, 40, 28, 18, "img"], [36, 40, 28, 18, "accent"], [68, 40, 28, 18, "img"]] },
  { id: "editorial", name: "Magazine cover", line: "Editorial type with a tall photo.", blocks: [[6, 8, 54, 16, "text"], [6, 28, 40, 4], [6, 36, 40, 4], [66, 4, 28, 56, "img"]] },
  { id: "collage", name: "Photo collage", line: "Overlapping photos around the headline.", blocks: [[4, 8, 26, 30, "img"], [70, 6, 26, 26, "img"], [64, 36, 30, 24, "img"], [30, 24, 40, 8, "text"], [42, 36, 16, 6, "btn"]] },
  { id: "map", name: "Map first", line: "For local shops: map and directions up top.", blocks: [[48, 6, 48, 52, "img"], [6, 12, 36, 8, "text"], [6, 24, 30, 4], [6, 32, 18, 6, "btn"], [68, 26, 6, 6, "accent"]] },
  { id: "booking", name: "Booking form hero", line: "Book a slot straight from the first screen.", blocks: [[6, 14, 40, 8, "text"], [6, 26, 32, 4], [56, 8, 38, 48], [60, 14, 30, 5], [60, 22, 30, 5], [60, 30, 30, 5], [60, 42, 30, 7, "btn"]] },
  { id: "cards", name: "Floating cards", line: "Cards of your services float beside the headline.", blocks: [[6, 18, 40, 8, "text"], [6, 30, 16, 6, "btn"], [54, 10, 30, 18, "accent"], [62, 24, 30, 18], [54, 38, 30, 18, "img"]] },
];

export const STRUCTURES: Layout[] = [
  { id: "one-page", name: "One-page scroll", line: "Everything on one long page with smooth sections.", blocks: [[10, 2, 80, 14, "img"], [10, 19, 80, 10], [10, 32, 80, 10, "accent"], [10, 45, 80, 8], [10, 56, 80, 6]] },
  { id: "multi-page", name: "Classic multi-page", line: "Home, About, Services, Contact as separate pages.", blocks: [[4, 4, 26, 26, "img"], [37, 4, 26, 26], [70, 4, 26, 26], [4, 34, 26, 26], [37, 34, 26, 26, "accent"], [70, 34, 26, 26]] },
  { id: "funnel", name: "Sales funnel", line: "Problem, promise, proof, offer, button.", blocks: [[20, 2, 60, 10, "text"], [26, 15, 48, 10], [32, 28, 36, 10, "img"], [38, 41, 24, 10], [42, 54, 16, 8, "btn"]] },
  { id: "portfolio", name: "Portfolio grid", line: "A wall of your best work.", blocks: [[4, 4, 44, 28, "img"], [52, 4, 44, 18, "img"], [52, 26, 44, 34, "img"], [4, 36, 44, 24, "img"]] },
  { id: "catalogue", name: "Shop catalogue", line: "Categories, product grid and cart.", blocks: [[4, 4, 92, 8, "accent"], [4, 16, 21, 22, "img"], [28, 16, 21, 22, "img"], [52, 16, 21, 22, "img"], [76, 16, 20, 22, "img"], [4, 42, 21, 18, "img"], [28, 42, 21, 18, "img"], [52, 42, 21, 18, "img"], [76, 42, 20, 18, "img"]] },
  { id: "magazine", name: "Blog and articles", line: "Posts and guides that bring Google traffic.", blocks: [[4, 4, 60, 34, "img"], [68, 4, 28, 10], [68, 17, 28, 10], [68, 30, 28, 8], [4, 42, 28, 18], [36, 42, 28, 18], [68, 42, 28, 18]] },
  { id: "booking-led", name: "Booking-led", line: "Every page ends in Book now.", blocks: [[6, 4, 88, 16, "img"], [6, 24, 40, 30], [54, 24, 40, 30, "accent"], [36, 57, 28, 6, "btn"]] },
  { id: "locations", name: "Locations directory", line: "A page for every city or branch you serve.", blocks: [[4, 4, 92, 22, "img"], [4, 30, 28, 8], [36, 30, 28, 8], [68, 30, 28, 8], [4, 42, 28, 8], [36, 42, 28, 8], [68, 42, 28, 8], [4, 54, 28, 8, "accent"]] },
];

export const MOTION = [
  { id: "calm", name: "Calm", line: "Soft fades. Nothing distracts." },
  { id: "smooth", name: "Smooth", line: "Sections glide in as you scroll." },
  { id: "cinematic", name: "Cinematic", line: "Walk-in headlines, parallax photos, slow zooms." },
  { id: "crazy", name: "Crazy", line: "3D, floating cards, cursor effects, the full show." },
];

/* ---------- Taste ---------- */

export const SLIDERS = [
  { id: "density", left: "Minimal", right: "Rich" },
  { id: "energy", left: "Calm", right: "Bold" },
  { id: "era", left: "Classic", right: "Modern" },
  { id: "tone", left: "Light", right: "Dark" },
] as const;

export const VIBES = ["Premium", "Friendly", "Spiritual", "Bold", "Calm", "Luxury", "Playful", "Trustworthy", "Minimal", "Traditional", "Futuristic", "Warm", "Earthy", "Youthful", "Corporate", "Artistic"];

export const SWATCHES = ["#0b0b0e", "#ffffff", "#c8102e", "#ff9f1c", "#e3b55b", "#facc15", "#10b981", "#0f766e", "#2563eb", "#38bdf8", "#e11d48", "#f472b6", "#9a5b3c", "#57534e", "#14532d", "#1d4ed8"];

/* ---------- Features ---------- */

export type Feature = { id: string; name: string; ask?: string };

export const FEATURE_GROUPS: { name: string; items: Feature[] }[] = [
  { name: "Contact", items: [
    { id: "wa-float", name: "Floating WhatsApp button", ask: "WhatsApp number" },
    { id: "call-bar", name: "Tap-to-call bar on phones", ask: "Phone number" },
    { id: "contact-form", name: "Contact form" },
    { id: "booking", name: "Appointment booking" },
    { id: "live-chat", name: "Live chat" },
    { id: "email", name: "Email link", ask: "Email" },
  ] },
  { name: "Location", items: [
    { id: "map", name: "Google Map", ask: "Address or area" },
    { id: "directions", name: "Get directions button" },
    { id: "hours", name: "Opening hours" },
    { id: "branches", name: "Several locations" },
  ] },
  { name: "Social", items: [
    { id: "instagram", name: "Instagram", ask: "@handle" },
    { id: "facebook", name: "Facebook", ask: "Page link" },
    { id: "tiktok", name: "TikTok", ask: "@handle" },
    { id: "youtube", name: "YouTube", ask: "Channel link" },
    { id: "x", name: "X (Twitter)", ask: "@handle" },
    { id: "linkedin", name: "LinkedIn", ask: "Profile link" },
    { id: "pinterest", name: "Pinterest", ask: "Profile link" },
    { id: "ig-feed", name: "Instagram feed on the site" },
  ] },
  { name: "Trust", items: [
    { id: "reviews", name: "Real customer reviews" },
    { id: "google-reviews", name: "Google reviews widget" },
    { id: "gallery", name: "Photo gallery" },
    { id: "before-after", name: "Before and after" },
    { id: "faq", name: "FAQ" },
    { id: "team", name: "Meet the team" },
  ] },
  { name: "Sell", items: [
    { id: "payments", name: "Online payments" },
    { id: "prices", name: "Price list" },
    { id: "offers", name: "Offers and coupons" },
    { id: "shop", name: "Product shop" },
  ] },
  { name: "Grow", items: [
    { id: "seo", name: "Google SEO setup" },
    { id: "ai-search", name: "AI search (ChatGPT, Perplexity)" },
    { id: "analytics", name: "Visitor analytics" },
    { id: "newsletter", name: "Newsletter sign-up" },
    { id: "blog", name: "Blog" },
    { id: "languages", name: "More than one language", ask: "Which languages" },
    { id: "dark-toggle", name: "Dark mode switch" },
  ] },
];

export const ALL_FEATURES = FEATURE_GROUPS.flatMap((g) => g.items);

export const GOALS = ["Phone calls", "WhatsApp messages", "Bookings", "Online sales", "Walk-ins", "Enquiry forms", "Followers"];
export const PAGES = ["Home", "About", "Services", "A page per service", "Gallery", "Pricing", "Reviews", "Blog", "FAQ", "Locations", "Contact", "Booking"];

/* ---------- The order ---------- */

export type Order = {
  service: string;
  extras: string[];
  business: string;
  industry: string;
  city: string;
  customers: string;
  goals: string[];
  pages: string[];
  theme: string;
  backups: string[];
  hero: string;
  structure: string;
  motion: string;
  sliders: Record<string, number>;
  vibes: string[];
  love: string[];
  avoid: string[];
  references: string;
  dislikes: string;
  notes: string;
  features: string[];
  answers: Record<string, string>;
  logo: string;
  photos: string;
  domain: string;
  deadline: string;
  budget: string;
  name: string;
  phone: string;
};

export const EMPTY_ORDER: Order = {
  service: "", extras: [], business: "", industry: "", city: "", customers: "", goals: [], pages: ["Home", "About", "Services", "Contact"],
  theme: "", backups: [], hero: "", structure: "", motion: "cinematic",
  sliders: { density: 50, energy: 50, era: 50, tone: 50 }, vibes: [], love: [], avoid: [], references: "", dislikes: "", notes: "",
  features: ["wa-float", "call-bar", "map", "directions"], answers: {},
  logo: "", photos: "", domain: "", deadline: "", budget: "", name: "", phone: "",
};

const byId = <T extends { id: string }>(list: T[], id: string) => list.find((x) => x.id === id);

/** Anything from a link or old storage, made into a valid order: known ids only, short strings, right types. */
export function cleanOrder(x: unknown): Order {
  const r = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
  const str = (k: string, max = 300) => (typeof r[k] === "string" ? (r[k] as string).slice(0, max) : "");
  const oneOf = (k: string, ok: string[]) => (typeof r[k] === "string" && ok.includes(r[k] as string) ? (r[k] as string) : "");
  const list = (k: string, ok: string[], max = 50) => (Array.isArray(r[k]) ? [...new Set((r[k] as unknown[]).filter((v): v is string => typeof v === "string" && ok.includes(v)))].slice(0, max) : null);
  const ids = <T extends { id: string }>(l: T[]) => l.map((v) => v.id);
  const themeIds = THEMES.map((t) => t.id);
  const sl = (r.sliders && typeof r.sliders === "object" ? r.sliders : {}) as Record<string, unknown>;
  const ans = (r.answers && typeof r.answers === "object" ? r.answers : {}) as Record<string, unknown>;
  return {
    service: oneOf("service", ids(SERVICES)),
    extras: list("extras", ids(EXTRAS)) ?? [],
    business: str("business", 120), industry: str("industry", 160), city: str("city", 120), customers: str("customers", 200),
    goals: list("goals", GOALS) ?? [],
    pages: list("pages", PAGES) ?? EMPTY_ORDER.pages,
    theme: oneOf("theme", themeIds),
    backups: list("backups", themeIds, 3) ?? [],
    hero: oneOf("hero", ids(HEROES)),
    structure: oneOf("structure", ids(STRUCTURES)),
    motion: oneOf("motion", ids(MOTION)) || EMPTY_ORDER.motion,
    sliders: Object.fromEntries(SLIDERS.map((s) => [s.id, typeof sl[s.id] === "number" && sl[s.id] as number >= 0 && sl[s.id] as number <= 100 ? Math.round(sl[s.id] as number) : 50])),
    vibes: list("vibes", VIBES) ?? [],
    love: list("love", SWATCHES) ?? [],
    avoid: list("avoid", SWATCHES) ?? [],
    references: str("references", 500), dislikes: str("dislikes", 500), notes: str("notes", 2000),
    features: list("features", ALL_FEATURES.map((f) => f.id)) ?? EMPTY_ORDER.features,
    answers: Object.fromEntries(ALL_FEATURES.filter((f) => f.ask && typeof ans[f.id] === "string").map((f) => [f.id, (ans[f.id] as string).slice(0, 200)])),
    logo: str("logo", 80), photos: str("photos", 80), domain: str("domain", 120), deadline: str("deadline", 80), budget: str("budget", 80),
    name: str("name", 120), phone: str("phone", 40),
  };
}
const lean = (v: number, left: string, right: string) =>
  v < 40 ? `leans ${left} (${100 - v}%)` : v > 60 ? `leans ${right} (${v}%)` : "balanced";

/** The brief sent to WhatsApp, written to be pasted to Claude as a build prompt. */
export function buildPrompt(o: Order, link?: string): string {
  const svc = byId(SERVICES, o.service);
  const theme = THEMES.find((t) => t.id === o.theme);
  const hero = byId(HEROES, o.hero);
  const structure = byId(STRUCTURES, o.structure);
  const motion = byId(MOTION, o.motion);
  const extras = o.extras.map((id) => byId(EXTRAS, id)?.name).filter(Boolean);
  const backups = o.backups.map((id) => THEMES.find((t) => t.id === id)?.name).filter(Boolean);
  const features = o.features.map((id) => {
    const f = byId(ALL_FEATURES, id);
    if (!f) return null;
    const a = o.answers[id]?.trim();
    return `- ${f.name}${a ? `: ${a}` : ""}`;
  }).filter(Boolean);
  const lines = (label: string, value?: string | false | null) => (value && value.trim() ? `${label}: ${value.trim()}` : null);

  const out = [
    `NEW BUILD BRIEF (from ${OWNER.name}'s order form)`,
    "",
    "Build this exactly as described. Do not change the chosen theme, layout or features. Ask only if something below is missing.",
    "",
    "## Client",
    lines("Name", o.name),
    lines("Phone/WhatsApp", o.phone),
    "",
    "## What to build",
    `Service: ${svc?.name ?? "not chosen"}`,
    extras.length ? `Also: ${extras.join(", ")}` : null,
    "",
    "## Business",
    lines("Name", o.business),
    lines("What they do", o.industry),
    lines("City/area", o.city),
    lines("Customers", o.customers),
    o.goals.length ? `Main goal: ${o.goals.join(", ")}` : null,
    o.pages.length ? `Pages: ${o.pages.join(", ")}` : null,
    "",
    "## Look",
    theme
      ? `Theme: ${theme.name} - background ${theme.palette.bg}, surface ${theme.palette.surface}, text ${theme.palette.ink}, accent ${theme.palette.accent}, second accent ${theme.palette.accent2}; headings ${theme.type.display}, body ${theme.type.body}`
      : "Theme: not chosen, pick one that fits the taste below",
    backups.length ? `Also liked: ${backups.join(", ")}` : null,
    hero ? `Hero: ${hero.name} (${hero.line})` : null,
    structure ? `Structure: ${structure.name} (${structure.line})` : null,
    motion ? `Animation: ${motion.name} (${motion.line})` : null,
    "",
    "## Taste",
    ...SLIDERS.map((s) => `${s.left} vs ${s.right}: ${lean(o.sliders[s.id] ?? 50, s.left, s.right)}`),
    o.vibes.length ? `Feel: ${o.vibes.join(", ")}` : null,
    o.love.length ? `Colours they love: ${o.love.join(", ")}` : null,
    o.avoid.length ? `Colours to avoid: ${o.avoid.join(", ")}` : null,
    lines("Sites they like", o.references),
    lines("Dislikes", o.dislikes),
    lines("Notes", o.notes),
    "",
    "## Features",
    ...(features.length ? features : ["- none chosen"]),
    "",
    "## Assets and timing",
    lines("Logo", o.logo),
    lines("Photos", o.photos),
    lines("Domain", o.domain),
    lines("Deadline", o.deadline),
    lines("Budget", o.budget),
    "",
    link ? "## See it live" : null,
    link ? `Open the client's exact choices, with the live preview: ${link}` : null,
    link ? "" : null,
    "## Rules",
    "- Mobile first; check it at phone and desktop widths.",
    "- Real content only: no fake reviews, ratings or numbers.",
    "- Every button works: WhatsApp, call, map and social links open the right place.",
    "- Fonts are self-hosted (next/font or local files), never loaded from fonts.googleapis.com.",
    "- Analytics: no session replay or recording; nothing that tracks visitors before they agree.",
    "- Sign-up forms ask for age and refuse under-13s; newsletter emails carry an unsubscribe link and the business's postal address.",
    "- Paid subscriptions state the price, renewal and how to cancel right next to the pay button.",
    "- If users can upload images, add a takedown contact and tell the client to register a DMCA agent.",
  ];
  return out.filter((l) => l !== null).join("\n").replace(/\n{3,}/g, "\n\n");
}
