import {
  FAQ_LIST,
  SERVICES_LIST,
} from "@/features/home/data/studioData";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";
import type { ProjectItem } from "@/types";
import { SITE_CONFIG } from "@/utils/seo";

/**
 * Server-only JSON-LD builder (kept out of seo.ts so client components that import
 * SITE_CONFIG never pull the FAQ / projects datasets into their bundle).
 */

const ORG_ID = `${SITE_CONFIG.url}/#organization`;
const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;
const WEBPAGE_ID = `${SITE_CONFIG.url}/#webpage`;

function toAbsolute(path: string): string {
  return path.startsWith("http") ? path : `${SITE_CONFIG.url}${path}`;
}

function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\bUi\/Ux\b/g, "UI/UX")
    .replace(/\bAnd\b/g, "and");
}

function toSentenceCase(value: string): string {
  const lower = value.toLowerCase().replace(/\bip\b/g, "IP");
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function buildStructuredDataJson(): string {
  const sameAs = SITE_CONFIG.instagramUrl ? [SITE_CONFIG.instagramUrl] : undefined;

  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: SITE_CONFIG.legalName,
        alternateName: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        ...(sameAs ? { sameAs } : {}),
        logo: {
          "@type": "ImageObject",
          url: toAbsolute("/icon-512.png"),
          width: 512,
          height: 512,
        },
        image: toAbsolute("/og-image.png"),
        description: SITE_CONFIG.description,
        slogan: "Building with precision. Delivering with confidence.",
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phones[0],
        foundingDate: SITE_CONFIG.foundingYear,
        areaServed: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "AdministrativeArea", name: "Middle East and North Africa" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        knowsAbout: [
          "Web development",
          "Mobile app development",
          "E-commerce development",
          "SaaS platforms",
          "UI/UX design",
          "Brand identity design",
          "Next.js",
          "React",
          "Software architecture",
        ],
        contactPoint: SITE_CONFIG.phones.map((telephone) => ({
          "@type": "ContactPoint",
          telephone,
          email: SITE_CONFIG.email,
          contactType: "sales",
          areaServed: ["EG", "SA", "AE", "KW", "QA", "MENA"],
          availableLanguage: ["English", "Arabic"],
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "PIXELS Digital Services",
          itemListElement: SERVICES_LIST.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: toTitleCase(service.title),
              description: service.description,
              provider: { "@id": ORG_ID },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.legalName,
        description: SITE_CONFIG.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": WEBPAGE_ID,
        url: SITE_CONFIG.url,
        name: "PIXELS TECH | Digital Engineering & Software Studio",
        description: SITE_CONFIG.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        mainEntity: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: toAbsolute("/og-image.png"),
        },
        breadcrumb: { "@id": `${SITE_CONFIG.url}/#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_CONFIG.url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.url}/#faq`,
        mainEntity: FAQ_LIST.map((faq) => ({
          "@type": "Question",
          name: toSentenceCase(faq.question),
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_CONFIG.url}/#projects`,
        name: "Selected PIXELS Projects",
        itemListElement: FEATURED_PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: toTitleCase(project.title),
            description: project.summary,
            image: toAbsolute(project.imageSrc),
            dateCreated: project.year,
            creator: { "@id": ORG_ID },
            url: toAbsolute(`/work/${project.id}`),
            ...(project.demoUrl ? { sameAs: project.demoUrl } : {}),
          },
        })),
      },
    ],
  };

  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export function buildWorkPageJsonLd(): string {
  const workUrl = toAbsolute("/work");
  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${workUrl}/#webpage`,
        url: workUrl,
        name: `Work & Case Studies | ${SITE_CONFIG.name}`,
        description:
          "Explore selected websites, SaaS platforms, and digital products engineered by PIXELS TECH.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${workUrl}/#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${workUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: workUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${workUrl}/#list`,
        name: "PIXELS TECH Case Studies",
        itemListElement: FEATURED_PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: toAbsolute(`/work/${project.id}`),
          name: toTitleCase(project.title),
          image: toAbsolute(project.imageSrc),
        })),
      },
    ],
  };

  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export function buildCaseStudyJsonLd(project: ProjectItem): string {
  const pageUrl = toAbsolute(`/work/${project.id}`);
  const imageUrl = toAbsolute(project.imageSrc);

  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}/#case-study`,
        url: pageUrl,
        name: `${toTitleCase(project.title)} — Case Study`,
        headline: project.title,
        description: project.summary,
        abstract: project.architecturalBrief,
        image: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        dateCreated: project.year,
        genre: project.category,
        keywords: [
          project.title,
          project.category,
          project.client,
          ...project.deliverables,
        ].join(", "),
        creator: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        ...(project.demoUrl ? { sameAs: project.demoUrl } : {}),
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: toAbsolute("/work"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: toTitleCase(project.title),
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export function buildAboutPageJsonLd(): string {
  const aboutUrl = toAbsolute("/about");
  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${aboutUrl}/#webpage`,
        url: aboutUrl,
        name: `About ${SITE_CONFIG.name}`,
        description:
          "Learn how PIXELS TECH builds long-term technical partnerships, engineered digital products, and transparent client relationships.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        mainEntity: { "@id": ORG_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: toAbsolute("/images/about/about-precision.webp"),
        },
        breadcrumb: { "@id": `${aboutUrl}/#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${aboutUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: aboutUrl,
          },
        ],
      },
    ],
  };

  return JSON.stringify(payload).replace(/</g, "\\u003c");
}
