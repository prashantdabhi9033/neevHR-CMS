import { ImageResponse } from "next/og";
import { BRAND, WORDMARK_RATIO, wordmarkSvg } from "@/lib/brand";
import { svgDataUri } from "@/lib/brand-uri";

// One Open Graph / X card design for the whole site. /og.png is the default;
// /og/<key>.png gives pricing, calculators, glossary and blog their own card
// (audit SEO-09). Text only: the built-in font has no rupee sign.
export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage({
  eyebrow,
  title,
  sub,
}: {
  eyebrow?: string;
  title: string;
  sub: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: `linear-gradient(135deg, ${BRAND.night} 0%, ${BRAND.blue} 55%, ${BRAND.pebble} 100%)`,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={svgDataUri(wordmarkSvg("#FFFFFF"))}
            height={64}
            width={Math.round(64 * WORDMARK_RATIO)}
            alt="NeevHR"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {eyebrow && (
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: BRAND.orange,
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              fontSize: title.length > 40 ? 60 : 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.35, color: BRAND.mist, maxWidth: 960 }}>
            {sub}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#E7E6F8" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: BRAND.orange }} />
          HR built on a stronger foundation · www.neevhr.com
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
