import { ImageResponse } from "next/og";

export const alt = "KMegle — Talk to your campus.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #FAF8F6 0%, #F3EEFF 55%, #FCE7F3 100%)",
          color: "#18181B",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 22,
              background: "#FFFFFF",
              border: "2px solid #18181B",
            }}
          >
            <div
              style={{
                width: 28,
                height: 36,
                borderRadius: 14,
                background: "#B197FC",
                marginRight: -10,
              }}
            />
            <div
              style={{
                width: 28,
                height: 36,
                borderRadius: 14,
                background: "#18181B",
              }}
            />
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.5 }}>
            KMegle
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              letterSpacing: -2.5,
              lineHeight: 1.05,
            }}
          >
            TALK TO YOUR CAMPUS.
          </div>
          <div style={{ fontSize: 30, color: "#52525B", fontWeight: 500 }}>
            Meet fellow IIIT Kottayam students. One conversation at a time.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <div
            style={{
              padding: "14px 28px",
              borderRadius: 999,
              background: "#18181B",
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            College verified
          </div>
          <div
            style={{
              padding: "14px 28px",
              borderRadius: 999,
              background: "#FFFFFF",
              border: "2px solid #18181B",
              color: "#18181B",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Anonymous conversations
          </div>
        </div>
      </div>
    ),
    size,
  );
}
