import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import { ProjectCaseStudyView } from "@/features/projects/components/ProjectCaseStudyView";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";
import { SITE_CONFIG } from "@/utils/seo";
import { buildCaseStudyJsonLd } from "@/utils/structured-data";

export interface WorkDetailPageProps {
  readonly params: Promise<{ id: string }>;
}

export function generateStaticParams(): Array<{ id: string }> {
  return FEATURED_PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = FEATURED_PROJECTS.find((item) => item.id === id);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/work/${project.id}`;
  const projectImageUrl = `${SITE_CONFIG.url}${project.imageSrc}`;
  const ogTitle = `${project.title} — ${SITE_CONFIG.name} Case Study`;

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    keywords: [
      project.title,
      project.category,
      project.client,
      ...project.deliverables,
      SITE_CONFIG.name,
    ],
    alternates: {
      canonical: `/work/${project.id}`,
    },
    openGraph: {
      type: "article",
      locale: SITE_CONFIG.locale,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      title: ogTitle,
      description: project.summary,
      images: [
        {
          url: projectImageUrl,
          secureUrl: projectImageUrl,
          width: 1200,
          height: 675,
          alt: project.imageAlt,
          type: "image/webp",
        },
        {
          url: `${SITE_CONFIG.url}/og-image.png`,
          secureUrl: `${SITE_CONFIG.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${project.title}`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: project.summary,
      images: [projectImageUrl],
    },
  };
}

export default async function WorkDetailPage({
  params,
}: WorkDetailPageProps): Promise<JSX.Element> {
  const { id } = await params;
  const currentIndex = FEATURED_PROJECTS.findIndex((item) => item.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = FEATURED_PROJECTS[currentIndex];
  const prevProject =
    FEATURED_PROJECTS[
      (currentIndex - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    ];
  const nextProject =
    FEATURED_PROJECTS[(currentIndex + 1) % FEATURED_PROJECTS.length];

  if (!project || !prevProject || !nextProject) {
    notFound();
  }

  const jsonLdString = buildCaseStudyJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
      <ProjectCaseStudyView
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
