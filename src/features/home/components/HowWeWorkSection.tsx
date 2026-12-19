"use client";

import type { JSX } from "react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PRINCIPLES_LIST } from "@/features/home/data/studioData";
import { useUiStore } from "@/store/useUiStore";

export function HowWeWorkSection(): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);

  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2] py-16 sm:py-20 2xl:py-28"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10 pb-2 sm:mb-14">
          <div id="principles-heading">
            <SectionHeader
              index="04"
              eyebrow="HOW WE WORK"
              title="4 SIMPLE STEPS FROM IDEA TO LAUNCH."
              description="No confusing jargon or complicated steps. Here is how our company takes your idea and turns it into a finished product."
            />
          </div>
        </div>

        {/* Calm, Airy Typography-First Editorial Rows (Zero Cards / Zero Boxes) */}
        <div className="divide-y divide-[#1C1C1C]/20 border-y border-[#1C1C1C]">
          {PRINCIPLES_LIST.map((principle) => (
            <article
              key={principle.id}
              className="group grid grid-cols-1 gap-6 py-9 transition-colors sm:py-11 lg:grid-cols-12 lg:gap-10 lg:py-12"
            >
              {/* Index Number */}
              <div className="flex items-baseline gap-4 lg:col-span-2 lg:block">
                <span className="font-display text-4xl leading-none font-bold tracking-tight text-terracotta sm:text-5xl">
                  {principle.index}
                </span>
                <span className="mt-2 block font-mono text-[10px] font-bold tracking-[0.18em] text-[#1C1C1C]/55 uppercase">
                  {principle.code}
                </span>
              </div>

              {/* Large Display Headline & Comfortable Summary */}
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl leading-[1.06] font-bold tracking-tight text-[#1C1C1C] uppercase transition-colors group-hover:text-terracotta sm:text-3xl xl:text-[34px]">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-[#1C1C1C]/75 sm:text-base">
                  {principle.summary}
                </p>
              </div>

              {/* Clean Typographic Checklist & Subtle Action */}
              <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                <ul className="space-y-2.5 font-mono text-xs leading-relaxed text-[#1C1C1C]/85 sm:text-[13px]">
                  {principle.protocolSteps.map((step, idx) => (
                    <li key={step} className="flex items-baseline gap-3">
                      <span className="shrink-0 font-bold text-terracotta">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                  <span className="text-[#1C1C1C]/60">
                    {principle.technicalNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => openContact()}
                    className="cursor-pointer text-terracotta underline underline-offset-4 transition-colors hover:text-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    REQUEST QUOTE -&gt;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
