"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type JSX } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { parseAsStringLiteral, useQueryState } from "paramsync/next";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import {
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
} from "@/features/projects/data/projectsData";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/utils/cn";
import type { ProjectItem } from "@/types";

const categoryParser =
  parseAsStringLiteral(PROJECT_CATEGORIES).withDefault("ALL");

export function WorkArchiveView(): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);
  const [activeCategory, setActiveCategory] = useQueryState(
    "category",
    categoryParser,
    {
      history: "replace",
      scroll: false,
    },
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "ALL") {
      return FEATURED_PROJECTS;
    }
    return FEATURED_PROJECTS.filter(
      (project) => project.category === activeCategory,
    );
  }, [activeCategory]);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(
    FEATURED_PROJECTS[0]?.id ?? null,
  );

  const activeProject: ProjectItem | undefined = useMemo(() => {
    if (hoveredId) {
      const match = filteredProjects.find((item) => item.id === hoveredId);
      if (match) return match;
    }
    return filteredProjects[0];
  }, [filteredProjects, hoveredId]);

  return (
    <main
      id="main-content"
      className="relative flex-1 bg-[#F4F4F2] pt-24 pb-20 text-[#1C1C1C] sm:pt-28 lg:pt-32"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 2xl:px-16">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#1C1C1C] pb-8 lg:flex-row lg:items-end">
          <SectionHeader
            index="01"
            eyebrow="WORK ARCHIVE // CASE STUDIES"
            title="BUILT TO EARN TRUST. ENGINEERED TO PERFORM."
            description="Every project below represents a real business challenge solved through direct collaboration, clean engineering, and measurable results."
          />
        </div>

        {/* URL-Synchronized Category Filter Bar matching Home */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#1C1C1C] py-4 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === "ALL"
                  ? FEATURED_PROJECTS.length
                  : FEATURED_PROJECTS.filter((p) => p.category === category)
                      .length;

              return (
                <Button
                  key={category}
                  role="tab"
                  type="button"
                  variant={isSelected ? "terracotta" : "canvas"}
                  size="sm"
                  chamfer
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className="justify-between sm:justify-center"
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "ml-1.5 px-1.5 py-0.5 text-[10px] font-bold",
                      isSelected
                        ? "bg-[#1C1C1C] text-[#FFFFFF]"
                        : "bg-[#C8C8C8]/60 text-[#1C1C1C]",
                    )}
                  >
                    0{count}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Split Architectural Ledger + Sticky Live Preview */}
        {filteredProjects.length === 0 ? (
          <div className="border border-[#1C1C1C] bg-[#FFFFFF] p-10 text-center font-mono text-xs tracking-[0.16em] uppercase">
            NO CASE STUDIES FOUND IN THIS CATEGORY.
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Cols: Architectural Index Ledger */}
            <div className="divide-y divide-[#1C1C1C]/20 border-y border-[#1C1C1C] lg:col-span-7">
              {filteredProjects.map((project, index) => {
                const isActive = activeProject?.id === project.id;
                const isMobileOpen = mobileExpandedId === project.id;
                const leadMetric = project.metrics[0];

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setHoveredId(project.id)}
                    onFocus={() => setHoveredId(project.id)}
                    className={cn(
                      "transition-colors duration-200",
                      isActive ? "lg:bg-[#1C1C1C] lg:text-[#FFFFFF]" : "",
                    )}
                  >
                    {/* Desktop Row: Direct link to Case Study */}
                    <Link
                      href={`/work/${project.id}`}
                      className="hidden items-center justify-between gap-4 px-5 py-7 lg:flex"
                    >
                      <div className="flex items-baseline gap-6">
                        <span
                          className={cn(
                            "font-mono text-xs font-bold tracking-[0.16em]",
                            isActive ? "text-terracotta" : "text-[#1C1C1C]/60",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h2 className="font-display text-2xl font-bold tracking-tight uppercase xl:text-3xl">
                              {project.title}
                            </h2>
                            <span
                              className={cn(
                                "border px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase",
                                isActive
                                  ? "border-[#FFFFFF]/25 text-[#C8C8C8]"
                                  : "border-[#1C1C1C]/25 text-[#1C1C1C]/70",
                              )}
                            >
                              {project.category}
                            </span>
                          </div>
                          <p
                            className={cn(
                              "mt-1.5 font-mono text-[11px] tracking-[0.12em] uppercase",
                              isActive
                                ? "text-[#C8C8C8]"
                                : "text-[#1C1C1C]/65",
                            )}
                          >
                            {project.client} · {project.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-5">
                        {leadMetric ? (
                          <div className="text-right font-mono">
                            <span
                              className={cn(
                                "block text-[10px] tracking-[0.14em] uppercase",
                                isActive
                                  ? "text-[#C8C8C8]"
                                  : "text-[#1C1C1C]/60",
                              )}
                            >
                              {leadMetric.label}
                            </span>
                            <span className="text-sm font-bold text-terracotta">
                              {leadMetric.value}
                            </span>
                          </div>
                        ) : null}

                        <ArrowUpRight
                          className={cn(
                            "h-5 w-5 transition-transform",
                            isActive
                              ? "translate-x-0.5 -translate-y-0.5 text-[#FFFFFF]"
                              : "text-[#1C1C1C]",
                          )}
                          aria-hidden="true"
                        />
                      </div>
                    </Link>

                    {/* Mobile Row: Expandable Inline Preview (No Traditional Cards) */}
                    <div className="lg:hidden">
                      <button
                        type="button"
                        aria-expanded={isMobileOpen}
                        onClick={() =>
                          setMobileExpandedId(isMobileOpen ? null : project.id)
                        }
                        className="flex w-full items-center justify-between gap-4 px-2 py-5 text-left"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs font-bold text-terracotta">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h2 className="font-display text-xl font-bold tracking-tight text-[#1C1C1C] uppercase">
                              {project.title}
                            </h2>
                            <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-[#1C1C1C]/65 uppercase">
                              {project.category} · {project.year}
                            </p>
                          </div>
                        </div>

                        <span className="border border-[#1C1C1C] px-2.5 py-1 font-mono text-[10px] font-bold uppercase">
                          {isMobileOpen ? "HIDE" : "VIEW"}
                        </span>
                      </button>

                      {isMobileOpen ? (
                        <div className="space-y-4 border-t border-[#1C1C1C]/15 bg-[#FFFFFF] p-4">
                          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1C1C1C]/20 bg-[#1C1C1C]">
                            <Image
                              src={project.imageSrc}
                              alt={project.imageAlt}
                              fill
                              sizes="100vw"
                              className="object-cover"
                            />
                          </div>

                          <p className="font-sans text-xs leading-relaxed text-[#1C1C1C]/85">
                            {project.summary}
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <Link
                              href={`/work/${project.id}`}
                              className="inline-flex items-center gap-1.5 bg-[#1C1C1C] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#FFFFFF] uppercase"
                            >
                              OPEN CASE STUDY
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>

                            {project.demoUrl ? (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-terracotta uppercase"
                              >
                                LIVE SITE
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 5 Cols (Desktop): Sticky Live Preview Panel */}
            {activeProject ? (
              <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
                <ChamferedBox
                  chamfer="tl-br"
                  chamferSize="32px"
                  className="relative flex flex-col justify-between bg-[#1C1C1C] p-7 text-[#FFFFFF]"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-3 font-mono text-[11px] tracking-[0.16em] uppercase">
                      <span className="text-[#C8C8C8]">
                        {activeProject.code}
                      </span>
                      <span className="bg-terracotta px-2 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                        {activeProject.year}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#FFFFFF]/20 bg-[#111111]">
                      <Image
                        src={activeProject.imageSrc}
                        alt={activeProject.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        placeholder="blur"
                        blurDataURL={activeProject.blurDataURL}
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#FFFFFF] uppercase">
                        {activeProject.title}
                      </h3>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#C8C8C8]">
                        {activeProject.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 border-t border-[#FFFFFF]/15 pt-4">
                      {activeProject.metrics.slice(0, 3).map((metric) => (
                        <div key={metric.label} className="bg-[#FFFFFF]/5 p-3">
                          <span className="block font-mono text-[9px] tracking-[0.14em] text-[#C8C8C8] uppercase">
                            {metric.label}
                          </span>
                          <span className="mt-1 block font-display text-lg font-bold text-[#FFFFFF]">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#FFFFFF]/15 pt-5">
                    <Link
                      href={`/work/${activeProject.id}`}
                      className="focus-white inline-flex items-center gap-2 bg-terracotta px-4 py-2.5 font-mono text-xs font-bold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#1C1C1C]"
                    >
                      READ CASE STUDY
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {activeProject.demoUrl ? (
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-white inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.14em] text-[#C8C8C8] uppercase hover:text-[#FFFFFF]"
                      >
                        LIVE SITE
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </ChamferedBox>
              </div>
            ) : null}
          </div>
        )}

        {/* Bottom Partnership CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[#1C1C1C] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-terracotta uppercase">
              READY TO BUILD SOMETHING THAT LASTS?
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-3xl">
              LET&apos;S DISCUSS YOUR NEXT DIGITAL PRODUCT.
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
            START A CONVERSATION
          </Button>
        </div>
      </div>
    </main>
  );
}
