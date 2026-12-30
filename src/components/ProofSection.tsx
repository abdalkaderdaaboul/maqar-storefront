"use client";

import React from "react";
import { ShieldCheck, Sparkles, RefreshCw, CreditCard, MapPin } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { RESIDENT_QUOTES } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { SisalScratchTester } from "@/components/InteractiveCatGames";

const MOAT_ICONS = [ShieldCheck, Sparkles, RefreshCw, CreditCard];

export function ProofSection() {
  const { lang } = useStore();
  const t = UI_COPY[lang];

  return (
    <section
      id="proof"
      className="scroll-mt-20 w-full bg-[var(--bg)] border-b-[1.5px] border-[var(--border)] py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Heading */}
        <div className="text-start flex flex-col gap-3 max-w-[60ch]">
          <h2 className="text-poster-h2 text-[var(--ink)] m-0">
            {t.proof.title}
          </h2>
          <p className="text-base sm:text-lg text-[var(--ink-muted)] m-0 leading-relaxed">
            {t.proof.subtitle}
          </p>
        </div>

        {/* Tilted Polaroid Pull-Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start pt-2">
          {RESIDENT_QUOTES.map((item) => (
            <figure
              key={item.id}
              style={{
                transform: `rotate(${item.tiltDeg}deg)`,
              }}
              className="polaroid-card poster-card p-4 pb-6 bg-[var(--surface-elev)] m-0 flex flex-col gap-4 text-start"
            >
              {/* Polaroid Photo Frame */}
              <div className="relative aspect-[4/3] rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] overflow-hidden bg-[var(--surface)]">
                <img
                  src={item.image}
                  alt={item.neighborhood[lang]}
                  width={640}
                  height={480}
                  loading="lazy"
                  className="w-full h-full object-cover block"
                />
                <span className="absolute bottom-2.5 start-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[11px] font-bold text-[var(--ink)]">
                  <MapPin className="w-3 h-3 text-[var(--accent-red)]" strokeWidth={2} />
                  <span>{item.neighborhood[lang]}</span>
                </span>
              </div>

              {/* Deadpan Pull Quote */}
              <blockquote className="m-0 text-sm sm:text-base font-medium leading-relaxed text-[var(--ink)]">
                &ldquo;{item.quote[lang]}&rdquo;
              </blockquote>

              {/* Tagged UGC Metadata (Blueprint Rule: Apartment + Breed + Kit Tier) */}
              <figcaption className="pt-3 border-t-[1.5px] border-[var(--border-soft)] flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-extrabold text-sm text-[var(--ink)]">
                    {item.resident[lang]}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-blue)]">
                    {item.kitUsed[lang]}
                  </span>
                </div>
                <div className="text-xs text-[var(--ink-muted)] font-medium">
                  {item.petBreed[lang]}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Interactive Cat Game #2: 10-Second Velcro Sisal Scratcher Test */}
        <SisalScratchTester />

        {/* 4 UAE Engineering Moats Strip */}
        <div className="poster-card bg-[var(--surface)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y-[1.5px] sm:divide-y-0 lg:divide-x-[1.5px] rtl:lg:divide-x-reverse divide-[var(--border)] overflow-hidden">
          {t.proof.moats.map((moat, idx) => {
            const Icon = MOAT_ICONS[idx % MOAT_ICONS.length];
            return (
              <div
                key={moat.title}
                className="p-6 flex flex-col gap-3 text-start"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <h3 className="font-display font-extrabold text-base text-[var(--ink)] m-0">
                  {moat.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed m-0">
                  {moat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
