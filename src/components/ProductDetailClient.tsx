"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  ShoppingBag,
  ShieldCheck,
  Ruler,
  RefreshCw,
  Truck,
  CreditCard,
  Check,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  CATALOG_PRODUCTS,
  FINISH_META,
  getProductGallery,
  resolvePaletteFinish,
  type FinishId,
  type Product,
} from "@/data/catalog";
import { UI_COPY, formatAed } from "@/data/i18n";
import { Navbar } from "./Navbar";
import { FooterSection } from "./FooterSection";
import { CartDrawer } from "./CartDrawer";
import { PeekingCat } from "./CatAnimations";

function ProductBlueprintCard({
  product,
  finish,
}: {
  product: Product;
  finish: FinishId;
}) {
  const { lang } = useStore();
  const finishMeta = FINISH_META[finish];

  return (
    <div className="w-full h-full bg-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between text-start select-none">
      <div className="flex items-center justify-between gap-2 border-b-[1.5px] border-[var(--accent-blue)]/40 pb-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-blue)]">
          MAQAR ARCHITECTURAL ELEVATION · {product.sku}
        </span>
        <span className="font-mono text-xs font-bold text-[var(--ink)]">
          SCALE 1:10
        </span>
      </div>

      {/* Crisp Blueprint Elevation Diagram + Cat Scale Reference */}
      <svg
        viewBox="0 0 560 280"
        className="w-full h-auto my-auto block"
        role="img"
        aria-label={`Architectural elevation diagram for ${product.name[lang]}`}
      >
        {/* Subtle blueprint measurement rules */}
        <line x1="32" y1="234" x2="528" y2="234" stroke="#1F4E96" strokeWidth="1.5" />
        <line x1="32" y1="226" x2="32" y2="242" stroke="#1F4E96" strokeWidth="1.5" />
        <line x1="528" y1="226" x2="528" y2="242" stroke="#1F4E96" strokeWidth="1.5" />

        {/* Product Architectural Silhouette */}
        <g stroke="#1C1C1B" strokeWidth="2.5" fill="none">
          <rect
            x="92"
            y="84"
            width="230"
            height="148"
            rx="8"
            fill={finishMeta.cssVar}
            fillOpacity="0.45"
          />
          {/* Slatted or stepped interior detail lines */}
          {[122, 152, 182, 212, 242, 272, 302].map((x) => (
            <line
              key={x}
              x1={x}
              y1="96"
              x2={x}
              y2="220"
              stroke="#1C1C1B"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          ))}
          {/* Dimension arrows */}
          <line x1="92" y1="58" x2="322" y2="58" stroke="#1F4E96" strokeWidth="1.5" />
          <line x1="92" y1="50" x2="92" y2="66" stroke="#1F4E96" strokeWidth="1.5" />
          <line x1="322" y1="50" x2="322" y2="66" stroke="#1F4E96" strokeWidth="1.5" />
          <line x1="66" y1="84" x2="66" y2="232" stroke="#1F4E96" strokeWidth="1.5" />
          <line x1="58" y1="84" x2="74" y2="84" stroke="#1F4E96" strokeWidth="1.5" />
          <line x1="58" y1="232" x2="74" y2="232" stroke="#1F4E96" strokeWidth="1.5" />
        </g>

        {/* Cute Architectural Cat Scale Reference (32 cm seated) */}
        <g transform="translate(390, 128)">
          <path
            d="M 16 104 C 14 66, 30 48, 50 48 C 70 48, 84 66, 82 104 Z"
            fill="#1C1C1B"
          />
          <polygon points="24,52 20,24 44,40" fill="#1C1C1B" />
          <polygon points="56,40 80,24 76,52" fill="#1C1C1B" />
          <polygon points="27,47 25,31 39,41" fill="#CE1C24" />
          <polygon points="61,41 75,31 73,47" fill="#CE1C24" />
          <circle cx="50" cy="54" r="24" fill="#1C1C1B" />
          <g className="cat-blink">
            <circle cx="41" cy="52" r="5" fill="#F6F4EF" />
            <circle cx="59" cy="52" r="5" fill="#F6F4EF" />
            <circle cx="41" cy="52" r="2.2" fill="#1F4E96" />
            <circle cx="59" cy="52" r="2.2" fill="#1F4E96" />
          </g>
          <polygon points="47,59 53,59 50,62.5" fill="#CE1C24" />
          <path
            d="M 80 100 C 102 98, 108 76, 96 68"
            fill="none"
            stroke="#1C1C1B"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <text
            x="50"
            y="124"
            textAnchor="middle"
            fill="#1F4E96"
            fontFamily="monospace"
            fontSize="11"
            fontWeight="700"
          >
            32 cm CAT SCALE
          </text>
        </g>

        <text
          x="207"
          y="46"
          textAnchor="middle"
          fill="#1F4E96"
          fontFamily="monospace"
          fontSize="12"
          fontWeight="700"
        >
          {product.dimensions}
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t-[1.5px] border-[var(--accent-blue)]/40 text-xs font-mono">
        <span className="inline-flex items-center gap-2 font-bold text-[var(--ink)]">
          <span
            className="w-3.5 h-3.5 rounded-full border border-[var(--ink)]"
            style={{ backgroundColor: finishMeta.cssVar }}
          />
          <span>{finishMeta.name[lang]}</span>
        </span>
        <span className="font-bold text-[var(--accent-red)]">
          {product.depositSafe
            ? lang === "ar"
              ? "آمن لمبلغ التأمين · بدون حفر"
              : "ARTICLE 21 DEPOSIT-SAFE · NO DRILL"
            : lang === "ar"
              ? "تثبيت جداري للفلل والملاك"
              : "VILLA & OWNER-OCCUPIER MOUNT"}
        </span>
      </div>
    </div>
  );
}

