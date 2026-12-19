"use client";

import type { JSX } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import { WHY_PIXELS_PILLARS } from "@/features/home/data/studioData";
import { useUiStore } from "@/store/useUiStore";

export function WhyPixelsSection(): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);
  const prefersReducedMotion = useReducedMotion();
  const chamferCorners = ["br", "bl", "tr", "tl"] as const;

  return (
    <section
      id="why-pixels"
      aria-labelledby="why-pixels-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2] py-14 sm:py-20 2xl:py-24"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#1C1C1C] pb-7 sm:mb-12 sm:pb-8 lg:flex-row lg:items-end">
          <div id="why-pixels-heading">
            <SectionHeader
              index="02"
              eyebrow="WHY CHOOSE PIXELS // BEYOND CODE"
              title="WE DON'T JUST BUILD. WE EARN TRUST."
              description="Any agency can promise a website. What's rare is a partner who protects your budget, speaks honestly when an idea won't work, and stays in your corner after launch."
            />
          </div>

          <Button
            type="button"
            variant="charcoal"
            size="sm"
            chamfer
            technicalCorners
            onClick={() => openContact()}
            aria-label="Start a conversation with PIXELS"
            icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            iconPosition="right"
            className="w-full shrink-0 sm:w-auto"
          >
            START A CONVERSATION
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {WHY_PIXELS_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ChamferedBox
                as="article"
                  chamfer={chamferCorners[idx]}
                  chamferSize="22px"
                className="group relative flex h-full flex-col justify-between border border-[#1C1C1C] bg-[#FFFFFF] p-6 transition-colors duration-200 hover:bg-[#1C1C1C] hover:text-[#FFFFFF] sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-3 font-mono text-[11px] font-bold tracking-[0.16em] uppercase group-hover:border-[#FFFFFF]/20">
                    <span className="bg-[#1C1C1C] px-2.5 py-0.5 text-[#FFFFFF] group-hover:bg-terracotta">
                      {pillar.index}
                    </span>
                    <span className="text-[#1C1C1C]/70 group-hover:text-[#C8C8C8]">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-xl leading-[1.1] font-bold tracking-tight uppercase sm:text-2xl">
                    {pillar.title}
                  </h3>

                  <p className="font-sans text-sm leading-relaxed text-[#1C1C1C]/80 group-hover:text-[#C8C8C8]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1C1C1C]/15 pt-4 font-mono text-[10px] font-bold tracking-[0.16em] text-terracotta uppercase group-hover:border-[#FFFFFF]/20 group-hover:text-[#FFFFFF]">
                  {pillar.contrastNote}
                </div>
              </ChamferedBox>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
