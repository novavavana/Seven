import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(160deg, #1B3A8F 0%, #0D2565 48%, #070A15 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                backgroundColor: "#1D57FE",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              7
            </div>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 800,
                letterSpacing: "0.2em",
                color: "#FFFFFF",
              }}
            >
              SEVEN
            </span>
          </div>
          <span
            style={{
              fontSize: "15px",
              letterSpacing: "0.12em",
              color: "#CFE0FF",
              textTransform: "uppercase",
            }}
          >
            Portfolio-Backed Credit
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "68px",
              lineHeight: 1.05,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            Your wealth. Your way.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#C6D4E6",
              maxWidth: "860px",
            }}
          >
            Access credit against eligible investments without having to sell
            your holdings.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#93B4FF",
          }}
        >
          <span>Product Under Development</span>
          <span>Waitlist Open</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
