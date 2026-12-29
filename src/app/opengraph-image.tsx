import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "nyuk.hub — Software a medida, automatización e IA para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadLogoDataUrl(): Promise<string | null> {
  try {
    const logoPath = path.join(
      process.cwd(),
      "public",
      "images",
      "nyuk-hub-logo.png"
    );
    const buf = await readFile(logoPath);
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const logoSrc = await loadLogoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0d0708 0%, #1d090b 45%, #8f1417 100%)",
          color: "#fffdf8",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            {logoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoSrc}
                alt="nyuk.hub"
                width={56}
                height={56}
                style={{ borderRadius: "12px" }}
              />
            ) : null}
            <span
              style={{
                fontSize: "38px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#fffdf8",
              }}
            >
              nyuk
              <span style={{ color: "#e53935" }}>.</span>
              hub
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,253,248,0.28)",
              backgroundColor: "rgba(0,0,0,0.28)",
              fontSize: "18px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#fde5df",
            }}
          >
            Agencia Tecnológica · LATAM
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#fffdf8",
            }}
          >
            Software a medida, automatización e IA para empresas.
          </div>
          <div
            style={{
              fontSize: "26px",
              fontWeight: 400,
              lineHeight: 1.38,
              color: "#fde5df",
            }}
          >
            Plataformas web · Apps móviles · Cloud &amp; APIs · UX/UI ·
            Consultoría
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,253,248,0.22)",
            fontSize: "20px",
            color: "#fde5df",
          }}
        >
          <span>nyuk-hub.amplify.app</span>
          <span style={{ fontWeight: 700, color: "#fffdf8" }}>
            Agenda una llamada de 30 min →
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
