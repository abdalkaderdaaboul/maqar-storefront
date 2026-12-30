"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, RefreshCw, Sparkles, ShoppingBag, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  APARTMENT_PALETTES,
  KIT_TIERS,
  type KitTier,
  type PaletteId,
} from "@/data/catalog";
import { UI_COPY, formatAed } from "@/data/i18n";
import { PeekingCat } from "./CatAnimations";

const KIT_PALETTE_IMAGES: Record<KitTier["id"], Record<PaletteId, string>> = {
  day1: {
    travertine: "/images/welcome-kit.jpg",
    alabaster: "/images/variants/tilted-stoneware-feeder-alabaster.jpg",
    olive: "/images/variants/tilted-stoneware-feeder-olive.jpg",
  },
  signature: {
    travertine: "/images/lounge-cushion.jpg",
    alabaster: "/images/variants/open-top-litter-basin-alabaster.jpg",
    olive: "/images/variants/open-top-litter-basin-olive.jpg",
  },
  "deposit-saver": {
    travertine: "/images/variants/monolith-sisal-post-walnut.jpg",
    alabaster: "/images/variants/credenza-litter-box-alabaster.jpg",
    olive: "/images/variants/no-drill-window-hammock-olive.jpg",
  },
};

export function KitBuilderSection() {
  const { lang, activePalette, setActivePalette, addToCart, setCartOpen } =
    useStore();
  const t = UI_COPY[lang];

  const [selectedTierId, setSelectedTierId] =
    useState<KitTier["id"]>("signature");
  const [tier3Choice, setTier3Choice] = useState<
    "sofa-table" | "window-hammock"
  >("sofa-table");
  const [includeRefill, setIncludeRefill] = useState(true);

  const activeTier =
    KIT_TIERS.find((k) => k.id === selectedTierId) ?? KIT_TIERS[1];
  const paletteObj =
    APARTMENT_PALETTES.find((p) => p.id === activePalette) ??
    APARTMENT_PALETTES[0];
  const kitHeroImage =
    KIT_PALETTE_IMAGES[activeTier.id]?.[activePalette] ?? activeTier.image;

  const totalAed =
    activeTier.priceAed + (includeRefill ? activeTier.refillAddonPriceAed : 0);
  const savingsAed = activeTier.compareAtAed - activeTier.priceAed;
  const bnplInstallment = (totalAed / 4).toFixed(2);

  const handleAddKit = () => {
    const choiceLabelEn =
      activeTier.id === "deposit-saver"
        ? ` · ${
            activeTier.choiceOptions?.find((c) => c.id === tier3Choice)?.label
              .en ?? ""
          }`
        : "";
    const choiceLabelAr =
      activeTier.id === "deposit-saver"
        ? ` · ${
            activeTier.choiceOptions?.find((c) => c.id === tier3Choice)?.label
              .ar ?? ""
          }`
        : "";

    addToCart({
      key: `kit-${activeTier.id}-${activePalette}-${tier3Choice}-${
        includeRefill ? "refill" : "base"
      }`,
      id: activeTier.id,
      type: "kit",
      nameEn: activeTier.name.en,
      nameAr: activeTier.name.ar,
      subtitleEn: `${paletteObj.name.en}${choiceLabelEn}`,
      subtitleAr: `${paletteObj.name.ar}${choiceLabelAr}`,
      priceAed: totalAed,
      image: kitHeroImage,
      palette: activePalette,
      hasRefillPlan: includeRefill,
    });
    setCartOpen(true);
  };

  return (
    <section
      id="kits"
      className="scroll-mt-20 w-full bg-[var(--surface)] border-b-[1.5px] border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {/* Heading + Sliding 3-Tier Pill Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="text-start flex flex-col gap-3 max-w-[58ch]">
            <h2 className="text-poster-h2 text-[var(--ink)] m-0">
              {t.kits.title}
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] m-0 leading-relaxed">
              {t.kits.subtitle}
            </p>
          </div>

          {/* Sliding Spring Tab Selector */}
          <div
            role="tablist"
            aria-label="Apartment Kit Tiers"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] self-start lg:self-auto"
          >
            {KIT_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`relative px-4 sm:px-5 min-h-[44px] rounded-full text-sm font-extrabold cursor-pointer transition-colors duration-150 ${
                    isSelected
                      ? "text-[var(--accent-ink)]"
                      : "text-[var(--ink)] hover:text-[var(--accent-red)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="kit-tab-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--ink)] border border-[var(--border)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
                    <span>{tier.name[lang]}</span>
                    {tier.popular && (
                      <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent-red)]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tier Configurator Poster Card */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-4">
          {/* Playful Peeking Cat perched over the configurator edge */}
          <div className="hidden lg:block absolute -top-11 end-10 z-20">
            <PeekingCat
              excitedKey={`${selectedTierId}-${activePalette}-${includeRefill}`}
            />
          </div>

          {/* Visual + Included Modular SKUs */}
          <div className="lg:col-span-6 poster-card overflow-hidden bg-[var(--surface-elev)] flex flex-col justify-between">
            <div className="relative aspect-[16/10] border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden">
              <img
                src={kitHeroImage}
                alt={`${activeTier.name[lang]} — ${paletteObj.name[lang]}`}
                width={960}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover block"
              />
              <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-xs font-extrabold text-[var(--ink)]">
                  {activeTier.tierBadge[lang]}
                </span>
                {activeTier.popular && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] text-xs font-extrabold">
                    <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
                    <span>{t.kits.mostPopular}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-5 text-start flex-1 justify-between">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ink)] m-0">
                    {activeTier.name[lang]}
                  </h3>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--accent-blue)]">
                    {t.kits.saveLabel} {formatAed(savingsAed, lang)} {t.kits.saveSuffix}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] m-0 leading-relaxed">
                  {activeTier.subtitle[lang]}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t-[1.5px] border-[var(--border-soft)]">
                <div className="text-xs font-extrabold uppercase text-[var(--ink)]">
                  {t.kits.includedTitle}
                </div>
                <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
                  {activeTier.includes.map((inc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm font-medium text-[var(--ink)]"
                    >
                      <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[var(--accent-blue)] text-[var(--accent-ink)] shrink-0">
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                      <span>{inc[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Configurator & Checkout Box (Always Flows Cleanly 1 -> 2 -> 3) */}
          <div className="lg:col-span-6 poster-card p-6 sm:p-8 bg-[var(--bg)] flex flex-col justify-between gap-6 text-start">
            <div className="flex flex-col gap-6">
              {/* Step 1: Pick your kit tier (selected above) + optional Tier 3 flagship choice */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[var(--ink)]">
                    {t.kits.step1}
                  </span>
                  <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]">
                    {activeTier.name[lang]} · {t.kits.step1Hint}
                  </span>
                </div>

                {activeTier.choiceOptions && (
                  <div className="flex flex-col gap-2 pt-1">
                    <div className="text-xs font-bold text-[var(--ink-muted)]">
                      {t.kits.step1ChoiceLabel}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeTier.choiceOptions.map((opt) => {
                        const selected = tier3Choice === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setTier3Choice(opt.id)}
                            className={`btn-tactile p-3.5 rounded-[var(--radius-card)] border-[1.5px] text-start cursor-pointer flex flex-col gap-1 ${
                              selected
                                ? "border-[var(--border)] bg-[var(--accent-blue)] text-[var(--accent-ink)]"
                                : "border-[var(--border)] bg-[var(--surface-elev)] text-[var(--ink)]"
                            }`}
                          >
                            <span className="font-display font-bold text-sm">
                              {opt.label[lang]}
                            </span>
                            <span
                              className={`text-xs ${
                                selected
                                  ? "text-[var(--accent-ink)]/85"
                                  : "text-[var(--ink-muted)]"
                              }`}
                            >
                              {opt.detail[lang]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Step 2: Match your room palette */}
              <div className="flex flex-col gap-3">
                <div className="text-sm font-extrabold text-[var(--ink)]">
                  {t.kits.step2}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {APARTMENT_PALETTES.map((pal) => {
                    const selected = pal.id === activePalette;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setActivePalette(pal.id)}
                        className={`btn-tactile p-3.5 rounded-[var(--radius-card)] border-[1.5px] text-start cursor-pointer flex flex-col gap-2 ${
                          selected
                            ? "border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)]"
                            : "border-[var(--border)] bg-[var(--surface-elev)] text-[var(--ink)]"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          {pal.swatches.map((s) => (
                            <span
                              key={s.finish}
                              className="w-4 h-4 rounded-full border border-[var(--border)]"
                              style={{ backgroundColor: s.token }}
                            />
                          ))}
                        </div>
                        <div className="font-display font-bold text-sm leading-tight">
                          {pal.name[lang]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Add scheduled refills (Optional) */}
              <div className="flex flex-col gap-2.5">
                <div className="text-sm font-extrabold text-[var(--ink)]">
                  {t.kits.step3}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={includeRefill}
                  onClick={() => setIncludeRefill((v) => !v)}
                  className={`btn-tactile w-full p-4 rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] flex items-center justify-between gap-4 cursor-pointer text-start ${
                    includeRefill
                      ? "bg-[var(--surface-elev)]"
                      : "bg-[var(--surface)]/70"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-full border-[1.5px] border-[var(--border)] shrink-0 ${
                        includeRefill
                          ? "bg-[var(--accent-red)] text-[var(--accent-ink)]"
                          : "bg-[var(--bg)] text-[var(--ink)]"
                      }`}
                    >
                      <RefreshCw className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[var(--ink)]">
                        {activeTier.refillAddonLabel[lang]}
                      </div>
                      <div className="font-mono text-xs text-[var(--ink-muted)] mt-0.5 tabular-nums">
                        +{formatAed(activeTier.refillAddonPriceAed, lang)} ·{" "}
                        {t.kits.refillCancelNote}
                      </div>
                    </div>
                  </div>

                  {/* Pill Switch */}
                  <span
                    className={`relative inline-flex w-12 h-7 rounded-full border-[1.5px] border-[var(--border)] p-0.5 shrink-0 transition-colors duration-200 ${
                      includeRefill
                        ? "bg-[var(--accent-red)]"
                        : "bg-[var(--surface)]"
                    }`}
                  >
                    <span
                      className="inline-block w-5 h-5 rounded-full bg-[var(--surface-elev)] border border-[var(--border)] transition-transform duration-200"
                      style={{
                        transform: includeRefill
                          ? lang === "ar"
                            ? "translateX(-20px)"
                            : "translateX(20px)"
                          : "translateX(0px)",
                      }}
                    />
                  </span>
                </button>
              </div>
            </div>

            {/* Pricing Summary + Primary Add CTA */}
            <div className="pt-5 border-t-[1.5px] border-[var(--border)] flex flex-col gap-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[var(--ink-muted)]">
                    {t.kits.checkoutSummaryLabel}
                  </div>
                  <div className="font-mono tabular-nums font-extrabold text-3xl text-[var(--ink)]">
                    {formatAed(totalAed, lang)}
                  </div>
                </div>
                <div className="text-end">
                  <div className="font-mono tabular-nums text-sm font-bold text-[var(--accent-blue)]">
                    {t.catalog.bnplPrefix} {formatAed(Math.round(totalAed / 4), lang)}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)]">
                    {t.catalog.vatNote}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddKit}
                className="btn-tactile w-full inline-flex items-center justify-center gap-2.5 px-6 min-h-[52px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] text-[var(--accent-ink)] text-base font-extrabold cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={2} />
                <span>{t.kits.addKitCta}</span>
              </button>

              <p className="flex items-start gap-2 text-xs text-[var(--ink-muted)] m-0 leading-relaxed">
                <ShieldCheck
                  className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <span>{t.kits.bnplNote}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
