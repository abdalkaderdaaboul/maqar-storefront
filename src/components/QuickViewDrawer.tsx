"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Plus, Ruler, ShieldCheck, RefreshCw } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { FINISH_META, type FinishId } from "@/data/catalog";
import { UI_COPY, formatAed } from "@/data/i18n";

export function QuickViewDrawer() {
  const {
    lang,
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    setCartOpen,
  } = useStore();
  const t = UI_COPY[lang];
  const [selectedFinish, setSelectedFinish] = useState<FinishId>("sand");

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedFinish(quickViewProduct.finishes[0]);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  const handleAdd = () => {
    if (!quickViewProduct) return;
    addToCart({
      key: `${quickViewProduct.id}-${selectedFinish}`,
      id: quickViewProduct.id,
      type: "product",
      nameEn: quickViewProduct.name.en,
      nameAr: quickViewProduct.name.ar,
      subtitleEn: FINISH_META[selectedFinish].name.en,
      subtitleAr: FINISH_META[selectedFinish].name.ar,
      priceAed: quickViewProduct.priceAed,
      image: quickViewProduct.image,
      finish: selectedFinish,
    });
    setQuickViewProduct(null);
    setCartOpen(true);
  };

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name[lang]}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 bg-[var(--ink)]/55"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 w-full max-w-[760px] max-h-[90vh] overflow-y-auto poster-card bg-[var(--bg)] grid grid-cols-1 md:grid-cols-12 text-start"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label={t.quickView.close}
              className="btn-tactile absolute top-3 end-3 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>

            <div className="md:col-span-5 bg-[var(--surface)] border-b-[1.5px] md:border-b-0 md:border-e-[1.5px] border-[var(--border)]">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name[lang]}
                width={600}
                height={600}
                className="w-full h-full object-cover block min-h-[240px]"
              />
            </div>

            <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs font-bold text-[var(--accent-blue)]">
                  {quickViewProduct.sku}
                </span>
                <h3 className="font-display font-extrabold text-2xl text-[var(--ink)] m-0 pe-10">
                  {quickViewProduct.name[lang]}
                </h3>
                <div className="font-mono tabular-nums font-extrabold text-xl text-[var(--ink)]">
                  {formatAed(quickViewProduct.priceAed, lang)}{" "}
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    · {t.catalog.bnplPrefix}{" "}
                    {(quickViewProduct.priceAed / 4).toFixed(0)}
                  </span>
                </div>
                <p className="text-sm text-[var(--ink-muted)] m-0 leading-relaxed">
                  {quickViewProduct.shortDesc[lang]}
                </p>

                <div className="flex flex-col gap-2.5 pt-2 border-t-[1.5px] border-[var(--border-soft)]">
                  <div className="flex items-start gap-2 text-xs text-[var(--ink)]">
                    <Ruler className="w-4 h-4 text-[var(--ink-muted)] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <div className="font-bold">{t.quickView.dimensions}</div>
                      <div className="font-mono text-[var(--ink-muted)]">
                        {quickViewProduct.dimensions}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-[var(--ink)]">
                    <ShieldCheck className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <div className="font-bold">{t.quickView.uaeEngineering}</div>
                      <div className="text-[var(--ink-muted)]">
                        {quickViewProduct.uaeFix[lang]}
                      </div>
                    </div>
                  </div>
                  {quickViewProduct.refillNote && (
                    <div className="flex items-start gap-2 text-xs text-[var(--ink)]">
                      <RefreshCw className="w-4 h-4 text-[var(--accent-red)] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <div>
                        <div className="font-bold">{t.quickView.refillSystem}</div>
                        <div className="text-[var(--ink-muted)]">
                          {quickViewProduct.refillNote[lang]}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-3 border-t-[1.5px] border-[var(--border)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--ink)]">
                    {t.quickView.finishLabel}:{" "}
                    <span className="text-[var(--ink-muted)]">
                      {FINISH_META[selectedFinish].name[lang]}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {quickViewProduct.finishes.map((fin) => (
                      <button
                        key={fin}
                        type="button"
                        onClick={() => setSelectedFinish(fin)}
                        aria-label={FINISH_META[fin].name[lang]}
                        className={`w-7 h-7 rounded-full border-[1.5px] cursor-pointer ${
                          selectedFinish === fin
                            ? "border-[var(--ink)] ring-2 ring-[var(--accent-red)] ring-offset-1"
                            : "border-[var(--border)]"
                        }`}
                        style={{ backgroundColor: FINISH_META[fin].cssVar }}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] text-[var(--accent-ink)] text-sm font-extrabold cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.25} />
                  <span>{t.catalog.addToBag}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
