"use client";

import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ShieldCheck, CreditCard, Truck, Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATALOG_PRODUCTS, FINISH_META } from "@/data/catalog";
import { UI_COPY, formatAed } from "@/data/i18n";
import { PetMascotStage } from "./PetMascotStage";

export function HeroSection() {
  const { lang, addToCart, setCartOpen } = useStore();
  const t = UI_COPY[lang];
  const heroProduct = CATALOG_PRODUCTS[1]; // MQR-01 Monolith Sofa-Corner Sisal Table

  const handleQuickAddHero = () => {
    addToCart({
      key: `${heroProduct.id}-walnut`,
      id: heroProduct.id,
      type: "product",
      nameEn: heroProduct.name.en,
      nameAr: heroProduct.name.ar,
      subtitleEn: FINISH_META.walnut.name.en,
      subtitleAr: FINISH_META.walnut.name.ar,
      priceAed: heroProduct.priceAed,
      image: heroProduct.image,
      finish: "walnut",
    });
    setCartOpen(true);
  };

  const trustItems = [
    {
      icon: ShieldCheck,
      iconClass: "text-[var(--accent-blue)]",
      val: t.hero.stat1Val,
      label: t.hero.stat1Label,
    },
    {
      icon: CreditCard,
      iconClass: "text-[var(--accent-red)]",
      val: t.hero.stat2Val,
      label: t.hero.stat2Label,
    },
    {
      icon: Truck,
      iconClass: "text-[var(--ink)]",
      val: t.hero.stat3Val,
      label: t.hero.stat3Label,
    },
  ];

  return (
    <section
      id="top"
      className="relative w-full bg-[var(--bg)] border-b-[1.5px] border-[var(--border)]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* Primary Editorial Poster Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 lg:gap-8 poster-card p-5 sm:p-8 lg:p-10 bg-[var(--bg)]">
            <div className="flex flex-col gap-4 sm:gap-6 text-start">
              <h1 className="text-display-xl text-[var(--ink)] m-0">
                <span className="block">{t.hero.headlineLine1}</span>
                <span className="block text-[var(--accent-red)]">
                  {t.hero.headlineLine2}
                </span>
              </h1>

              <p className="text-sm sm:text-lg lg:text-xl leading-relaxed text-[var(--ink-muted)] max-w-[54ch] m-0 font-medium">
                {t.hero.subline}
              </p>

              {/* Tactile Pill CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <a
                  href="#kits"
                  className="btn-tactile inline-flex items-center justify-center gap-2 px-5 sm:px-6 min-h-[46px] sm:min-h-[48px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] text-[var(--accent-ink)] text-sm sm:text-base font-bold"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} />
                </a>
                <a
                  href="#catalog"
                  className="btn-tactile inline-flex items-center justify-center gap-2 px-5 sm:px-6 min-h-[46px] sm:min-h-[48px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] hover:bg-[var(--surface)] text-[var(--ink)] text-sm sm:text-base font-bold"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0 rtl:-scale-x-100" strokeWidth={2} />
                </a>
              </div>
            </div>

            {/* Desktop UAE Specification Strip (moved below visual stage on mobile so mascot peeks above 844px fold) */}
            <div className="hidden lg:grid grid-cols-3 gap-3 pt-6 border-t-[1.5px] border-[var(--border)]">
              {trustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.val} className="flex items-start gap-2.5 text-start">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] shrink-0">
                      <Icon className={`w-4 h-4 ${item.iconClass}`} strokeWidth={1.75} />
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-[var(--ink)] tabular-nums">
                        {item.val}
                      </div>
                      <div className="text-xs font-medium text-[var(--ink-muted)] mt-0.5 leading-snug">
                        {item.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Poster Stage: Cursor-Tracking Mascot + Above-Fold Real Product Preview */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex-1">
              <PetMascotStage mode="hero" />
            </div>

            {/* Above-the-fold Architectural Product Anchor Card */}
            <div className="poster-card p-3.5 sm:p-4 bg-[var(--surface-elev)] flex items-center gap-4">
              <Link
                href={`/product/${heroProduct.id}/`}
                className="relative w-24 h-24 sm:w-28 sm:h-24 rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] overflow-hidden shrink-0 bg-[var(--surface)] block"
                aria-label={heroProduct.name[lang]}
              >
                <img
                  src={heroProduct.image}
                  alt={heroProduct.name[lang]}
                  width={224}
                  height={168}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0 text-start">
                <div className="font-mono text-xs font-bold text-[var(--accent-blue)]">
                  {t.hero.previewLabel}
                </div>
                <Link
                  href={`/product/${heroProduct.id}/`}
                  className="block font-display font-bold text-sm sm:text-base text-[var(--ink)] hover:text-[var(--accent-red)] truncate mt-0.5 no-underline py-1"
                >
                  {heroProduct.name[lang]}
                </Link>
                <div className="flex items-center justify-between gap-2 mt-1.5">
                  <span className="font-mono tabular-nums text-sm font-bold text-[var(--ink)]">
                    {formatAed(heroProduct.priceAed, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={handleQuickAddHero}
                    className="btn-tactile inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)] text-xs font-bold cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={2.25} />
                    <span>{t.catalog.addToBag}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile UAE Specification Strip (keeps visual mascot peeking above the 390x844 fold) */}
            <div className="grid lg:hidden grid-cols-1 sm:grid-cols-3 gap-3 poster-card p-4 bg-[var(--surface)]">
              {trustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.val} className="flex items-start gap-2.5 text-start">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] shrink-0">
                      <Icon className={`w-4 h-4 ${item.iconClass}`} strokeWidth={1.75} />
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-[var(--ink)] tabular-nums">
                        {item.val}
                      </div>
                      <div className="text-xs font-medium text-[var(--ink-muted)] mt-0.5 leading-snug">
                        {item.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
