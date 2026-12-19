import { NextResponse } from "next/server";
import {
  CLIENT_PARTNERS,
  FAQ_LIST,
  PRINCIPLES_LIST,
  SERVICES_LIST,
  STATS_METRICS,
  WHY_PIXELS_PILLARS,
} from "@/features/home/data/studioData";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";
import { SITE_CONFIG } from "@/utils/seo";

export const dynamic = "force-static";

function buildLlmsTxt(): string {
  const baseUrl = SITE_CONFIG.url;

  const statsLines = STATS_METRICS.map(
    (stat) =>
      `- **${stat.label}:** ${stat.numericTarget}${stat.suffix} (${stat.sublabel})`,
  ).join("\n");

  const serviceLines = SERVICES_LIST.map(
    (service) =>
      `- **${service.title}:** ${service.description} (${service.specs.join(", ")})`,
  ).join("\n");

  const principleLines = PRINCIPLES_LIST.map(
    (principle) =>
      `- **${principle.index}. ${principle.title}:** ${principle.summary}`,
  ).join("\n");

  const partnerLines = CLIENT_PARTNERS.map(
    (partner) =>
      `- [${partner.name}](${partner.websiteUrl}) (${partner.sector}): ${partner.story}`,
  ).join("\n");

  const whyLines = WHY_PIXELS_PILLARS.map(
    (pillar) => `- **${pillar.index}. ${pillar.title}:** ${pillar.summary}`,
  ).join("\n");

  const projectLines = FEATURED_PROJECTS.map((project) => {
    const caseStudyUrl = `${baseUrl}/work/${project.id}`;
    const liveSuffix = project.demoUrl ? ` | [Live Site](${project.demoUrl})` : "";
    return `- [${project.title}](${caseStudyUrl})${liveSuffix} (${project.category}, ${project.location}): ${project.summary}`;
  }).join("\n");

  const faqLines = FAQ_LIST.map(
    (faq) => `- **${faq.question}**\n  ${faq.answer}`,
  ).join("\n");

  return `# ${SITE_CONFIG.name}

> ${SITE_CONFIG.description} Dedicated in-house engineering and design team serving clients in Egypt, MENA/GCC, and worldwide with zero outsourcing and 100% client IP ownership.

## Core Pages & Sections
- [Home](${baseUrl}/): Company overview, trusted partner spotlight (DINAMO), why choose PIXELS, services, process, and FAQ.
- [About PIXELS](${baseUrl}/about): Company philosophy, direct-partnership model, and mutual fit principles.
- [Trusted Partners](${baseUrl}/#clients): Active long-term technology partnerships including DINAMO.
- [Why PIXELS](${baseUrl}/#why-pixels): Business-first clarity, zero handoffs, radical transparency, and long-term post-launch partnership.
- [Services](${baseUrl}/#services): Web development, mobile app development, branding & visual identity, UI/UX design.
- [How We Work](${baseUrl}/#principles): 4-step delivery workflow from strategy to launch and 30-day support.
- [Work & Case Studies](${baseUrl}/work): Full archive of websites, SaaS platforms, and digital products delivered for clients.
- [FAQ](${baseUrl}/#faq): Delivery timelines, 40/30/30 milestone payments, 100% IP ownership, and 30-day post-launch support.
- [Privacy Policy](${baseUrl}/privacy-policy): Data protection and privacy practices.
- [Terms of Service](${baseUrl}/terms): Contractual terms, IP transfer, and delivery commitments.

## Key Studio Metrics
${statsLines}

## Why Choose PIXELS
${whyLines}

## Trusted Partners
${partnerLines}

## Services
${serviceLines}

## How We Work
${principleLines}

## Selected Projects
${projectLines}

## Studio Identity & Contact
- **Official Name:** ${SITE_CONFIG.legalName}
- **Operating Model:** In-house remote-first digital studio (Egypt, MENA/GCC & Worldwide)
- **Primary Email:** [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email})
- **Phone / WhatsApp 1:** [${SITE_CONFIG.phones[0]}](tel:${SITE_CONFIG.phones[0]})
- **Phone / WhatsApp 2:** [${SITE_CONFIG.phones[1]}](tel:${SITE_CONFIG.phones[1]})
- **Instagram:** [@pixels.tech](${SITE_CONFIG.instagramUrl})
- **Languages:** English, Arabic

## Frequently Asked Questions
${faqLines}

## Machine-Readable Endpoints
- [XML Sitemap](${baseUrl}/sitemap.xml): Machine-readable index of all public URLs and project images.
- [Robots Directives](${baseUrl}/robots.txt): Crawler rules for search engines and AI retrieval agents.
`;
}

export function GET(): NextResponse {
  const body = buildLlmsTxt();

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
