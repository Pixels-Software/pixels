import type { Metadata } from "next";
import type { JSX } from "react";
import { AboutPageView } from "@/features/about/components/AboutPageView";
import { SITE_CONFIG } from "@/utils/seo";
import { buildAboutPageJsonLd } from "@/utils/structured-data";

const ABOUT_TITLE = "About PIXELS TECH";
const ABOUT_DESCRIPTION =
  "Learn how PIXELS TECH builds long-term technical partnerships, engineered digital products, and transparent client relationships.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: `${SITE_CONFIG.url}/about`,
    siteName: SITE_CONFIG.name,
    title: `${ABOUT_TITLE} | ${SITE_CONFIG.name}`,
    description: ABOUT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${ABOUT_TITLE} | ${SITE_CONFIG.name}`,
    description: ABOUT_DESCRIPTION,
  },
};

export default function AboutPage(): JSX.Element {
  const jsonLdString = buildAboutPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
      <AboutPageView />
    </>
  );
}
