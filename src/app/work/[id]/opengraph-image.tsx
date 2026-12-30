import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";

export const runtime = "nodejs";
export const dynamicParams = false;

export const alt = "PIXELS TECH — Case Study";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams(): Array<{ id: string }> {
  return FEATURED_PROJECTS.map((project) => ({ id: project.id }));
}

export interface WorkOgImageProps {
  readonly params: Promise<{ id: string }>;
}

export default async function WorkDetailOpenGraphImage({
  params,
}: WorkOgImageProps): Promise<Response> {
  const { id } = await params;
  const project = FEATURED_PROJECTS.find((item) => item.id === id);

  if (!project) {
    return new Response("Not Found", {
      status: 404,
      headers: { "Cache-Control": "public, max-age=60" },
    });
  }

  let projectDataUri: string | null = null;

  try {
    const relativePath = project.imageSrc.replace(/^\/+/, "");
    const filePath = path.join(process.cwd(), "public", relativePath);
    const rawBuffer = await fs.readFile(filePath);
    const pngBuffer = await sharp(rawBuffer)
      .resize(1200, 520, { fit: "cover", position: "center" })
      .png({ quality: 90 })
      .toBuffer();
    projectDataUri = `data:image/png;base64,${pngBuffer.toString("base64")}`;
  } catch {
    projectDataUri = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1C1C1C",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Project Screenshot */}
        <div
          style={{
            width: "100%",
            height: "520px",
            display: "flex",
            backgroundColor: "#141414",
            overflow: "hidden",
          }}
        >
          {projectDataUri ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={projectDataUri}
              alt={project?.title ?? "PIXELS Case Study"}
              width={1200}
              height={520}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : null}
        </div>

        {/* Bottom Architectural Strip */}
        <div
          style={{
            width: "100%",
            height: "110px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 40px",
            backgroundColor: "#1C1C1C",
            borderTop: "2px solid #69984b",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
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
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "0.02em",
                }}
              >
                {project?.title ?? "PIXELS TECH"}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#C8C8C8",
                  letterSpacing: "0.14em",
                }}
              >
                {project
                  ? `${project.code} · ${project.category}`
                  : "CASE STUDY"}
              </span>
            </div>
          </div>

          <span
            style={{
              fontSize: "14px",
              fontWeight: 800,
              letterSpacing: "0.16em",
              backgroundColor: "#69984b",
              color: "#FFFFFF",
              padding: "8px 16px",
            }}
          >
            PIXELS CASE STUDY
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
