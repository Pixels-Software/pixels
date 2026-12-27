"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, type JSX } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap-registry";
import { cn } from "@/utils/cn";
import type { ProjectItem } from "@/types";

export interface MobileProjectDeckProps {
  readonly projects: readonly ProjectItem[];
}

const BASE_STICKY_TOP_PX = 74;
const STACK_STEP_PX = 7;

export function MobileProjectDeck({
  projects,
}: MobileProjectDeckProps): JSX.Element {
  const containerRef = useRef<HTMLElement | null>(null);
  const anchorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnerRefs = useRef<(HTMLElement | null)[]>([]);
  const dimVeilRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageWrapRefs = useRef<(HTMLDivElement | null)[]>([]);

  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const isMobileViewport = useMediaQuery("(max-width: 1023px)");

  useEffect(() => {
    if (!isMobileViewport || projects.length === 0) {
      return;
    }

    const gsap = ensureGsapRegistered();
    const containerEl = containerRef.current;
    if (!containerEl) return;

    const ctx = gsap.context(() => {
      projects.forEach((_, idx) => {
        const currentInner = cardInnerRefs.current[idx];
        const currentVeil = dimVeilRefs.current[idx];
        const currentImg = imageWrapRefs.current[idx];
        const nextAnchor = anchorRefs.current[idx + 1];

        // Parallax 3D depth recede: as the NEXT curtain slab rises from below,
        // scale & dim the current slab smoothly into depth (GPU transform + opacity only!)
        if (!prefersReducedMotion && nextAnchor && currentInner) {
          const nextStickyTop = BASE_STICKY_TOP_PX + (idx + 1) * STACK_STEP_PX;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: nextAnchor,
              start: "top 92%",
              end: `top ${nextStickyTop + 8}px`,
              scrub: true,
            },
          });

          tl.to(
            currentInner,
            {
              scale: 0.925,
              y: -6,
              ease: "none",
            },
            0,
          );

          if (currentVeil) {
            tl.to(
              currentVeil,
              {
                opacity: 0.56,
                ease: "none",
              },
              0,
            );
          }

          if (currentImg) {
            tl.to(
              currentImg,
              {
                scale: 1.07,
                ease: "none",
              },
              0,
            );
          }
        }
      });
    }, containerEl);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [isMobileViewport, prefersReducedMotion, projects]);

  const total = projects.length;

  if (total === 0) {
    return (
      <div className="border border-[#1C1C1C] bg-[#FFFFFF] p-8 text-center font-mono text-xs tracking-[0.14em] uppercase">
        NO CASE STUDIES FOUND.
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Mobile case studies curtain stack"
      className="relative lg:hidden"
    >
      {/* Sticky Overlapping Architectural Curtain Slabs */}
      <div className="relative pb-6">
        {projects.map((project, idx) => {
          const stickyTop = BASE_STICKY_TOP_PX + idx * STACK_STEP_PX;

          return (
            <Fragment key={project.id}>
              {/* Non-sticky flow sentinel for exact ScrollTrigger tracking */}
              <div
                ref={(node) => {
                  anchorRefs.current[idx] = node;
                }}
                aria-hidden="true"
                className={cn("w-full", idx === 0 ? "h-0" : "h-7")}
              />

              <div
                ref={(node) => {
                  slotRefs.current[idx] = node;
                }}
                style={{
                  top: `${stickyTop}px`,
                  zIndex: idx + 1,
                }}
                className="sticky"
              >
                <article
                  ref={(node) => {
                    cardInnerRefs.current[idx] = node;
                  }}
                  style={{
                    transformOrigin: "center top",
                    clipPath:
                      "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)",
                  }}
                  className="relative overflow-hidden border-[1.5px] border-[#141614] bg-[#FFFFFF] shadow-[0_-16px_38px_rgba(14,16,14,0.22)] will-change-transform"
                >
                  {/* Top Dark Architectural Slab Lip */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#141614] bg-[#141614] px-3.5 py-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#FFFFFF] uppercase">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="shrink-0 bg-terracotta px-2 py-0.5 text-[#FFFFFF]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate text-[#FFFFFF]">
                        {project.title}
                      </span>
                    </div>
                    <span className="shrink-0 pr-3 text-[#C8C8C8]">
                      {project.year}
                    </span>
                  </div>

                  {/* Large Hero Image Showcase with Subtle Inner Parallax */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#141614]/15 bg-[#141614]">
                    <div
                      ref={(node) => {
                        imageWrapRefs.current[idx] = node;
                      }}
                      className="relative h-full w-full will-change-transform"
                    >
                      <Image
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 639px) calc(100vw - 36px), calc(100vw - 68px)"
                        priority={idx < 2}
                        placeholder="blur"
                        blurDataURL={project.blurDataURL}
                        className="object-cover"
                      />
                    </div>

                    {/* Category & Location Tag Overlay */}
                    <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="bg-[#141614]/90 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#FFFFFF] uppercase backdrop-blur-xs">
                        {project.category}
                      </span>
                      <span className="hidden bg-[#FFFFFF]/92 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.12em] text-[#141614] uppercase xs:inline">
                        {project.location}
                      </span>
                    </div>
                  </div>

                  {/* 3-Column Engineering Telemetry Strip */}
                  <div className="grid grid-cols-3 divide-x divide-[#141614]/12 border-b border-[#141614]/12 bg-[#F4F4F2]">
                    {project.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label} className="px-2.5 py-2 sm:px-3.5">
                        <span className="block truncate font-mono text-[8.5px] tracking-[0.12em] text-[#1C1C1C]/60 uppercase">
                          {metric.label}
                        </span>
                        <span className="mt-0.5 block truncate font-display text-sm font-bold text-terracotta">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Project Summary & Direct Dual CTAs */}
                  <div className="p-3.5 sm:p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="truncate font-display text-xl font-bold tracking-tight text-[#141614] uppercase sm:text-2xl">
                        {project.title}
                      </h2>
                      <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-[#1C1C1C]/60 uppercase">
                        {project.code}
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed text-[#1C1C1C]/80">
                      {project.summary}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        href={`/work/${project.id}`}
                        variant="charcoal"
                        size="sm"
                        chamfer
                        technicalCorners
                        icon={
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        }
                        iconPosition="right"
                        className="flex-1"
                      >
                        OPEN CASE STUDY
                      </Button>

                      {project.demoUrl ? (
                        <Button
                          href={project.demoUrl}
                          variant="canvas"
                          size="sm"
                          chamfer
                          technicalCorners
                          icon={
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          }
                          iconPosition="right"
                          className="shrink-0"
                        >
                          LIVE
                        </Button>
                      ) : null}
                    </div>
                  </div>

                  {/* GPU Depth Dimming Veil */}
                  <div
                    ref={(node) => {
                      dimVeilRefs.current[idx] = node;
                    }}
                    aria-hidden="true"
                    style={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-0 bg-[#141614] will-change-[opacity]"
                  />
                </article>
              </div>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
