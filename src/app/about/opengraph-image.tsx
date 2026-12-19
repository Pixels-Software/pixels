import { ImageResponse } from "next/og";

export const alt =
  "About PIXELS TECH — Built on Trust, Transparency & Precision Engineering";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function AboutOpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F4F2",
          color: "#1C1C1C",
          fontFamily: "sans-serif",
          border: "2px solid #1C1C1C",
          padding: "48px 54px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #1C1C1C",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                backgroundColor: "#69984b",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
              }}
            >
              P
            </div>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 800,
                letterSpacing: "0.2em",
              }}
            >
              ABOUT PIXELS TECH
            </span>
          </div>

          <span
            style={{
              fontSize: "14px",
              fontWeight: 800,
              letterSpacing: "0.16em",
              backgroundColor: "#1C1C1C",
              color: "#FFFFFF",
              padding: "8px 16px",
            }}
          >
            TRUST-FIRST ENGINEERING
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#69984b",
            }}
          >
            OUR PHILOSOPHY &amp; PARTNERSHIP MODEL
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "54px",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
            }}
          >
            <span>WE DIDN&apos;T START PIXELS</span>
            <span>TO BE ANOTHER AGENCY.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            borderTop: "1px solid #1C1C1C",
            paddingTop: "22px",
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "0.14em",
          }}
        >
          <span>01 // PRECISION SYSTEMS</span>
          <span>·</span>
          <span>02 // ZERO HANDOFFS</span>
          <span>·</span>
          <span>03 // BUILT TO LAST</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
