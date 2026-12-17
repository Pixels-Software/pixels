"use client";

import { useEffect, useRef, useState, type JSX } from "react";
import { Calendar, MessageSquare, ShieldCheck } from "lucide-react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import {
  FAQ_LIST,
  STUDIO_DIRECT_CHANNELS,
} from "@/features/home/data/studioData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/utils/cn";

export function FaqSection(): JSX.Element {
  const [activeId, setActiveId] = useState<string>(FAQ_LIST[0]?.id ?? "faq-01");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const openContact = useUiStore((s) => s.openContact);

  const leftCardContentRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const isInitialMountRef = useRef<boolean>(true);

  const activeFaq =
    FAQ_LIST.find((item) => item.id === activeId) ?? FAQ_LIST[0];

  // Sync sticky left telemetry card automatically as user scrolls through open FAQ cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - 160) -
              Math.abs(b.boundingClientRect.top - 160),
          );

        const topEntry = visible[0];
        const faqId = topEntry?.target.getAttribute("data-faq-id");
        if (faqId) {
          setActiveId(faqId);
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: 0.1,
      },
    );

    FAQ_LIST.forEach((item) => {
      const el = cardRefs.current[item.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth GSAP micro-transition on left telemetry card content when activeId updates
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }
    if (prefersReducedMotion || !leftCardContentRef.current) return;

    const gsap = ensureGsapRegistered();
    gsap.killTweensOf(leftCardContentRef.current);
    gsap.fromTo(
      leftCardContentRef.current,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" },
    );
  }, [activeId, prefersReducedMotion]);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#F4F4F2] py-14 2xl:py-24"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#1C1C1C] pb-7 sm:mb-12 sm:pb-8 lg:flex-row lg:items-end">
          <div id="faq-heading">
            <SectionHeader
              index="05"
              eyebrow="QUESTIONS & ANSWERS"
              title="EVERYTHING YOU NEED TO KNOW."
              description="Clear answers about how long projects take, how payments work, full ownership of your files, and support after launch."
            />
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="border border-[#1C1C1C] bg-[#FFFFFF] px-3 py-1.5 font-bold tracking-[0.14em] text-[#1C1C1C] uppercase">
              TOPIC:{" "}
              <span className="font-bold text-terracotta">
                [{activeFaq ? activeFaq.index : "01"} / 0{FAQ_LIST.length}]
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 5-Column Sticky Telemetry & Direct Comms Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <ChamferedBox
              chamfer="tr-bl"
              chamferSize="28px"
              className="relative flex flex-col justify-between bg-[#1C1C1C] p-6 text-[#FFFFFF] sm:p-8"
            >
              <BlueprintGrid tone="dark" showCorners className="opacity-70" />

              <div
                ref={leftCardContentRef}
                className="relative z-10 space-y-6 will-change-transform"
              >
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3.5 font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
                  <span className="text-[#C8C8C8]">
                    {activeFaq
                      ? activeFaq.code
                      : "PROTOCOL // STANDARD SLA"}
                  </span>
                  <span className="bg-terracotta px-2 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                    [{activeFaq ? activeFaq.index : "01"}/0{FAQ_LIST.length}]
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 border border-[#69984b]/60 bg-[#69984b]/15 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#69984b]"
                      aria-hidden="true"
                    />
                    {activeFaq
                      ? activeFaq.slaHighlight
                      : "100% PRINCIPAL GUARANTEE"}
                  </div>

                  <h3 className="font-display text-2xl leading-[1.06] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-3xl">
                    {activeFaq
                      ? activeFaq.leftHeadline
                      : "TRANSPARENT CONTRACTS. PREDICTABLE ENGINEERING."}
                  </h3>

                  <p className="font-mono text-xs leading-relaxed text-[#C8C8C8] sm:text-sm">
                    {activeFaq
                      ? activeFaq.leftSummary
                      : "We eliminate agency ambiguity with fixed milestone deliverables, direct founder communication, and full source-code ownership from day one."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 border-y border-[#FFFFFF]/15 py-4 font-mono text-xs">
                  {(activeFaq?.leftMetrics ?? [
                    { label: "RESPONSE SLA", value: "< 2 HOURS" },
                    { label: "WARRANTY WINDOW", value: "30 DAYS FREE" },
                  ]).map((metric) => (
                    <div
                      key={metric.label}
                      className="flex flex-col gap-2 bg-[#FFFFFF]/5 p-3"
                    >
                      <span className="block text-[9px] tracking-[0.14em] text-[#C8C8C8] uppercase">
                        {metric.label}
                      </span>
                      <span className="font-display text-sm font-bold text-[#FFFFFF] sm:text-base">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-8 space-y-3 pt-4">
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#C8C8C8] uppercase">
                  HAVE A CUSTOM REQUIREMENT? TALK TO US NOW:
                </p>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Button
                    variant="terracotta"
                    size="sm"
                    chamfer
                    technicalCorners
                    href={STUDIO_DIRECT_CHANNELS.whatsappPrimaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ask a question directly on WhatsApp"
                    className="flex-none md:flex-1"
                    icon={
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    }
                    iconPosition="right"
                  >
                    WHATSAPP US
                  </Button>

                  <Button
                    variant="canvas"
                    size="sm"
                    chamfer
                    technicalCorners
                    href={STUDIO_DIRECT_CHANNELS.discoveryCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Book a 15-minute discovery call"
                    className="flex-none md:flex-1"
                    icon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                    iconPosition="right"
                  >
                    BOOK 15-MIN CALL
                  </Button>
                </div>
              </div>
            </ChamferedBox>
          </div>

          {/* Right 7-Column Open Scroll-Linked Protocol Cards */}
          <div className="space-y-5 lg:col-span-7">
            {FAQ_LIST.map((item) => {
              const isActive = item.id === activeId;

              return (
                <article
                  key={item.id}
                  data-faq-id={item.id}
                  ref={(el) => {
                    cardRefs.current[item.id] = el;
                  }}
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "relative cursor-pointer border transition-all duration-200",
                    isActive
                      ? "border-[#1C1C1C] bg-[#FFFFFF] shadow-md"
                      : "border-[#C8C8C8] bg-[#FFFFFF]/80 hover:border-[#1C1C1C]",
                  )}
                >
                  {/* Active left accent rail */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 bottom-0 left-0 w-1.5 transition-opacity duration-200",
                      isActive ? "bg-terracotta opacity-100" : "opacity-0",
                    )}
                  />

                  <div
                    className={cn(
                      "flex items-start justify-between gap-4 border-b px-5 py-4 transition-colors sm:px-7",
                      isActive
                        ? "border-[#1C1C1C] bg-[#1C1C1C] text-[#FFFFFF]"
                        : "border-[#C8C8C8] bg-[#F4F4F2] text-[#1C1C1C]",
                    )}
                  >
                    <div className="flex items-start gap-4 sm:items-center sm:gap-5">
                      <span
                        className={cn(
                          "chamfer-tr-bl inline-flex h-9 min-w-9 shrink-0 items-center justify-center px-2 font-mono text-xs font-bold",
                          isActive
                            ? "bg-terracotta text-[#FFFFFF]"
                            : "border border-[#1C1C1C] bg-[#FFFFFF] text-[#1C1C1C]",
                        )}
                        style={{ ["--chamfer-size" as string]: "8px" }}
                      >
                        {item.index}
                      </span>

                      <div>
                        <span
                          className={cn(
                            "block font-mono text-[10px] font-bold tracking-[0.18em] uppercase",
                            isActive ? "text-[#C8C8C8]" : "text-[#1C1C1C]/70",
                          )}
                        >
                          {item.code}
                        </span>
                        <h3 className="mt-0.5 font-display text-base font-bold tracking-tight uppercase sm:text-xl">
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "hidden shrink-0 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase sm:inline-block",
                        isActive
                          ? "bg-terracotta text-[#FFFFFF]"
                          : "border border-[#1C1C1C]/30 text-[#1C1C1C]/70",
                      )}
                    >
                      {item.slaHighlight}
                    </span>
                  </div>

                  <div className="px-5 py-5 sm:px-7 sm:py-6">
                    <p className="font-mono text-xs leading-relaxed text-[#1C1C1C] sm:text-sm">
                      {item.answer}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8C8C8] pt-4 font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                      <span className="bg-terracotta px-2.5 py-1 text-[#FFFFFF]">
                        {item.deliverablesTag}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openContact();
                        }}
                        className="cursor-pointer text-terracotta underline underline-offset-4 hover:text-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                      >
                        REQUEST CUSTOM QUOTE -&gt;
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
