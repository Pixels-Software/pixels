import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/utils/seo";

export const alt =
  "PIXELS — Building With Precision. Delivering With Confidence.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

function PixelsMark({
  size: px = 44,
  fill = "#FFFFFF",
}: {
  readonly size?: number;
  readonly fill?: string;
}) {
  return (
    <svg
      width={px}
      height={px}
      viewBox="240 240 544 544"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="362.4,260.4 743.2,260.4 586.8,416.8 416.8,416.8 416.8,586.8 260.4,743.2 260.4,362.4"
        fill={fill}
      />
      <polygon
        points="661.6,763.6 280.8,763.6 437.2,607.2 607.2,607.2 607.2,437.2 763.6,280.8 763.6,661.6"
        fill={fill}
      />
    </svg>
  );
}

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#F4F4F2",
          color: "#141614",
          fontFamily: "sans-serif",
          border: "2px solid #141614",
          backgroundImage:
            "linear-gradient(to right, rgba(20,22,20,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,22,20,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      >
        {/* Top Architectural Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "22px 44px",
            borderBottom: "1.5px solid #141614",
            backgroundColor: "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                backgroundColor: "#52773B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PixelsMark size={32} fill="#FFFFFF" />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 900,
                  letterSpacing: "0.14em",
                  color: "#141614",
                  lineHeight: 1.05,
                }}
              >
                PIXELS
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "#52773B",
                }}
              >
                DIGITAL ENGINEERING STUDIO
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#141614",
              color: "#FFFFFF",
              padding: "10px 18px",
              fontSize: "14px",
              fontWeight: 800,
              letterSpacing: "0.14em",
            }}
          >
            <span>SYS // 100/100 CWV</span>
          </div>
        </div>

        {/* Main Split Body */}
        <div style={{ display: "flex", flex: 1, width: "100%" }}>
          {/* Left 60% */}
          <div
            style={{
              width: "60%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "36px 48px",
              borderRight: "1.5px solid #141614",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: "3px",
                  backgroundColor: "#52773B",
                }}
              />
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  color: "#52773B",
                }}
              >
                WEB · SAAS · E-COMMERCE · UI/UX
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "62px",
                fontWeight: 900,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                color: "#141614",
              }}
            >
              <span>BUILDING WITH</span>
              <span>PRECISION.</span>
              <span style={{ color: "#52773B", marginTop: "6px" }}>
                PIXELS STUDIO.
              </span>
            </div>

            <span
              style={{
                marginTop: "22px",
                fontSize: "18px",
                fontWeight: 600,
                color: "#4A4A46",
                letterSpacing: "0.02em",
              }}
            >
              Custom-engineered platforms built for speed, conversion &amp; scale.
            </span>
          </div>

          {/* Right 40% Brand Green Block (#FFFFFF strict contrast) */}
          <div
            style={{
              width: "40%",
              backgroundColor: "#52773B",
              color: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "36px 40px",
              position: "relative",
            }}
          >
            {/* Subtle Oversized Geometric Watermark */}
            <div
              style={{
                position: "absolute",
                right: "-36px",
                top: "52px",
                opacity: 0.14,
                display: "flex",
              }}
            >
              <PixelsMark size={270} fill="#FFFFFF" />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  color: "#FFFFFF",
                }}
              >
                STUDIO TELEMETRY
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255,255,255,0.55)",
                  padding: "4px 10px",
                }}
              >
                2026
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "52px",
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.0,
                  }}
                >
                  7+
                </span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#FFFFFF",
                    marginTop: "4px",
                  }}
                >
                  PROJECTS LAUNCHED
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "24px",
                  borderTop: "1px solid rgba(255,255,255,0.45)",
                  paddingTop: "16px",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "26px", fontWeight: 900, color: "#FFFFFF" }}>
                    3+ YRS
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.14em", color: "#FFFFFF" }}>
                    EXPERIENCE
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "26px", fontWeight: 900, color: "#FFFFFF" }}>
                    100%
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.14em", color: "#FFFFFF" }}>
                    IN-HOUSE
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "#FFFFFF",
                borderTop: "1px solid rgba(255,255,255,0.45)",
                paddingTop: "14px",
              }}
            >
              <span>NEXT.JS</span>
              <span>•</span>
              <span>30–90 DAY WARRANTY</span>
            </div>
          </div>
        </div>

        {/* Bottom Dark Footer Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 44px",
            backgroundColor: "#141614",
            color: "#FFFFFF",
            fontSize: "14px",
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          <span>{SITE_CONFIG.email}</span>
          <span>
            {SITE_CONFIG.phones[0]}  //  {SITE_CONFIG.phones[1]}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
