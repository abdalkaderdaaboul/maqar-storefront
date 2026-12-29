"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Eye, Plus, ShieldCheck, RefreshCw, Images } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  APARTMENT_PALETTES,
  CATALOG_PRODUCTS,
  FINISH_META,
  resolvePaletteFinish,
  type FinishId,
  type PaletteId,
  type Product,
  type ProductCategory,
} from "@/data/catalog";
import { UI_COPY, formatAed } from "@/data/i18n";

const CATEGORIES: ProductCategory[] = [
  "all",
  "living",
  "dining",
  "litter",
  "vertical",
  "travel",
  "refills",
];

export function CatalogSection() {
  const {
    lang,
    activePalette,
    setActivePalette,
    activeCategoryFilter,
    setActiveCategoryFilter,
    addToCart,
  } = useStore();
  const t = UI_COPY[lang];

  const [selectedFinishes, setSelectedFinishes] = useState<
    Record<string, FinishId>
  >({});
  const [recentlyAdded, setRecentlyAdded] = useState<Record<string, boolean>>(
    {}
  );

  const filteredProducts = useMemo(() => {
    if (activeCategoryFilter === "all") return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => p.category === activeCategoryFilter);
  }, [activeCategoryFilter]);

  const activePaletteMeta =
    APARTMENT_PALETTES.find((p) => p.id === activePalette) ??
    APARTMENT_PALETTES[0];

  const handleSelectPalette = (palId: PaletteId) => {
    setActivePalette(palId);
    // Clear manual per-card overrides so every product immediately syncs to the selected apartment palette
    setSelectedFinishes({});
  };

  const getProductFinish = (product: Product): FinishId => {
    if (selectedFinishes[product.id]) return selectedFinishes[product.id];
    return resolvePaletteFinish(product, activePalette);
  };

  const handleAdd = (product: Product) => {
    const finish = getProductFinish(product);
    addToCart({
      key: `${product.id}-${finish}`,
      id: product.id,
      type: "product",
      nameEn: product.name.en,
      nameAr: product.name.ar,
      subtitleEn: FINISH_META[finish].name.en,
      subtitleAr: FINISH_META[finish].name.ar,
      priceAed: product.priceAed,
      image: product.image,
      finish,
      hasRefillPlan: product.category === "refills",
    });

    setRecentlyAdded((prev) => ({ ...prev, [product.id]: true }));
    window.setTimeout(() => {
      setRecentlyAdded((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <section
      id="catalog"
      className="scroll-mt-20 w-full bg-[var(--bg)] border-b-[1.5px] border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {/* Header + Apartment Palette Previewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 text-start flex flex-col gap-3">
            <h2 className="text-poster-h2 text-[var(--ink)] m-0">
              {t.catalog.title}
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] max-w-[60ch] m-0 leading-relaxed">
              {t.catalog.subtitle}
            </p>
          </div>

          {/* Interactive 3-Palette UAE Apartment Switcher */}
          <div className="lg:col-span-5 poster-card p-4 bg-[var(--surface)] flex flex-col gap-3 text-start">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase text-[var(--ink)]">
                {t.catalog.paletteLabel}
              </span>
              <span className="font-mono text-xs font-bold text-[var(--accent-blue)] tabular-nums">
                {activePaletteMeta.pilotMix}{" "}
                {lang === "ar" ? "اختيار الإمارات" : "UAE Pilot"}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {APARTMENT_PALETTES.map((pal) => {
                const isSelected = pal.id === activePalette;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectPalette(pal.id)}
                    className={`btn-tactile inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-full border-[1.5px] text-xs font-bold cursor-pointer ${
                      isSelected
                        ? "border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)]"
                        : "border-[var(--border)] bg-[var(--surface-elev)] text-[var(--ink)]"
                    }`}
                  >
                    <span className="inline-flex items-center -space-x-1 rtl:space-x-reverse">
                      {pal.swatches.map((s) => (
                        <span
                          key={s.finish}
                          className="w-3.5 h-3.5 rounded-full border border-[var(--ink)]"
                          style={{ backgroundColor: s.token }}
                        />
                      ))}
                    </span>
                    <span>{pal.name[lang]}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[var(--ink-muted)] m-0 leading-snug">
              {activePaletteMeta.uaeHomes[lang]}
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Product Categories"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategoryFilter === cat;
            const count =
              cat === "all"
                ? CATALOG_PRODUCTS.length
                : CATALOG_PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`btn-tactile inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] text-sm font-bold cursor-pointer ${
                  isActive
                    ? "bg-[var(--accent-red)] text-[var(--accent-ink)]"
                    : "bg-[var(--surface-elev)] text-[var(--ink)] hover:bg-[var(--surface)]"
                }`}
              >
                <span>{t.catalog.categories[cat]}</span>
                <span
                  className={`font-mono text-xs tabular-nums px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-black/20 text-[var(--accent-ink)]"
                      : "bg-[var(--surface)] text-[var(--ink-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric 1.5px-Bordered Poster Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="poster-card p-10 text-center text-[var(--ink-muted)] font-medium">
            {t.catalog.emptyCategory}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {filteredProducts.map((product, idx) => {
              const isWide =
                activeCategoryFilter === "all" &&
                (product.featuredSpan === "wide" || idx === 0 || idx === 1);
              const colSpan = isWide ? "lg:col-span-6" : "lg:col-span-4";
              const chosenFinish = getProductFinish(product);
              const finishMeta = FINISH_META[chosenFinish];
              const bnpl = (product.priceAed / 4).toFixed(0);
              const isAdded = !!recentlyAdded[product.id];
              const productHref = `/product/${product.id}/?finish=${chosenFinish}`;

              return (
                <article
                  key={product.id}
                  className={`group poster-card overflow-hidden flex flex-col justify-between bg-[var(--surface-elev)] ${colSpan}`}
                >
                  {/* Clickable Visual Media Frame -> Full Multi-Angle Product Page */}
                  <Link
                    href={productHref}
                    className="relative block border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden aspect-[4/3]"
                    aria-label={`${product.name[lang]} — ${
                      lang === "ar" ? "عرض الصور والزوايا" : "View product & angles"
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={`${product.name[lang]} (${finishMeta.name[lang]})`}
                      width={800}
                      height={600}
                      loading="lazy"
                      style={{
                        filter: finishMeta.imageFilter,
                        transition:
                          "filter 260ms var(--ease-out), transform 280ms var(--ease-out)",
                      }}
                      className="product-card-img w-full h-full object-cover block"
                    />

                    {/* Calibrated Studio Finish Glaze Overlay */}
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: finishMeta.overlayRgba,
                        mixBlendMode: "multiply",
                        transition: "background-color 260ms var(--ease-out)",
                      }}
                      className="absolute inset-0 pointer-events-none"
                    />

                    {/* Top Overlay Badges */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]">
                        {product.sku}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {product.depositSafe && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-blue)] text-[var(--accent-ink)]">
                            <ShieldCheck className="w-3 h-3" strokeWidth={2} />
                            <span>{t.catalog.depositSafe}</span>
                          </span>
                        )}
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] ${
                            product.phase === "batch1"
                              ? "bg-[var(--bg)] text-[var(--ink)]"
                              : "bg-[var(--ink)] text-[var(--accent-ink)]"
                          }`}
                        >
                          {product.phase === "batch1"
                            ? t.catalog.batch1
                            : t.catalog.phase2}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Finish Indicator + Multi-Angle Hint Pill */}
                    <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)]/95 text-[var(--ink)]">
                        <span
                          className="w-3 h-3 rounded-full border border-[var(--ink)] shrink-0"
                          style={{ backgroundColor: finishMeta.cssVar }}
                        />
                        <span>{finishMeta.name[lang]}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)]">
                        <Images className="w-3 h-3" strokeWidth={2} />
                        <span>{lang === "ar" ? "٤ زوايا" : "4 Views"}</span>
                      </span>
                    </div>
                  </Link>

                  {/* Card Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 text-start">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <Link
                          href={productHref}
                          className="no-underline hover:text-[var(--accent-red)] transition-colors"
                        >
                          <h3 className="font-display font-extrabold text-lg sm:text-xl leading-snug text-[var(--ink)] hover:text-[var(--accent-red)] m-0">
                            {product.name[lang]}
                          </h3>
                        </Link>
                        <div className="text-end shrink-0">
                          <div className="font-mono tabular-nums font-bold text-base sm:text-lg text-[var(--ink)]">
                            {formatAed(product.priceAed, lang)}
                          </div>
                          <div className="font-mono tabular-nums text-[11px] text-[var(--ink-muted)]">
                            {t.catalog.bnplPrefix} {bnpl}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-[var(--ink-muted)] leading-relaxed m-0">
                        {product.shortDesc[lang]}
                      </p>

                      {product.refillNote && (
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)] pt-1">
                          <RefreshCw className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                          <span>{product.refillNote[lang]}</span>
                        </div>
                      )}
                    </div>

                    {/* Finish Swatch Selector + Action Buttons */}
                    <div className="flex flex-col gap-3 pt-3 border-t-[1.5px] border-[var(--border-soft)]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {product.finishes.map((fin) => {
                            const selected = chosenFinish === fin;
                            return (
                              <button
                                key={fin}
                                type="button"
                                onClick={() =>
                                  setSelectedFinishes((prev) => ({
                                    ...prev,
                                    [product.id]: fin,
                                  }))
                                }
                                title={FINISH_META[fin].name[lang]}
                                aria-label={FINISH_META[fin].name[lang]}
                                aria-pressed={selected}
                                className={`w-7 h-7 rounded-full border-[1.5px] cursor-pointer flex items-center justify-center transition-transform duration-150 ${
                                  selected
                                    ? "border-[var(--ink)] ring-2 ring-[var(--accent-red)] ring-offset-1 scale-105"
                                    : "border-[var(--border)]"
                                }`}
                                style={{
                                  backgroundColor: FINISH_META[fin].cssVar,
                                }}
                              />
                            );
                          })}
                        </div>
                        <span className="text-xs font-semibold text-[var(--ink-muted)] truncate">
                          {finishMeta.name[lang]}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`btn-tactile flex-1 inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] text-sm font-bold cursor-pointer ${
                            isAdded
                              ? "bg-[var(--success)] text-[var(--accent-ink)]"
                              : "bg-[var(--ink)] text-[var(--accent-ink)] hover:bg-[var(--accent-red)]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" strokeWidth={2.25} />
                              <span>{t.catalog.added}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" strokeWidth={2.25} />
                              <span>{t.catalog.addToBag}</span>
                            </>
                          )}
                        </button>

                        <Link
                          href={productHref}
                          className="btn-tactile inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-xs font-bold shrink-0"
                          aria-label={`${t.catalog.quickView} ${product.name[lang]}`}
                        >
                          <Eye className="w-4 h-4" strokeWidth={1.75} />
                          <span className="hidden sm:inline">
                            {lang === "ar" ? "عرض المنتج" : "View Page"}
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
