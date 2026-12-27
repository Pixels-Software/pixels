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
          color: "#141614",
          fontFamily: "sans-serif",
          border: "2px solid #141614",
          padding: "48px 54px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1.5px solid #141614",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                backgroundColor: "#52773B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="30"
                height="30"
                viewBox="240 240 544 544"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polygon
                  points="362.4,260.4 743.2,260.4 586.8,416.8 416.8,416.8 416.8,586.8 260.4,743.2 260.4,362.4"
                  fill="#FFFFFF"
                />
                <polygon
                  points="661.6,763.6 280.8,763.6 437.2,607.2 607.2,607.2 607.2,437.2 763.6,280.8 763.6,661.6"
                  fill="#FFFFFF"
                />
              </svg>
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
              backgroundColor: "#52773B",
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
              color: "#52773B",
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
            borderTop: "1.5px solid #141614",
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
