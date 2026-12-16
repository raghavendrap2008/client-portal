// Run: node --experimental-strip-types src/lib/studio.check.ts
import assert from "node:assert";
import { buildPrompt, cleanOrder, EMPTY_ORDER, THEMES, waLink } from "./studio.ts";

assert.equal(THEMES.length, 180);
assert.equal(new Set(THEMES.map((t) => t.id)).size, 180, "theme ids are unique");
const p = buildPrompt({ ...EMPTY_ORDER, service: "booking-site", theme: THEMES[0].id, business: "Ravi Salon", features: ["wa-float", "instagram"], answers: { instagram: "@ravisalon" } });
assert.match(p, /Service: Booking website/);
assert.match(p, /Theme: Midnight Gold Editorial - background #0b0b0e/);
assert.match(p, /- Instagram: @ravisalon/);
assert.doesNotMatch(p, /\n\n\n/);
assert.ok(waLink(p).startsWith("https://wa.me/919845451199?text="));

// Orders from links are untrusted: garbage becomes a valid empty order, good values survive.
assert.deepEqual(cleanOrder(null), { ...EMPTY_ORDER });
assert.deepEqual(cleanOrder("<script>"), { ...EMPTY_ORDER });
const bad = cleanOrder({ service: "hack", theme: "nope", features: "wa-float", extras: [1, "seo", "seo", "x"], sliders: { density: 900, tone: 20 }, business: "x".repeat(999), answers: { instagram: 5, map: "MG Road" } });
assert.equal(bad.service, ""); assert.equal(bad.theme, "");
assert.deepEqual(bad.features, EMPTY_ORDER.features);
assert.deepEqual(bad.extras, ["seo"]);
assert.deepEqual(bad.sliders, { density: 50, energy: 50, era: 50, tone: 20 });
assert.equal(bad.business.length, 120);
assert.deepEqual(bad.answers, { map: "MG Road" });
const good = { ...EMPTY_ORDER, service: "store", theme: THEMES[5].id, backups: [THEMES[1].id], vibes: ["Calm"], love: ["#ffffff"], answers: { instagram: "@a" }, features: ["instagram"] };
assert.deepEqual(cleanOrder(JSON.parse(JSON.stringify(good))), good);
assert.match(buildPrompt(good, "https://x.test/start#b=abc"), /## See it live\nOpen the client's exact choices, with the live preview: https:\/\/x.test\/start#b=abc/);
assert.match(p, /Fonts are self-hosted/);
console.log("ok", p.length, "chars");

// WhatsApp goes straight to the chat on each kind of device
import { waTarget } from "./wa.ts";
{
  const wa = "https://wa.me/919845451199?text=Hi%20there";
  assert.match(waTarget(wa, "Mozilla/5.0 (Linux; Android 14) Mobile")!.href, /^intent:\/\/send\?phone=919845451199&text=Hi%20there#Intent;scheme=whatsapp;package=com\.whatsapp;S\.browser_fallback_url=https%3A%2F%2Fwa\.me/);
  assert.equal(waTarget(wa, "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)")!.href, wa);
  assert.deepEqual(waTarget(wa, "Mozilla/5.0 (Windows NT 10.0)"), { href: "https://web.whatsapp.com/send?phone=919845451199&text=Hi%20there", here: false });
  assert.equal(waTarget("https://example.com/x", "Android"), null);
}