export function ProductDetailClient({ product }: { product: Product }) {
  const { lang, dir, activePalette, addToCart, setCartOpen } = useStore();
  const t = UI_COPY[lang];

  const [selectedFinish, setSelectedFinish] = useState<FinishId>(() =>
    resolvePaletteFinish(product, activePalette)
  );
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const gallery = getProductGallery(product);
  const currentView = gallery[activeAngleIdx] ?? gallery[0];
  const finishMeta = FINISH_META[selectedFinish];
  const bnpl = ((product.priceAed * quantity) / 4).toFixed(2);

  // Sync optional ?finish= query parameter on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fin = params.get("finish") as FinishId | null;
    if (fin && product.finishes.includes(fin)) {
      setSelectedFinish(fin);
    }
  }, [product.finishes]);

  // Keyboard gallery navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveAngleIdx((prev) =>
          dir === "rtl"
            ? (prev - 1 + gallery.length) % gallery.length
            : (prev + 1) % gallery.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveAngleIdx((prev) =>
          dir === "rtl"
            ? (prev + 1) % gallery.length
            : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dir, gallery.length]);

  const handleAddToBag = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        key: `${product.id}-${selectedFinish}`,
        id: product.id,
        type: "product",
        nameEn: product.name.en,
        nameAr: product.name.ar,
        subtitleEn: finishMeta.name.en,
        subtitleAr: finishMeta.name.ar,
        priceAed: product.priceAed,
        image: product.image,
        finish: selectedFinish,
        hasRefillPlan: product.category === "refills",
      });
    }
    setJustAdded(true);
    setCartOpen(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const related = CATALOG_PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) =>
      a.category === product.category
        ? -1
        : b.category === product.category
          ? 1
          : 0
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />
      <main className="flex-1">
        <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-8">
          {/* Back Breadcrumb Pill */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/#catalog"
              className="btn-tactile inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] text-sm font-bold text-[var(--ink)] no-underline"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" strokeWidth={2} />
              <span>
                {lang === "ar" ? "العودة إلى ١٥ قطعة" : "Back to All 15 Pieces"}
              </span>
            </Link>

            <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--accent-blue)]">
              {product.sku}
            </span>
          </div>

          {/* Main 2-Column Product Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Multi-Angle Gallery Column */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {/* Primary Angle Viewport */}
              <div className="relative poster-card overflow-hidden bg-[var(--surface)] aspect-[4/3]">
                {currentView.kind === "blueprint" ? (
                  <ProductBlueprintCard
                    product={product}
                    finish={selectedFinish}
                  />
                ) : (
                  <>
                    <img
                      src={currentView.image}
                      alt={`${product.name[lang]} — ${currentView.label[lang]} (${finishMeta.name[lang]})`}
                      width={1152}
                      height={864}
                      style={{
                        filter: finishMeta.imageFilter,
                        transform:
                          currentView.kind === "macro"
                            ? "scale(1.55)"
                            : "scale(1)",
                        transformOrigin:
                          currentView.focalOrigin ?? "center center",
                        transition:
                          "filter 260ms var(--ease-out), transform 340ms var(--ease-out)",
                      }}
                      className="w-full h-full object-cover block"
                    />
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: finishMeta.overlayRgba,
                        mixBlendMode: "multiply",
                        transition: "background-color 260ms var(--ease-out)",
                      }}
                      className="absolute inset-0 pointer-events-none"
                    />
                  </>
                )}

                {/* Prev / Next Angle Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveAngleIdx(
                      (prev) => (prev - 1 + gallery.length) % gallery.length
                    )
                  }
                  aria-label={lang === "ar" ? "الزاوية السابقة" : "Previous angle"}
                  className="btn-tactile absolute top-1/2 -translate-y-1/2 start-3 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)]/95 text-[var(--ink)] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 rtl:rotate-180" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveAngleIdx((prev) => (prev + 1) % gallery.length)
                  }
                  aria-label={lang === "ar" ? "الزاوية التالية" : "Next angle"}
                  className="btn-tactile absolute top-1/2 -translate-y-1/2 end-3 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)]/95 text-[var(--ink)] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 rtl:rotate-180" strokeWidth={2} />
                </button>

                {/* Active Angle Label Pill (hidden on blueprint which has its own header) */}
                {currentView.kind !== "blueprint" && (
                  <div className="absolute top-3 start-3 z-10 pointer-events-none">
                    <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)]/95 text-[var(--ink)]">
                      {currentView.label[lang]}
                    </span>
                  </div>
                )}
              </div>

              {/* Angle Caption Strip */}
              <div className="px-4 py-2.5 rounded-[10px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-3 text-xs text-start">
                <span className="font-medium text-[var(--ink)]">
                  {currentView.caption[lang]}
                </span>
                <span className="font-mono font-bold text-[var(--accent-blue)] shrink-0">
                  {activeAngleIdx + 1} / {gallery.length}
                </span>
              </div>

              {/* 4-Angle Thumbnail Selector */}
              <div
                role="tablist"
                aria-label={lang === "ar" ? "زوايا المنتج" : "Product Angles"}
                className="grid grid-cols-4 gap-3"
              >
                {gallery.map((view, idx) => {
                  const isActive = idx === activeAngleIdx;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveAngleIdx(idx)}
                      className={`btn-tactile relative aspect-[4/3] rounded-[10px] overflow-hidden border-[1.5px] cursor-pointer text-start p-0 bg-[var(--surface-elev)] ${
                        isActive
                          ? "border-[var(--ink)] ring-2 ring-[var(--accent-red)] ring-offset-2"
                          : "border-[var(--border)] opacity-80 hover:opacity-100"
                      }`}
                    >
                      {view.kind === "blueprint" ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-1.5 bg-[var(--bg)] text-[var(--accent-blue)]">
                          <Ruler className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                          <span className="font-mono text-[10px] font-bold mt-1">
                            {lang === "ar" ? "المخطط" : "SPECS"}
                          </span>
                        </div>
                      ) : (
                        <>
                          <img
                            src={view.image}
                            alt={view.label[lang]}
                            width={240}
                            height={180}
                            style={{
                              filter: finishMeta.imageFilter,
                              transform:
                                view.kind === "macro"
                                  ? "scale(1.55)"
                                  : "scale(1)",
                              transformOrigin: view.focalOrigin ?? "center",
                            }}
                            className="w-full h-full object-cover block"
                          />
                          <span
                            aria-hidden="true"
                            style={{
                              backgroundColor: finishMeta.overlayRgba,
                              mixBlendMode: "multiply",
                            }}
                            className="absolute inset-0 pointer-events-none"
                          />
                          <span className="absolute bottom-1.5 start-1.5 px-1.5 py-0.5 rounded bg-[var(--ink)]/85 text-[var(--accent-ink)] font-mono text-[10px] font-bold">
                            0{idx + 1}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Purchase & Architectural Specs Column */}
            <div className="lg:col-span-5 relative flex flex-col gap-6 pt-6 lg:pt-0">
              {/* Peeking Cat perched cleanly on the inner edge away from SKU pill */}
              <div className="hidden lg:block absolute -top-14 start-6 z-20">
                <PeekingCat excitedKey={`${selectedFinish}-${quantity}`} />
              </div>

              <div className="poster-card p-6 sm:p-8 bg-[var(--surface-elev)] flex flex-col gap-6 text-start">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {product.depositSafe && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-blue)] text-[var(--accent-ink)]">
                        <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>{t.catalog.depositSafe}</span>
                      </span>
                    )}
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]">
                      {product.phase === "batch1"
                        ? t.catalog.batch1
                        : t.catalog.phase2}
                    </span>
                  </div>

                  <h1 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight text-[var(--ink)] m-0">
                    {product.name[lang]}
                  </h1>

                  <p className="text-base text-[var(--ink-muted)] leading-relaxed m-0">
                    {product.shortDesc[lang]}
                  </p>
                </div>

                {/* Price + Tabby/Tamara 4x */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b-[1.5px] border-[var(--border-soft)]">
                  <div className="font-mono tabular-nums font-extrabold text-3xl text-[var(--ink)]">
                    {formatAed(product.priceAed * quantity, lang)}
                  </div>
                  <div className="text-end">
                    <div className="font-mono tabular-nums text-sm font-bold text-[var(--accent-blue)]">
                      {t.catalog.bnplPrefix} {bnpl}
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      {t.catalog.vatNote} · Tabby / Tamara 0%
                    </div>
                  </div>
                </div>

                {/* Interactive Finish Selector */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase text-[var(--ink)]">
                      {t.quickView.finishLabel}
                    </span>
                    <span className="text-sm font-bold text-[var(--accent-blue)]">
                      {finishMeta.name[lang]}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.finishes.map((fin) => {
                      const active = selectedFinish === fin;
                      return (
                        <button
                          key={fin}
                          type="button"
                          onClick={() => setSelectedFinish(fin)}
                          aria-pressed={active}
                          className={`btn-tactile inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-full border-[1.5px] text-xs font-bold cursor-pointer ${
                            active
                              ? "border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)]"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-[var(--border)] shrink-0"
                            style={{ backgroundColor: FINISH_META[fin].cssVar }}
                          />
                          <span>{FINISH_META[fin].name[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity + Add to Bag */}
                <div className="flex items-center gap-3 pt-1">
                  <div className="inline-flex items-center rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] h-[52px]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-11 h-full inline-flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-4 h-4" strokeWidth={2} />
                    </button>
                    <span className="font-mono tabular-nums text-sm font-bold px-2.5">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-11 h-full inline-flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" strokeWidth={2} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToBag}
                    className={`btn-tactile flex-1 inline-flex items-center justify-center gap-2 px-6 min-h-[52px] rounded-full border-[1.5px] border-[var(--border)] text-base font-extrabold cursor-pointer ${
                      justAdded
                        ? "bg-[var(--success)] text-[var(--accent-ink)]"
                        : "bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] text-[var(--accent-ink)]"
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-5 h-5" strokeWidth={2.25} />
                        <span>{t.catalog.added}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" strokeWidth={2} />
                        <span>{t.catalog.addToBag}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* UAE Engineering Specifications */}
                <div className="flex flex-col gap-3.5 pt-4 border-t-[1.5px] border-[var(--border-soft)]">
                  <div className="flex items-start gap-3 text-sm">
                    <Ruler className="w-4 h-4 text-[var(--ink-muted)] shrink-0 mt-1" strokeWidth={1.75} />
                    <div>
                      <div className="font-bold text-[var(--ink)]">
                        {t.quickView.dimensions}
                      </div>
                      <div className="font-mono text-xs text-[var(--ink-muted)] mt-0.5">
                        {product.dimensions}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm">
                    <ShieldCheck className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-1" strokeWidth={1.75} />
                    <div>
                      <div className="font-bold text-[var(--ink)]">
                        {t.quickView.uaeEngineering}
                      </div>
                      <div className="text-xs text-[var(--ink-muted)] leading-relaxed mt-0.5">
                        {product.uaeFix[lang]}
                      </div>
                    </div>
                  </div>

                  {product.refillNote && (
                    <div className="flex items-start gap-3 text-sm">
                      <RefreshCw className="w-4 h-4 text-[var(--accent-red)] shrink-0 mt-1" strokeWidth={1.75} />
                      <div>
                        <div className="font-bold text-[var(--ink)]">
                          {t.quickView.refillSystem}
                        </div>
                        <div className="text-xs text-[var(--ink-muted)] leading-relaxed mt-0.5">
                          {product.refillNote[lang]}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <div className="p-3 rounded-[10px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] flex items-center gap-2 text-xs font-bold">
                      <Truck className="w-4 h-4 text-[var(--ink)] shrink-0" strokeWidth={1.75} />
                      <span>
                        {lang === "ar" ? "توصيل ٢٤ ساعة بالإمارات" : "24h Abu Dhabi & Dubai"}
                      </span>
                    </div>
                    <div className="p-3 rounded-[10px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] flex items-center gap-2 text-xs font-bold">
                      <CreditCard className="w-4 h-4 text-[var(--accent-blue)] shrink-0" strokeWidth={1.75} />
                      <span>
                        {lang === "ar" ? "تقسيط ٤ دفعات ٠٪" : "4× Tabby / Tamara 0%"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Complementary Pieces */}
          <div className="pt-10 border-t-[1.5px] border-[var(--border)] flex flex-col gap-6">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ink)] m-0 text-start">
              {lang === "ar" ? "تنسجم أيضاً في شقتك" : "Pairs Cleanly In Your Apartment"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.id}/`}
                  className="group poster-card overflow-hidden bg-[var(--surface-elev)] flex flex-col no-underline text-start"
                >
                  <div className="aspect-[4/3] border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name[lang]}
                      width={600}
                      height={450}
                      loading="lazy"
                      className="product-card-img w-full h-full object-cover block"
                    />
                  </div>
                  <div className="p-4 flex items-baseline justify-between gap-3">
                    <span className="font-display font-extrabold text-base text-[var(--ink)] group-hover:text-[var(--accent-red)]">
                      {item.name[lang]}
                    </span>
                    <span className="font-mono tabular-nums text-sm font-bold text-[var(--ink)] shrink-0">
                      {formatAed(item.priceAed, lang)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
      <CartDrawer />
    </div>
  );
}
