import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sehat Ras – Sehat ka Ras | Natural Health Juices";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #1e4a27 0%, #2F6B3A 55%, #4a9e50 100%)",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Dot pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(164,214,94,0.15) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Left glow */}
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(107,191,89,0.3) 0%, transparent 70%)",
          }}
        />

        {/* Right glow */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(164,214,94,0.2) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 80px",
            gap: 0,
          }}
        >
          {/* Logo row */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                border: "2px solid rgba(255,255,255,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 800,
                color: "white",
              }}
            >
              SR
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "0.1em",
                }}
              >
                SEHAT RAS
              </span>
              <span style={{ fontSize: 14, color: "#A4D65E" }}>सेहत का रस</span>
            </div>
          </div>

          {/* Headline */}
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: "white",
              lineHeight: 1.1,
              maxWidth: 700,
              marginBottom: 24,
            }}
          >
            Nourish Your Body,{" "}
            <span style={{ color: "#A4D65E" }}>Elevate Your Life</span>
          </div>

          {/* Subtext */}
          <div
            style={{
              fontSize: 24,
              color: "rgba(255,255,255,0.75)",
              maxWidth: 600,
              lineHeight: 1.5,
              marginBottom: 40,
            }}
          >
            100% Natural • Fat Loss • Detox • Glow • Hydration
          </div>

          {/* Badges */}
          <div style={{ display: "flex", gap: 12 }}>
            {["Alkaline Water", "Fat Loss Ras", "Beauty Care Juice"].map((p) => (
              <div
                key={p}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(164,214,94,0.4)",
                  borderRadius: 50,
                  padding: "10px 22px",
                  fontSize: 18,
                  color: "#A4D65E",
                  fontWeight: 600,
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* Right side emojis */}
        <div
          style={{
            position: "absolute",
            right: 80,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            fontSize: 80,
          }}
        >
          <span>🥤</span>
          <span>🌿</span>
          <span>🍋</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
