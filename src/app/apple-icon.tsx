import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The flourish R mark, bronze on cream, for phone home screens. */
export default async function AppleIcon() {
  const script = await readFile(join(process.cwd(), "src/app/_og/monsieur-la-doulaise.ttf"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#faf7f2", color: "#8f612d", fontFamily: "Script", fontSize: 116, paddingTop: "16px" }}>R</div>,
    { ...size, fonts: [{ name: "Script", data: script, style: "normal", weight: 400 }] },
  );
}
