import type { JSX } from "react";
import { HeroSection } from "@/features/home/components/HeroSection";
import { AboutPixelsSection } from "@/features/home/components/AboutPixelsSection";
import { TrustedPartnerSection } from "@/features/home/components/TrustedPartnerSection";
import { WhyPixelsSection } from "@/features/home/components/WhyPixelsSection";
import { ServicesGridSection } from "@/features/home/components/ServicesGridSection";
import { HowWeWorkSection } from "@/features/home/components/HowWeWorkSection";
import { FaqSection } from "@/features/home/components/FaqSection";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";

export function HomeView(): JSX.Element {
  return (
    <main id="main-content" className="flex-1 bg-[#F4F4F2] text-[#1C1C1C]">
      <HeroSection />
      <AboutPixelsSection />
      <WhyPixelsSection />
      <ServicesGridSection />
      <HowWeWorkSection />
      <FaqSection />
      <TrustedPartnerSection />
      <CtaBannerSection />
    </main>
  );
}
