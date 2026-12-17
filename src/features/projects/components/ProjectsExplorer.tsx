"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useState, type JSX } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  parseAsString,
  parseAsStringLiteral,
  useQueryState,
} from "paramsync/next";
import {
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
} from "@/features/projects/data/projectsData";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { Button } from "@/components/ui/Button";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/utils/cn";
import type { ProjectItem } from "@/types";

const LazyProjectModal = dynamic(
  () => import("@/features/projects/components/ProjectModal"),
  { ssr: false },
);

const categoryParser =
  parseAsStringLiteral(PROJECT_CATEGORIES).withDefault("ALL");

export function ProjectsExplorer(): JSX.Element {
  const [activeCategory, setActiveCategory] = useQueryState(
    "category",
    categoryParser,
    {
      history: "replace",
      scroll: false,
    },
  );

  const [activeProjectParam, setActiveProjectParam] = useQueryState(
    "project",
    parseAsString,
    {
      history: "replace",
      scroll: false,
    },
  );

  const setSelectedProjectId = useUiStore((s) => s.setSelectedProjectId);

  const selectedProject: ProjectItem | null = useMemo(() => {
    if (!activeProjectParam) return null;
    return (
      FEATURED_PROJECTS.find((item) => item.id === activeProjectParam) ?? null
    );
  }, [activeProjectParam]);

  const [hasOpenedModal, setHasOpenedModal] = useState(Boolean(selectedProject));

  if (selectedProject && !hasOpenedModal) {
    setHasOpenedModal(true);
  }

  useEffect(() => {
    setSelectedProjectId(selectedProject ? selectedProject.id : null);
  }, [selectedProject, setSelectedProjectId]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "ALL") {
      return FEATURED_PROJECTS;
    }
    return FEATURED_PROJECTS.filter(
      (project) => project.category === activeCategory,
    );
  }, [activeCategory]);

  const handleInspect = (project: ProjectItem): void => {
    setActiveProjectParam(project.id);
  };

  const handleCloseModal = (): void => {
    setActiveProjectParam(null);
  };

  return (
    <div className="space-y-8 sm:space-y-10 z-99999">
      {/* URL-Synchronized Category Filter Bar via paramsync */}
      <div className="flex flex-col justify-between gap-4 border-y border-[#1C1C1C] py-4 md:flex-row md:items-center">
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

        <p className="font-mono text-[10px] tracking-[0.15em] text-[#1C1C1C]/70 uppercase sm:text-[11px]">
          SHOWING {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "PROJECT" : "PROJECTS"} {"//"}{" "}
          {activeCategory}
        </p>
      </div>

      {/* CSS Sticky Stacked Project Cards (Works identically on Mobile & Desktop) */}
      {filteredProjects.length === 0 ? (
        <div className="border border-[#1C1C1C] bg-[#FFFFFF] p-10 text-center font-mono text-xs text-[#1C1C1C]/70 uppercase">
          NO PROJECTS IN THIS CATEGORY YET.
        </div>
      ) : (
        <div className="space-y-8 pb-6 sm:space-y-10 sm:pb-10">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="sticky"
              style={{
                top: `${84 + Math.min(idx, 5) * 14}px`,
                zIndex: idx + 1,
              }}
            >
              <ChamferedBox
                as="article"
                chamfer="tr-bl"
                chamferSize="28px"
                className="group grid grid-cols-1 overflow-hidden border-[#1C1C1C] bg-[#FFFFFF] shadow-xl transition-colors duration-200 hover:border-terracotta lg:grid-cols-12"
              >
                {/* Left / Top: Large Project Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1C1C] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    placeholder="blur"
                    blurDataURL={project.blurDataURL}
                    className="object-cover contrast-125 transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 sm:top-4 sm:left-4">
                    <span className="bg-[#1C1C1C] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.15em] text-[#FFFFFF] uppercase">
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(filteredProjects.length).padStart(2, "0")}
                    </span>
                    <span className="bg-terracotta px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.15em] text-[#FFFFFF] uppercase">
                      {project.category}
                    </span>
                    {project.category === "UI/UX DESIGN" &&
                    project.isThumbnails &&
                    project.thumbnails &&
                    project.thumbnails.length > 0 ? (
                      <span className="bg-[#1C1C1C] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.15em] text-[#FFFFFF] uppercase">
                        THUMBS //{" "}
                        {String(project.thumbnails.length).padStart(2, "0")}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Right / Bottom: Project Details & Actions */}
                <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-[#1C1C1C]/15 xl:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-[#1C1C1C]/65 uppercase">
                      <span>{project.location}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#1C1C1C] uppercase transition-colors group-hover:text-terracotta sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#1C1C1C]/85">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-5 border-t border-[#C8C8C8] pt-5">
                    <div className="grid grid-cols-3 gap-2">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="bg-[#F4F4F2] p-2.5 sm:p-3"
                        >
                          <span className="block truncate font-mono text-[9px] tracking-[0.12em] text-[#1C1C1C]/70 uppercase">
                            {metric.label}
                          </span>
                          <span className="font-display text-sm font-bold text-[#1C1C1C] sm:text-base">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <Button
                        type="button"
                        variant="charcoal"
                        size="sm"
                        chamfer
                        technicalCorners
                        onClick={() => handleInspect(project)}
                        className="w-full sm:flex-1"
                        icon={
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        }
                        iconPosition="right"
                      >
                        VIEW DETAILS
                      </Button>

                      {project.demoUrl ? (
                        <Button
                          variant="terracotta"
                          size="sm"
                          chamfer
                          technicalCorners
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:flex-1"
                          icon={
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          }
                          iconPosition="right"
                        >
                          LIVE DEMO
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </ChamferedBox>
            </div>
          ))}
        </div>
      )}

      {/* Lazy-Loaded Off-Screen Project Detail Modal */}
      {hasOpenedModal ? (
        <LazyProjectModal
          project={selectedProject}
          onClose={handleCloseModal}
        />
      ) : null}
    </div>
  );
}
