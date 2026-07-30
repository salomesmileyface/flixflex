import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/content";

export const alt = `${site.name} – Umzug & Möbelmontage im Siegerland`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Lokale Datei als Data-URL einbetten – ImageResponse kann nicht auf /public zugreifen.
  const logoData = await readFile(join(process.cwd(), "public/logo.png"), "base64");
  const logoSrc = `data:image/png;base64,${logoData}`;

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
          background:
            "radial-gradient(120% 120% at 50% 120%, #2a1e05 0%, #12100c 45%, #0a0b0e 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Kopf: Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" height={88} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#f6f5f3", fontSize: "34px", fontWeight: 800 }}>
              {site.name}
            </span>
            <span
              style={{
                color: "#e8b923",
                fontSize: "16px",
                letterSpacing: "3px",
                textTransform: "uppercase",
              }}
            >
              {site.slogan}
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              color: "#e8b923",
              fontSize: "22px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "18px",
            }}
          >
            Umzugs- & Montageservice im Siegerland
          </span>
          <span
            style={{
              color: "#f6f5f3",
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.02,
              textTransform: "uppercase",
            }}
          >
            Umzug & Möbelmontage
          </span>
          <span
            style={{
              color: "#f4c518",
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.02,
              textTransform: "uppercase",
            }}
          >
            im Siegerland
          </span>
        </div>

        {/* Fuß */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ color: "#a6abb8", fontSize: "26px" }}>
            Siegen · Netphen · Kreuztal · Olpe · Wilnsdorf
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: "#f4c518",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f4c518"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m5 12 4.5 4.5L19 7" />
            </svg>
            Festpreis
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
