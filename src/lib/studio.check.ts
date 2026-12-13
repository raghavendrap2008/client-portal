// Run: node --experimental-strip-types src/lib/studio.check.ts
import assert from "node:assert";
import { buildPrompt, EMPTY_ORDER, THEMES, waLink } from "./studio.ts";

assert.equal(THEMES.length, 180);
assert.equal(new Set(THEMES.map((t) => t.id)).size, 180, "theme ids are unique");
const p = buildPrompt({ ...EMPTY_ORDER, service: "booking-site", theme: THEMES[0].id, business: "Ravi Salon", features: ["wa-float", "instagram"], answers: { instagram: "@ravisalon" } });
assert.match(p, /Service: Booking website/);
assert.match(p, /Theme: Midnight Gold Editorial - background #0b0b0e/);
assert.match(p, /- Instagram: @ravisalon/);
assert.doesNotMatch(p, /\n\n\n/);
assert.ok(waLink(p).startsWith("https://wa.me/919845451199?text="));
console.log("ok", p.length, "chars");
