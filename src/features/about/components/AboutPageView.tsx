"use client";

import Image from "next/image";
import Link from "next/link";
import type { JSX } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";
import { useUiStore } from "@/store/useUiStore";

interface AboutPillarStory {
  readonly index: string;
  readonly code: string;
  readonly title: string;
  readonly body: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

const ABOUT_PILLARS: readonly AboutPillarStory[] = [
  {
    index: "01",
    code: "PRINCIPLE 01 // PRECISION & ARCHITECTURE",
    title: "WE DESIGN SYSTEMS THAT RESPECT YOUR BUSINESS REALITY.",
    body: "Before a single screen is drawn or a line of code is written, we map out what actually moves your business forward. Every interface, database structure, and user flow is built with deliberate precision — zero bloat, zero guesswork.",
    imageSrc: "/images/about/about-precision.webp",
    imageAlt:
      "Minimalist Brutalist-Geometric 3D artwork representing precision engineering",
  },
  {
    index: "02",
    code: "PRINCIPLE 02 // HUMAN PARTNERSHIP",
    title: "YOU WORK DIRECTLY WITH THE PEOPLE WHO CARE ABOUT THE OUTCOME.",
    body: "Most agencies separate sales from execution. At PIXELS, the people who listen to your vision on day one are the exact engineers and designers shipping it with you every week — honest advice, direct accountability, zero middlemen.",
    imageSrc: "/images/about/about-partnership.webp",
    imageAlt:
      "Minimalist Brutalist-Geometric 3D artwork representing human partnership",
  },
  {
    index: "03",
    code: "PRINCIPLE 03 // BUILT TO LAST",
    title: "LAUNCH DAY IS THE START OF THE RELATIONSHIP — NOT THE EXIT.",
    body: "Software is never truly finished at launch. We hand over 100% of your code, accounts, and design assets with zero lock-in, and stay by your side as your trusted technical partner as your business scales.",
    imageSrc: "/images/about/about-longevity.webp",
    imageAlt:
      "Minimalist Brutalist-Geometric 3D artwork representing long-term growth",
  },
];

const GOOD_FIT_ITEMS: readonly string[] = [
  "Founders and businesses looking for a long-term technical partner",
  "Teams who value honest feedback over empty yes-man promises",
  "Companies that want 100% ownership of their code, brand, and data",
  "Leaders who care about speed, clarity, and measurable results",
];

const NOT_FIT_ITEMS: readonly string[] = [
  "Anyone looking for the cheapest overnight template with zero strategy",
  "Projects that treat engineering as disposable one-off labor",
  "Teams unwilling to collaborate on weekly live review milestones",
];

export function AboutPageView(): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);

  return (
    <main
      id="main-content"
      className="relative flex-1 bg-[#F4F4F2] pt-24 pb-20 text-[#1C1C1C] sm:pt-28 lg:pt-32"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 2xl:px-16">
        {/* Editorial Hero */}
        <header className="mb-14 border-b border-[#1C1C1C] pb-10">
          <SectionHeader
            index="01"
            eyebrow="ABOUT PIXELS TECH // OUR PHILOSOPHY"
            title="WE DIDN'T START PIXELS TO BE ANOTHER AGENCY."
            description="We built PIXELS around a simple conviction: great software means nothing without trust. We partner with ambitious businesses to engineer digital products—and relationships—that last."
          />

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              type="button"
              variant="terracotta"
              size="sm"
              chamfer
              technicalCorners
              onClick={() => openContact()}
              icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              iconPosition="right"
            >
              START A CONVERSATION
            </Button>

            <Link
              href="/work"
              className="focus-dark inline-flex items-center gap-2 border border-[#1C1C1C] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase transition-colors hover:bg-[#1C1C1C] hover:text-[#FFFFFF]"
            >
              EXPLORE OUR WORK
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Three Visual Pillars */}
        <section aria-label="Our core philosophy" className="mb-16 space-y-12">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={pillar.index}
                className="grid grid-cols-1 items-center gap-8 border border-[#1C1C1C] bg-[#FFFFFF] p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
              >
                <div
                  className={
                    isReversed
                      ? "space-y-4 lg:order-2 lg:col-span-6"
                      : "space-y-4 lg:col-span-6"
                  }
                >
                  <div className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
                    <span className="bg-[#1C1C1C] px-2.5 py-0.5 text-[#FFFFFF]">
                      {pillar.index}
                    </span>
                    <span className="text-terracotta">{pillar.code}</span>
                  </div>

                  <h2 className="font-display text-2xl leading-[1.06] font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-3xl">
                    {pillar.title}
                  </h2>

                  <p className="max-w-xl font-sans text-sm leading-relaxed text-[#1C1C1C]/80 sm:text-base">
                    {pillar.body}
                  </p>
                </div>

                <div
                  className={
                    isReversed
                      ? "relative aspect-[16/9] w-full overflow-hidden border border-[#1C1C1C] bg-[#1C1C1C] lg:order-1 lg:col-span-6"
                      : "relative aspect-[16/9] w-full overflow-hidden border border-[#1C1C1C] bg-[#1C1C1C] lg:col-span-6"
                  }
                >
                  <Image
                    src={pillar.imageSrc}
                    alt={pillar.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    placeholder="blur"
                    blurDataURL={MONOCHROME_BLUR_DATA_URL}
                    className="object-cover"
                  />
                </div>
              </article>
            );
          })}
        </section>

        {/* Radical Honesty: Who We Work Best With */}
        <section
          aria-labelledby="fit-heading"
          className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <ChamferedBox
            chamfer="tl-br"
            chamferSize="28px"
            className="border border-[#1C1C1C] bg-[#1C1C1C] p-6 text-[#FFFFFF] sm:p-10 lg:col-span-7"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-terracotta uppercase">
              02 {"//"} MUTUAL FIT
            </p>
            <h2
              id="fit-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight uppercase sm:text-3xl"
            >
              WHO WE WORK BEST WITH.
            </h2>

            <ul className="mt-6 space-y-3.5">
              {GOOD_FIT_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#FFFFFF] sm:text-base"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#69984b]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ChamferedBox>

          <ChamferedBox
            chamfer="tl-br"
            chamferSize="28px"
            className="border border-[#1C1C1C] bg-[#FFFFFF] p-6 text-[#1C1C1C] sm:p-10 lg:col-span-5"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#1C1C1C]/70 uppercase">
              TRANSPARENCY FIRST
            </p>
            <h3 className="mt-3 font-display text-xl font-bold tracking-tight uppercase sm:text-2xl">
              WHEN WE&apos;RE NOT THE RIGHT FIT.
            </h3>

            <ul className="mt-6 space-y-3.5">
              {NOT_FIT_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#1C1C1C]/80"
                >
                  <X
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ChamferedBox>
        </section>

        {/* Bottom CTA */}
        <section className="on-terracotta flex flex-col items-start justify-between gap-6 bg-terracotta p-6 text-[#FFFFFF] sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
              READY TO BUILD A REAL PARTNERSHIP?
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-3xl">
              LET&apos;S TALK ABOUT YOUR VISION.
            </h2>
          </div>

          <Button
            type="button"
            variant="charcoal"
            size="sm"
            chamfer
            technicalCorners
            onClick={() => openContact()}
            icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            iconPosition="right"
            className="shrink-0"
          >
            START A PROJECT
          </Button>
        </section>
      </div>
    </main>
  );
}
