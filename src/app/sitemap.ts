import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";
import { SITE_CONFIG } from "@/utils/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const projectImages = FEATURED_PROJECTS.map(
    (project) => `${SITE_CONFIG.url}${project.imageSrc}`,
  );

  const projectEntries: MetadataRoute.Sitemap = FEATURED_PROJECTS.map(
    (project) => {
      const thumbImages = (project.thumbnails ?? []).map(
        (thumb) => `${SITE_CONFIG.url}${thumb.src}`,
      );
      return {
        url: `${SITE_CONFIG.url}/work/${project.id}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        images: Array.from(
          new Set([`${SITE_CONFIG.url}${project.imageSrc}`, ...thumbImages]),
        ),
      };
    },
  );

  return [
    {
      url: SITE_CONFIG.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_CONFIG.url}/og-image.png`,
        `${SITE_CONFIG.url}/images/hero-pixels.jpg`,
        ...projectImages,
      ],
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${SITE_CONFIG.url}/images/about/about-precision.webp`,
        `${SITE_CONFIG.url}/images/about/about-partnership.webp`,
        `${SITE_CONFIG.url}/images/about/about-longevity.webp`,
      ],
    },
    {
      url: `${SITE_CONFIG.url}/work`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: projectImages,
    },
    ...projectEntries,
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.url}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
