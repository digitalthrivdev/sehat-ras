import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Natural Detox Juice — Sehat Ras | Cleanse & revitalize naturally";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function NaturalDetoxOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #1a3d24 0%, #2F6B3A 45%, #4A7C59 100%)",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(164,214,94,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -120,
            left: -80,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(107,191,89,0.35) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -40,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(164,214,94,0.2) 0%, transparent 70%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "56px 72px",
            gap: 0,
            flex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.18)",
                border: "2px solid rgba(255,255,255,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 800,
                color: "white",
              }}
            >
              SR
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: "white", letterSpacing: "0.08em" }}>
                SEHAT RAS
              </span>
              <span style={{ fontSize: 13, color: "#A4D65E" }}>सेहत का रस</span>
            </div>
          </div>

          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#A4D65E",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              marginBottom: 14,
            }}
          >
            Detox specialist
          </div>

          <div
            style={{
              fontSize: 58,
              fontWeight: 900,
              color: "white",
              lineHeight: 1.08,
              maxWidth: 720,
              marginBottom: 20,
            }}
          >
            Natural Detox{" "}
            <span style={{ color: "#A4D65E" }}>Juice</span>
          </div>

          <div
            style={{
              fontSize: 22,
              color: "rgba(255,255,255,0.82)",
              maxWidth: 640,
              lineHeight: 1.45,
              marginBottom: 28,
            }}
          >
            Leafy greens, cucumber & lemon — flush toxins and restore your natural glow.
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["100% natural", "Order online", "India"].map((label) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(164,214,94,0.45)",
                  borderRadius: 999,
                  padding: "8px 20px",
                  fontSize: 17,
                  color: "#E8F5E0",
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 56,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            fontSize: 72,
            opacity: 0.95,
          }}
        >
          <span>🌿</span>
          <span>🥒</span>
          <span>🍋</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
