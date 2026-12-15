import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { COMPANY } from "@/content/company";
import { HERO } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${COMPANY.shortName}: ${HERO.muted} ${HERO.strong}`;

// Local assets don't depend on the request: read once, at module scope.
// Literal paths keep the file tracing to these two files.
const [wordmarkBytes, paintingBytes] = await Promise.all([
  readFile(join(process.cwd(), "public/img/wordmark.svg")),
  readFile(join(process.cwd(), "src/assets/og/painting.jpg")),
]);
const wordmark = `data:image/svg+xml;base64,${wordmarkBytes.toString("base64")}`;
const painting = `data:image/jpeg;base64,${paintingBytes.toString("base64")}`;

/** The share card: the wordmark, the two-tone hero headline, and the sky painting as a band. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "52px 64px 0" }}>
          <img src={wordmark} width={224} height={40} alt="" />
          <div style={{ fontSize: 22, color: "#7d7c78" }}>{new URL(COMPANY.url).host.replace(/^www\./, "")}</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "58px 64px 0",
            fontSize: 60,
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
          }}
        >
          <div style={{ color: "#7d7c78" }}>{HERO.muted}</div>
          <div style={{ color: "#26251e" }}>{HERO.strong}</div>
        </div>
        <div style={{ display: "flex", marginTop: "auto", height: 220 }}>
          <img src={painting} width={1200} height={220} style={{ objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
