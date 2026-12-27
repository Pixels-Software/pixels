import { ImageResponse } from "next/og";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";

export const alt =
  "PIXELS TECH — Work Archive & Engineering Case Studies";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function WorkOpenGraphImage(): ImageResponse {
  const topProjects = FEATURED_PROJECTS.slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141614",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "2px solid #52773B",
          padding: "44px 52px",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255,255,255,0.2)",
            paddingBottom: "24px",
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
                width="28"
                height="28"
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
                color: "#C8C8C8",
              }}
            >
              PIXELS TECH // WORK ARCHIVE
            </span>
          </div>

          <span
            style={{
              fontSize: "15px",
              fontWeight: 800,
              letterSpacing: "0.16em",
              backgroundColor: "#52773B",
              color: "#FFFFFF",
              padding: "8px 18px",
            }}
          >
            {String(FEATURED_PROJECTS.length).padStart(2, "0")} CASE STUDIES
          </span>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            paddingTop: "12px",
            paddingBottom: "12px",
          }}
        >
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#69984B",
            }}
          >
            SELECTED PLATFORMS · SAAS · UI/UX · BRANDING
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "58px",
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            <span>BUILT TO EARN TRUST.</span>
            <span>ENGINEERED TO PERFORM.</span>
          </div>
        </div>

        {/* Bottom Architectural Index Strip */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
          }}
        >
          {topProjects.map((project, idx) => (
            <div
              key={project.id}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "#1E211E",
                border: "1px solid rgba(255,255,255,0.16)",
                padding: "16px 18px",
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: "#69984B",
                }}
              >
                0{idx + 1} {"//"} {project.year}
              </span>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  marginTop: "8px",
                }}
              >
                {project.title}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#C8C8C8",
                  marginTop: "4px",
                }}
              >
                {project.metrics[0]?.value ?? project.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
