import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import {
  HILLS_FAR,
  HILLS_NEAR,
  TEMPLE_AMALAKA,
  TEMPLE_BODY,
  TEMPLE_KALASH,
  TEMPLE_MANDAPA,
  TEMPLE_PANCHSHUL,
} from "@/components/art/paths";
import { siteConfig } from "@/data/siteConfig";

// Open Graph images for WhatsApp link previews. Generated at build time.
// Text must stay within basic Latin (the bundled font subsets): avoid ₹ and ≈ here.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

async function font(file: string) {
  return readFile(join(process.cwd(), "src/assets/fonts", file));
}

export async function renderOg({ title, subtitle, kicker }: { title: string; subtitle?: string; kicker?: string }) {
  const [tiro, mukta500, mukta700] = await Promise.all([
    font("tiro-devanagari-hindi-latin-400-normal.woff"),
    font("mukta-latin-500-normal.woff"),
    font("mukta-latin-700-normal.woff"),
  ]);
  const titleSize = title.length > 46 ? 58 : title.length > 30 ? 66 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0F172A",
          fontFamily: "Mukta",
        }}
      >
        <svg
          width="1200"
          height="300"
          viewBox="0 0 1440 360"
          style={{ position: "absolute", left: 0, bottom: 0 }}
        >
          <path d={HILLS_FAR} fill="#1B2A47" />
          <g transform="translate(1060 40) scale(1)">
            <path d={TEMPLE_MANDAPA} fill="#0B1324" />
            <path d={TEMPLE_BODY} fill="#0B1324" />
            <ellipse cx={TEMPLE_AMALAKA.cx} cy={TEMPLE_AMALAKA.cy} rx={TEMPLE_AMALAKA.rx} ry={TEMPLE_AMALAKA.ry} fill="#0B1324" />
            <path d={TEMPLE_KALASH} fill="#0B1324" />
            <path d={TEMPLE_PANCHSHUL} stroke="#0B1324" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          </g>
          <path d={HILLS_NEAR} fill="#142039" />
          <path
            d="M-10 330 C200 322 420 300 620 268 C800 238 940 170 1020 120 C1080 86 1120 66 1180 46"
            stroke="#D97706"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="1 16"
            fill="none"
          />
          <circle cx="1180" cy="46" r="14" fill="none" stroke="#D97706" strokeWidth="4" />
          <circle cx="1180" cy="46" r="5" fill="#D97706" />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", width: 16, height: 16, borderRadius: 16, background: "#D97706" }} />
            <div style={{ display: "flex", fontFamily: "Tiro", fontSize: 34, color: "#FFFFFF" }}>{siteConfig.brandName}</div>
          </div>
          {kicker ? (
            <div style={{ display: "flex", marginTop: 46, fontSize: 28, fontWeight: 700, color: "#FBBF24" }}>{kicker}</div>
          ) : (
            <div style={{ display: "flex", marginTop: 46 }} />
          )}
          <div
            style={{
              display: "flex",
              marginTop: 10,
              fontFamily: "Tiro",
              fontSize: titleSize,
              lineHeight: 1.08,
              color: "#FFFFFF",
              maxWidth: 900,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", marginTop: 18, fontSize: 30, fontWeight: 500, color: "#CBD5E1", maxWidth: 860 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        {siteConfig.mode === "prototype" ? (
          <div
            style={{
              display: "flex",
              position: "absolute",
              right: 40,
              bottom: 24,
              fontSize: 20,
              fontWeight: 500,
              color: "#94A3B8",
            }}
          >
            Prototype preview
          </div>
        ) : null}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Tiro", data: tiro, weight: 400, style: "normal" },
        { name: "Mukta", data: mukta500, weight: 500, style: "normal" },
        { name: "Mukta", data: mukta700, weight: 700, style: "normal" },
      ],
    },
  );
}
