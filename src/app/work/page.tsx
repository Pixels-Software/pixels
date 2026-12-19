import type { Metadata } from "next";
import { Suspense, type JSX } from "react";
import { WorkArchiveView } from "@/features/projects/components/WorkArchiveView";
import { SITE_CONFIG } from "@/utils/seo";
import { buildWorkPageJsonLd } from "@/utils/structured-data";

const WORK_TITLE = "Work & Case Studies";
const WORK_DESCRIPTION =
  "Explore selected websites, SaaS platforms, UI/UX systems, and brand identities engineered by PIXELS TECH for growing businesses.";

export const metadata: Metadata = {
  title: WORK_TITLE,
  description: WORK_DESCRIPTION,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: `${SITE_CONFIG.url}/work`,
    siteName: SITE_CONFIG.name,
    title: `${WORK_TITLE} | ${SITE_CONFIG.name}`,
    description: WORK_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${WORK_TITLE} | ${SITE_CONFIG.name}`,
    description: WORK_DESCRIPTION,
  },
};

export default function WorkPage(): JSX.Element {
  const jsonLdString = buildWorkPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
      <Suspense fallback={<div className="min-h-screen bg-[#F4F4F2]" />}>
        <WorkArchiveView />
      </Suspense>
    </>
  );
}
