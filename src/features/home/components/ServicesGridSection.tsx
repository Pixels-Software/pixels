import type { JSX } from "react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceCardItem } from "@/features/home/components/ServiceCardItem";
import { SERVICES_LIST } from "@/features/home/data/studioData";

export function ServicesGridSection(): JSX.Element {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2]"
    >
      <BlueprintGrid tone="light" />
      <div className="relative z-10 mx-auto grid max-w-[1920px] grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Heading Column with 1px Right Structural Grid Border */}

        <div className="border-b border-[#1C1C1C] p-4 py-12 sm:p-10 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10 xl:p-12 2xl:p-16">
          <div className="lg:sticky lg:top-24">
            <div id="services-heading">
              <SectionHeader
                index="03"
                eyebrow="OUR SERVICES"
                title="WHAT WE BUILD FOR YOUR BUSINESS."
                description="Whether you need a new website, a mobile app, a fresh brand identity, or a better user experience — our team handles everything from idea to launch."
              />
            </div>

            <div className="mt-7 space-y-2 border-t border-[#1C1C1C] pt-5 font-mono text-xs text-[#1C1C1C]/80 sm:mt-8 sm:pt-6">
              <p className="font-bold tracking-[0.16em] text-[#1C1C1C] uppercase">
                INCLUDED WITH EVERY PROJECT
              </p>
              <p>• FAST, MOBILE-FRIENDLY WEBSITES</p>
              <p>• EASY-TO-USE MOBILE &amp; WEB APPS</p>
              <p>• MEMORABLE LOGOS &amp; BRAND SYSTEMS</p>
              <p>• CLEAN DESIGN THAT TURNS VISITORS INTO CLIENTS</p>
            </div>
          </div>
        </div>

        {/* Right 2x2 Chamfered Cards with Blueprint Overlays, Custom Wireframe SVGs & Bottom Caption Tags */}
        <div className="grid grid-cols-1 gap-5 p-4 py-12 sm:grid-cols-2 sm:gap-6 sm:p-10 lg:col-span-8 lg:p-10 xl:p-12 2xl:gap-8 2xl:p-16">
          {SERVICES_LIST.map((service, idx) => (
            <ServiceCardItem
              key={service.id}
              service={service}
              indexOrder={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
