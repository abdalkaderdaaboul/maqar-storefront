"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { UI_COPY } from "@/data/i18n";
import { PetMascotStage } from "./PetMascotStage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ChaptersSection() {
  const { lang, setActiveCategoryFilter } = useStore();
  const t = UI_COPY[lang];
  const chapters = t.chapters.items;

  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
            onUpdate: (self) => {
              const idx = Math.min(
                chapters.length - 1,
                Math.floor(self.progress * chapters.length)
              );
              setActiveIndex(idx);
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [chapters.length] }
  );

  const current = chapters[activeIndex] ?? chapters[0];

  const handleJumpCatalog = (chapterId: string) => {
    const map: Record<string, string> = {
      eat: "dining",
      play: "living",
      rest: "vertical",
    };
    setActiveCategoryFilter(map[chapterId] ?? "all");
  };

  return (
    <section
      id="rituals"
      ref={sectionRef}
      style={{
        backgroundColor: current.bgToken,
        transition: "background-color 380ms var(--ease-out)",
      }}
      className="relative w-full lg:min-h-[210vh] text-[var(--accent-ink)] border-b-[1.5px] border-[var(--border)]"
    >
      <div className="lg:sticky lg:top-[72px] mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:min-h-[calc(100vh-72px)] flex flex-col justify-center gap-8">
        {/* Top Row: Section Heading + Tactile Chapter Switcher Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-poster-h2 text-[var(--accent-ink)] m-0 max-w-[20ch] text-start">
            {t.chapters.sectionTitle}
          </h2>

          <div
            role="tablist"
            aria-label="Daily Rituals"
            className="inline-flex items-center gap-1.5 p-1.5 rounded-full border-[1.5px] border-[var(--accent-ink)]/40 bg-black/15 self-start md:self-auto"
          >
            {chapters.map((ch, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`btn-tactile px-4 sm:px-5 min-h-[44px] rounded-full text-sm font-extrabold cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent-ink)] text-[var(--ink)]"
                      : "text-[var(--accent-ink)] hover:bg-white/10"
                  }`}
                >
                  {ch.verb}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Chapter Poster Frame — Unified Fixed Height Across EAT / PLAY / REST */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch lg:h-[540px]">
          {/* Editorial Copy + Mascot Pose Column */}
          <div className="lg:col-span-6 h-full min-h-[430px] sm:min-h-[460px] lg:min-h-0 flex flex-col justify-between gap-6 p-6 sm:p-8 rounded-[var(--radius-card)] border-[1.5px] border-[var(--accent-ink)]/50 bg-black/10 text-start">
            <div className="flex flex-col gap-4">
              <div className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-none tracking-tight text-[var(--accent-ink)]">
                {current.verb}
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-[var(--accent-ink)] m-0">
                {current.title}
              </h3>

              <p className="text-base sm:text-lg leading-relaxed text-[var(--accent-ink)]/90 max-w-[52ch] m-0">
                {current.body}
              </p>
            </div>

            <div className="flex flex-col gap-5 pt-4 border-t-[1.5px] border-[var(--accent-ink)]/30">
              <div className="font-mono text-xs sm:text-sm font-medium text-[var(--accent-ink)]/90 min-h-[40px] flex items-center">
                {current.spec}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#catalog"
                  onClick={() => handleJumpCatalog(current.id)}
                  className="btn-tactile inline-flex items-center gap-2 px-5 min-h-[46px] rounded-full border-[1.5px] border-[var(--accent-ink)] bg-[var(--accent-ink)] text-[var(--ink)] text-sm font-extrabold"
                >
                  <span>{current.cta}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} />
                </a>

                <div className="w-44 sm:w-48 h-[108px] flex items-end justify-end shrink-0">
                  <PetMascotStage mode={current.mascotMood} className="w-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Photography Frame — Locked Identical Height & Aspect */}
          <div className="lg:col-span-6 h-full aspect-[4/3] lg:aspect-auto rounded-[var(--radius-card)] border-[1.5px] border-[var(--accent-ink)]/50 overflow-hidden bg-[var(--surface)] relative">
            <img
              src={current.image}
              alt={current.title}
              width={960}
              height={720}
              className="w-full h-full object-cover block"
            />
            {/* Chapter Progress Indicator Bars (Bottom — 44px touch targets + GPU scaleX) */}
            <div className="absolute bottom-2 inset-x-4 flex items-center gap-2">
              {chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={ch.verb}
                  className="flex-1 min-h-[44px] flex items-center bg-transparent border-0 p-0 cursor-pointer"
                >
                  <span className="block w-full h-2.5 rounded-full border border-[var(--ink)] overflow-hidden bg-[var(--bg)]/80">
                    <span
                      className="block h-full w-full bg-[var(--ink)] origin-left rtl:origin-right"
                      style={{
                        transform: idx <= activeIndex ? "scaleX(1)" : "scaleX(0)",
                        transition: "transform 280ms var(--ease-out)",
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
