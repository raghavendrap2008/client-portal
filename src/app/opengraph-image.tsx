import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OWNER, THEMES } from "@/lib/studio";

export const alt = `${OWNER.name}: premium websites, built to your taste`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (f: string) => readFile(join(process.cwd(), "src/app/_og", f));
const LOOKS = ["midnight-gold-luxe", "linen-terracotta-editorial", "emerald-night-modern"].map((id) => THEMES.find((t) => t.id === id)!.palette);

/** The card WhatsApp, Facebook and X show when the studio link is shared. */
export default async function Image() {
  const [serif, serifItalic, sans] = await Promise.all([font("fraunces-600.ttf"), font("fraunces-600-italic.ttf"), font("geist-500.ttf")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#faf7f2", color: "#1a1714", fontFamily: "Geist", padding: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 690 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30 }}>
            <div style={{ width: 60, height: 60, borderRadius: 18, background: "#1a1714", color: "#faf7f2", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Fraunces", fontSize: 36 }}>R</div>
            {OWNER.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Fraunces", fontSize: 76, lineHeight: 1.02, letterSpacing: -2 }}>
            <span>Websites that make people</span>
            <span style={{ display: "flex", gap: 18 }}><span style={{ fontStyle: "italic", color: "#9c6b34" }}>pick up</span> the phone.</span>
          </div>
          <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#6b6258" }}>
            <span>180 designs</span><span>·</span><span>Brief on WhatsApp</span><span>·</span><span>{OWNER.phoneShown}</span>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", flex: 1 }}>
          {LOOKS.map((p, i) => (
            <div key={p.name} style={{ position: "absolute", left: 10 + i * 40, top: 40 + i * 120, width: 310, height: 220, borderRadius: 22, background: p.bg, color: p.ink, display: "flex", flexDirection: "column", padding: 24, gap: 12, boxShadow: "0 30px 60px -24px rgba(28,25,23,.45)", border: "1px solid rgba(28,25,23,.08)" }}>
              <div style={{ display: "flex", gap: 8 }}>{[0, 1, 2].map((d) => <div key={d} style={{ width: 10, height: 10, borderRadius: 5, background: p.ink, opacity: 0.25 }} />)}</div>
              <div style={{ display: "flex", fontFamily: "Fraunces", fontSize: 30, lineHeight: 1.05 }}>{["Aurum Spa", "Terra Cafe", "Sai Healing"][i]}</div>
              <div style={{ display: "flex", width: 180, height: 8, borderRadius: 4, background: p.ink, opacity: 0.3 }} />
              <div style={{ display: "flex", width: 120, height: 8, borderRadius: 4, background: p.ink, opacity: 0.3 }} />
              <div style={{ display: "flex", marginTop: "auto", width: 110, height: 34, borderRadius: 17, background: p.accent }} />
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: serif, style: "normal", weight: 600 },
        { name: "Fraunces", data: serifItalic, style: "italic", weight: 600 },
        { name: "Geist", data: sans, style: "normal", weight: 500 },
      ],
    },
  );
}
