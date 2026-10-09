import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { color } from "@ledgerline/tokens";
import { ImageResponse } from "next/og";
import { landing } from "@/content/landing";

export const alt = landing.hero.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MOTIF = [520, 390, 260, 130];

export default async function OpengraphImage() {
  // Static Space Grotesk 600 (OFL), committed because next/og needs raw font bytes.
  const font = await readFile(join(process.cwd(), "assets/fonts/SpaceGrotesk-SemiBold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: color.ink,
          fontFamily: "Space Grotesk",
          position: "relative",
        }}
      >
        {/* Funnel motif: the brand mark at scale, bleeding off the right edge. */}
        <div style={{ position: "absolute", right: -60, top: 150, display: "flex", flexDirection: "column", gap: 26, alignItems: "flex-end" }}>
          {MOTIF.map((width, i) => (
            <div
              key={width}
              style={{
                width,
                height: 34,
                borderRadius: 6,
                background: i === MOTIF.length - 1 ? color.signal : color.ink2,
                marginRight: (MOTIF[0]! - width) / 2,
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="48" height="44" viewBox="0 0 24 22">
            {[24, 18, 12, 6].map((w, i) => (
              <rect key={w} x={(24 - w) / 2} y={i * 6} width={w} height={4} rx={1} fill={i === 3 ? color.signal : color.paper} />
            ))}
          </svg>
          <div style={{ fontSize: 40, color: color.paper, letterSpacing: "-0.02em" }}>{landing.common.brand}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 820 }}>
          <div style={{ fontSize: 76, lineHeight: 1.04, color: color.paper, letterSpacing: "-0.03em" }}>{landing.hero.title}</div>
          <div style={{ fontSize: 30, color: color.mist }}>{landing.footer.tagline}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Space Grotesk", data: font, weight: 600, style: "normal" }],
    },
  );
}
