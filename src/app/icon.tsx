import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The R mark, for browser tabs. */
export default async function Icon() {
  const serif = await readFile(join(process.cwd(), "src/app/_og/fraunces-600.ttf"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1a1714", color: "#faf7f2", borderRadius: 16, fontFamily: "Fraunces", fontSize: 42 }}>R</div>,
    { ...size, fonts: [{ name: "Fraunces", data: serif, style: "normal", weight: 600 }] },
  );
}
