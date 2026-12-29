"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useStore } from "@/context/StoreContext";
import { UI_COPY } from "@/data/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function VelocityMarquee() {
  const { lang, dir } = useStore();
  const items = UI_COPY[lang].marquee;
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced || !trackRef.current) return;

      const anim = trackRef.current.getAnimations()[0];
      if (!anim) return;

      let resetTimer: number | undefined;
      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 600, 3.2);
          anim.playbackRate = 1 + velocity;
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            anim.playbackRate = 1;
          }, 160);
        },
      });

      return () => window.clearTimeout(resetTimer);
    },
    { scope: wrapRef, dependencies: [dir] }
  );

  const repeated = [...items, ...items];

  return (
    <section
      ref={wrapRef}
      aria-label="MAQAR Standards"
      className="w-full bg-[var(--ink)] text-[var(--accent-ink)] border-b-[1.5px] border-[var(--border)] py-4 overflow-hidden select-none"
    >
      <div ref={trackRef} className="marquee-track items-center gap-8">
        {repeated.map((phrase, index) => (
          <div
            key={`${phrase}-${index}`}
            className="inline-flex items-center gap-8 shrink-0"
          >
            <span className="font-display font-extrabold text-lg sm:text-xl lg:text-2xl tracking-tight whitespace-nowrap">
              {phrase}
            </span>
            <span
              className="inline-block w-3 h-3 rounded-[2px] bg-[var(--accent-red)] shrink-0"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
