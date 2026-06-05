import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Basel — Full Stack Product Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(
  family: string,
  weight: number
): Promise<ArrayBuffer> {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&display=swap`;
  const css = await fetch(cssUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    },
  }).then((res) => res.text());

  const match = css.match(/src:\s*url\((https:\/\/[^)]+)\)\s*format\('(?:woff2|truetype)'\)/);
  if (!match) throw new Error(`Font URL not found for ${family} ${weight}`);

  return fetch(match[1]).then((res) => res.arrayBuffer());
}

export default async function Image() {
  const [cormorant600, cormorant400, inter400, inter500] = await Promise.all([
    loadFont("Cormorant+Garamond", 600),
    loadFont("Cormorant+Garamond", 400),
    loadFont("Inter", 400),
    loadFont("Inter", 500),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(180deg, #f8f6f2 0%, #f4f1ec 55%, #f2eee8 100%)",
          color: "#1f1e1d",
          position: "relative",
        }}
      >
        {/* subtle paper grain via radial accent */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -200,
            width: 600,
            height: 600,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(80,95,132,0.18) 0%, rgba(80,95,132,0) 70%)",
            display: "flex",
          }}
        />

        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "Inter",
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#6a665f",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: "#505f84",
                display: "flex",
              }}
            />
            <span>Basel</span>
          </div>
          <span>Portfolio · 2026</span>
        </div>

        {/* Center block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: "Cormorant",
              fontWeight: 600,
              fontSize: 132,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: "#1f1e1d",
              display: "flex",
            }}
          >
            Full Stack
          </div>
          <div
            style={{
              fontFamily: "Cormorant",
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: 132,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: "#505f84",
              display: "flex",
            }}
          >
            Product Engineer
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid #d6d0c7",
            paddingTop: 28,
          }}
        >
          <div
            style={{
              fontFamily: "Inter",
              fontSize: 26,
              fontWeight: 400,
              color: "#1f1e1d",
              maxWidth: 720,
              lineHeight: 1.35,
              display: "flex",
            }}
          >
            Building end-to-end web, AI, and mobile systems with a taste for
            editorial detail.
          </div>
          <div
            style={{
              fontFamily: "Inter",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#6a665f",
              display: "flex",
            }}
          >
            basel.dev →
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: cormorant600, weight: 600, style: "normal" },
        { name: "Cormorant", data: cormorant400, weight: 400, style: "italic" },
        { name: "Inter", data: inter400, weight: 400, style: "normal" },
        { name: "Inter", data: inter500, weight: 500, style: "normal" },
      ],
    }
  );
}
