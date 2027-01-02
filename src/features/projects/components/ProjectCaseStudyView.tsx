"use client";

import Image from "next/image";
import Link from "next/link";
import type { JSX } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { Button } from "@/components/ui/Button";
import { useUiStore } from "@/store/useUiStore";
import { sanitizeExternalHttpsUrl } from "@/utils/formatters";
import type { ProjectItem } from "@/types";

export interface ProjectCaseStudyViewProps {
  readonly project: ProjectItem;
  readonly prevProject: ProjectItem;
  readonly nextProject: ProjectItem;
}

export function ProjectCaseStudyView({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyViewProps): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);

  return (
    <main
      id="main-content"
      className="relative flex-1 bg-[#F4F4F2] pt-24 pb-20 text-[#1C1C1C] sm:pt-28 lg:pt-32"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Back Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1C1C] pb-5">
          <Link
            href="/work"
            className="focus-dark inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase hover:text-terracotta"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO ALL WORK
          </Link>

          <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C]/70 uppercase">
            {project.code} {"//"} {project.year}
          </span>
        </div>

        {/* Hero Dossier Header */}
        <header className="mb-12 space-y-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
            <span className="bg-terracotta px-2.5 py-1 text-[#FFFFFF]">
              {project.category}
            </span>
            <span className="border border-[#1C1C1C] bg-[#FFFFFF] px-2.5 py-1 text-[#1C1C1C]">
              CLIENT: {project.client}
            </span>
            <span className="border border-[#1C1C1C] bg-[#FFFFFF] px-2.5 py-1 text-[#1C1C1C]">
              {project.location}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            {project.demoUrl ? (
              <a
                href={sanitizeExternalHttpsUrl(project.demoUrl, "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-dark inline-flex w-fit shrink-0 items-center gap-2 bg-[#1C1C1C] px-5 py-3 font-mono text-xs font-bold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-terracotta"
              >
                VISIT LIVE SITE
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </header>

        {/* Chapter 00 & 01: Stakes + Measured Impact */}
        <section className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ChamferedBox
            chamfer="tl-br"
            chamferSize="28px"
            className="border border-[#1C1C1C] bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-7"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-terracotta uppercase">
              00 // THE STAKES &amp; CONTEXT
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#1C1C1C] sm:text-lg">
              {project.summary}
            </p>
          </ChamferedBox>

          <ChamferedBox
            chamfer="tl-br"
            chamferSize="28px"
            className="bg-[#1C1C1C] p-6 text-[#FFFFFF] sm:p-10 lg:col-span-5"
          >
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#C8C8C8] uppercase">
              01 // MEASURED IMPACT
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-baseline justify-between border-b border-[#FFFFFF]/15 pb-3"
                >
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#C8C8C8] uppercase">
                    {metric.label}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#FFFFFF]">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </ChamferedBox>
        </section>

        {/* Chapter 02: Visual Showcase */}
        <section className="mb-12">
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] font-bold tracking-[0.18em] uppercase">
            <span>02 // VISUAL SYSTEM</span>
            <span className="text-[#1C1C1C]/65">PRODUCTION PREVIEW</span>
          </div>

          {project.isThumbnails && project.thumbnails?.length ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.thumbnails.map((thumb, idx) => (
                <div
                  key={`${project.id}-thumb-${idx}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border border-[#1C1C1C] bg-[#1C1C1C]"
                >
                  <Image
                    src={thumb.src}
                    alt={thumb.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#1C1C1C] bg-[#1C1C1C]">
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                priority
                sizes="(min-width: 1280px) 1344px, 100vw"
                placeholder="blur"
                blurDataURL={project.blurDataURL}
                className="object-cover"
              />
            </div>
          )}
        </section>

        {/* Chapter 03: Engineering Decision & Deliverables */}
        <section className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="border border-[#1C1C1C] bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-7">
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-terracotta uppercase">
              03 // ARCHITECTURAL APPROACH
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[#1C1C1C]/85 sm:text-base">
              {project.architecturalBrief}
            </p>
          </div>

          <div className="border border-[#1C1C1C] bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-5">
            <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#1C1C1C] uppercase">
              DELIVERED SCOPE
            </p>
            <ul className="mt-4 space-y-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-sans text-sm text-[#1C1C1C]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Optional Client Testimonial (renders automatically when project.testimonial is provided) */}
        {project.testimonial ? (
          <section className="mb-14">
            <ChamferedBox
              chamfer="tl-br"
              chamferSize="28px"
              className="border border-[#1C1C1C] bg-[#1C1C1C] p-6 text-[#FFFFFF] sm:p-10"
            >
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-terracotta uppercase">
                CLIENT PERSPECTIVE
              </p>
              <blockquote
                dir="auto"
                className="mt-4 font-display text-xl leading-[1.3] font-semibold tracking-tight text-[#FFFFFF] sm:text-2xl"
              >
                &ldquo;{project.testimonial.quote}&rdquo;
              </blockquote>
              <p className="mt-5 font-mono text-xs font-bold tracking-[0.14em] text-[#C8C8C8] uppercase">
                {project.testimonial.author} — {project.testimonial.role}
              </p>
            </ChamferedBox>
          </section>
        ) : null}

        {/* Chapter 04: Previous & Next Case Study + Start Conversation */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              href={`/work/${prevProject.id}`}
              className="group flex items-center justify-between gap-4 border border-[#1C1C1C] bg-[#FFFFFF] p-6 text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-[#FFFFFF] sm:p-8"
            >
              <ArrowLeft
                className="h-6 w-6 shrink-0 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <div className="text-right">
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#1C1C1C]/65 uppercase group-hover:text-[#C8C8C8]">
                  PREVIOUS PROJECT
                </span>
                <p className="mt-1 font-display text-xl font-bold tracking-tight uppercase sm:text-2xl">
                  {prevProject.title}
                </p>
              </div>
            </Link>

            <Link
              href={`/work/${nextProject.id}`}
              className="group flex items-center justify-between gap-4 border border-[#1C1C1C] bg-[#1C1C1C] p-6 text-[#FFFFFF] transition-colors hover:bg-terracotta sm:p-8"
            >
              <div>
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#C8C8C8] uppercase group-hover:text-[#FFFFFF]">
                  NEXT PROJECT
                </span>
                <p className="mt-1 font-display text-xl font-bold tracking-tight uppercase sm:text-2xl">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border border-[#1C1C1C] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-terracotta uppercase">
                HAVE A SIMILAR CHALLENGE?
              </p>
              <p className="mt-1 font-display text-xl font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-2xl">
                LET&apos;S BUILD YOUR NEXT PROJECT TOGETHER.
              </p>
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
              className="w-full shrink-0 sm:w-auto"
            >
              START A CONVERSATION
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
