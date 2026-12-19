"use client";

import Image from "next/image";
import Link from "next/link";
import type { JSX } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Handshake } from "lucide-react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import { CLIENT_PARTNERS } from "@/features/home/data/studioData";
import { useUiStore } from "@/store/useUiStore";

export function TrustedPartnerSection(): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);
  const prefersReducedMotion = useReducedMotion();
  const primaryPartner = CLIENT_PARTNERS[0];

  if (!primaryPartner) {
    return <></>;
  }

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2] py-14 text-[#1C1C1C] sm:py-20 lg:py-24"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#1C1C1C] pb-7 sm:mb-12 sm:pb-8 lg:flex-row lg:items-end">
          <div id="clients-heading">
            <SectionHeader
              index="06"
              eyebrow="TRUSTED PARTNERS // REAL RELATIONSHIPS"
              title="BUILT WITH PARTNERS WHO STAY."
              description="We measure our work by the trust we earn and the long-term partnerships we build — starting with companies that rely on us as their dedicated tech team."
            />
          </div>

          <Link
            href="/work"
            className="focus-dark inline-flex w-fit shrink-0 items-center gap-2 border border-[#1C1C1C] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase transition-colors hover:bg-[#1C1C1C] hover:text-[#FFFFFF]"
          >
            EXPLORE ALL WORK
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Active Partner Spotlight: DINAMO */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChamferedBox
              as="article"
              chamfer="tl-br"
              chamferSize="32px"
              className="relative flex h-full flex-col justify-between border border-[#1C1C1C] bg-[#FFFFFF] p-6 text-[#1C1C1C] sm:p-10"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C1C1C]/15 pb-4 font-mono text-[11px] tracking-[0.16em] uppercase">
                  <span className="font-bold text-[#1C1C1C]">
                    {primaryPartner.code}
                  </span>
                  <span className="bg-[#1C1C1C] px-2.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                    {primaryPartner.sector}
                  </span>
                </div>

                {/* Dark logo plaque so white Arabic DINAMO lettering stays crisp on light card */}
                <div className="inline-flex items-center bg-[#1C1C1C] px-5 py-3">
                  <Image
                    src={primaryPartner.logoSrc}
                    alt={primaryPartner.logoAlt}
                    width={primaryPartner.logoWidth}
                    height={primaryPartner.logoHeight}
                    className="h-9 w-auto object-contain sm:h-11"
                  />
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-2xl leading-[1.04] font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-3xl">
                    {primaryPartner.headline}
                  </h3>

                  <p className="max-w-2xl font-sans text-sm leading-relaxed text-[#1C1C1C]/80">
                    {primaryPartner.story}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {primaryPartner.deliverables.map((item) => (
                    <span
                      key={item}
                      className="border border-[#1C1C1C]/25 bg-[#F4F4F2] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#1C1C1C] uppercase"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {primaryPartner.testimonial ? (
                  <blockquote
                    dir="auto"
                    className="border-l-2 border-terracotta bg-[#F4F4F2] p-4"
                  >
                    <p className="font-sans text-xs leading-relaxed text-[#1C1C1C] italic sm:text-sm">
                      &ldquo;{primaryPartner.testimonial.quote}&rdquo;
                    </p>
                    <footer className="mt-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#1C1C1C]/70 uppercase">
                      {primaryPartner.testimonial.author} —{" "}
                      {primaryPartner.testimonial.role}
                    </footer>
                  </blockquote>
                ) : null}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1C1C]/15 pt-5">
                <Link
                  href="/work/dinamo-travel-mobility-platform"
                  className="focus-dark inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-terracotta uppercase hover:underline"
                >
                  READ CASE STUDY
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={primaryPartner.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-dark inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase hover:underline"
                >
                  VISIT {primaryPartner.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </ChamferedBox>
          </motion.div>

          {/* Right Partner Invitation Card */}
          <motion.div
            className="lg:col-span-5"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.42,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ChamferedBox
              chamfer="tl-br"
              chamferSize="32px"
              className="on-terracotta relative flex h-full flex-col justify-between bg-terracotta p-6 text-[#FFFFFF] sm:p-10"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/35 pb-4 font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
                  <span>OPEN SLOT // NEXT PARTNER</span>
                  <Handshake
                    className="h-4 w-4 text-[#FFFFFF]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display text-2xl leading-[1.04] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-3xl">
                  WE DON&apos;T CHASE VOLUME. WE BUILD LASTING PARTNERSHIPS.
                </h3>

                <p className="font-sans text-sm leading-relaxed text-[#FFFFFF]">
                  We intentionally work with a focused number of companies at a
                  time so every founder gets our full attention, honest
                  technical advice, and a team that stays committed long after
                  launch.
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-[#FFFFFF]/35 pt-5">
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#FFFFFF] uppercase">
                  LOOKING FOR A REAL TECH PARTNER?
                </p>

                <Button
                  type="button"
                  variant="charcoal"
                  size="sm"
                  chamfer
                  technicalCorners
                  onClick={() => openContact()}
                  aria-label="Become a PIXELS partner"
                  icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="right"
                  className="w-full sm:w-auto"
                >
                  BECOME A PARTNER
                </Button>
              </div>
            </ChamferedBox>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
