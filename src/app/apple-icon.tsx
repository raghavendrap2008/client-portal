import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The R mark, for phone home screens. */
export default async function AppleIcon() {
  const serif = await readFile(join(process.cwd(), "src/app/_og/fraunces-600.ttf"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1a1714", color: "#faf7f2", fontFamily: "Fraunces", fontSize: 112 }}>R</div>,
    { ...size, fonts: [{ name: "Fraunces", data: serif, style: "normal", weight: 600 }] },
  );
}
