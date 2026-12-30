"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  CheckCircle2,
  RefreshCw,
  ShoppingBag,
  Loader2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { UI_COPY, formatAed } from "@/data/i18n";
import { BoxCat } from "./CatAnimations";
import { FayyLogo } from "./FayyLogo";

const FREE_DELIVERY_AED = 500;

export function CartDrawer() {
  const {
    lang,
    dir,
    cart,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateQty,
    removeItem,
    clearCart,
  } = useStore();
  const t = UI_COPY[lang];

  const [checkingOut, setCheckingOut] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, setCartOpen]);

  const remaining = Math.max(0, FREE_DELIVERY_AED - cartSubtotal);
  const deliveryProgress = Math.min(100, (cartSubtotal / FREE_DELIVERY_AED) * 100);
  const bnpl = (cartSubtotal / 4).toFixed(2);
  const slideOffset = dir === "rtl" ? "-100%" : "100%";

  const handleCheckout = () => {
    setCheckingOut(true);
    window.setTimeout(() => {
      const code = `FAYY-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderRef(code);
      setCheckingOut(false);
      clearCart();
    }, 750);
  };

  const handleClose = () => {
    setCartOpen(false);
    window.setTimeout(() => setOrderRef(null), 260);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.cart.title}
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[var(--ink)]/55"
          />

          {/* RTL-Mirrored Sliding Drawer */}
          <motion.aside
            initial={{ x: slideOffset }}
            animate={{ x: 0 }}
            exit={{ x: slideOffset }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 w-full max-w-[440px] h-full bg-[var(--bg)] border-s-[1.5px] border-[var(--border)] flex flex-col justify-between text-start"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b-[1.5px] border-[var(--border)] flex items-center justify-between gap-3 bg-[var(--surface-elev)]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[var(--accent-red)]" strokeWidth={2} />
                <h2 className="font-display font-extrabold text-xl text-[var(--ink)] m-0">
                  {t.cart.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="btn-tactile inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] cursor-pointer"
                aria-label={t.quickView.close}
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            {/* Free UAE Delivery Meter */}
            {!orderRef && cart.length > 0 && (
              <div className="px-5 py-3 bg-[var(--surface)] border-b-[1.5px] border-[var(--border)] flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                  <Truck className="w-4 h-4 text-[var(--accent-blue)] shrink-0" strokeWidth={2} />
                  <span>
                    {remaining === 0
                      ? t.cart.freeDeliveryUnlocked
                      : `${formatAed(remaining, lang)} ${t.cart.freeDeliveryRemaining}`}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg)] border border-[var(--border)] overflow-hidden">
                  <div
                    className="h-full w-full bg-[var(--accent-blue)] origin-left rtl:origin-right"
                    style={{
                      transform: `scaleX(${deliveryProgress / 100})`,
                      transition: "transform 240ms var(--ease-out)",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {orderRef ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-8">
                  <BoxCat mood="celebrating" />
                  <div className="inline-flex items-center gap-1.5 font-mono text-sm font-bold px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)]" strokeWidth={2.25} />
                    <span>{orderRef}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-[var(--ink)] m-0">
                    {t.cart.checkoutSuccessTitle}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] max-w-[34ch] m-0 leading-relaxed">
                    {t.cart.checkoutSuccessBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-tactile mt-2 px-6 min-h-[46px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)] text-sm font-bold cursor-pointer"
                  >
                    {t.cart.continueBtn}
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-8">
                  <div dir="ltr">
                    <FayyLogo theme="light" variant="horizontal" className="h-6 opacity-85" />
                  </div>
                  <BoxCat mood="waiting" />
                  <h3 className="font-display font-extrabold text-xl text-[var(--ink)] m-0">
                    {t.cart.emptyTitle}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] max-w-[32ch] m-0 leading-relaxed">
                    {t.cart.emptyBody}
                  </p>
                  <a
                    href="/#kits"
                    onClick={handleClose}
                    className="btn-tactile inline-flex items-center justify-center px-6 min-h-[46px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] text-sm font-bold"
                  >
                    {t.cart.browseBtn}
                  </a>
                </div>
              ) : (
                <ul className="m-0 p-0 list-none flex flex-col gap-3">
                  {cart.map((item) => (
                    <li
                      key={item.key}
                      className="poster-card p-3.5 bg-[var(--surface-elev)] flex gap-3.5"
                    >
                      <img
                        src={item.image}
                        alt={lang === "ar" ? item.nameAr : item.nameEn}
                        width={80}
                        height={80}
                        className="w-20 h-20 rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] object-cover shrink-0 bg-[var(--surface)]"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                        <div>
                          <div className="font-display font-bold text-sm text-[var(--ink)] leading-snug">
                            {lang === "ar" ? item.nameAr : item.nameEn}
                          </div>
                          {(item.subtitleEn || item.subtitleAr) && (
                            <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                              {lang === "ar" ? item.subtitleAr : item.subtitleEn}
                            </div>
                          )}
                          {item.hasRefillPlan && (
                            <div className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-[var(--accent-blue)]">
                              <RefreshCw className="w-3 h-3" strokeWidth={2} />
                              <span>{t.cart.refillBadge}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)]">
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                            </button>
                            <span className="font-mono tabular-nums text-xs font-bold px-2">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-11 h-11 inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-mono tabular-nums text-sm font-bold text-[var(--ink)]">
                              {formatAed(item.priceAed * item.quantity, lang)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={t.cart.remove}
                              className="w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--danger)] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & BNPL */}
            {!orderRef && cart.length > 0 && (
              <div className="p-5 border-t-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--ink-muted)]">
                    {t.cart.subtotal}
                  </span>
                  <span className="font-mono tabular-nums text-2xl font-extrabold text-[var(--ink)]">
                    {formatAed(cartSubtotal, lang)}
                  </span>
                </div>

                <div className="p-3 rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--ink)]">
                    {t.cart.bnplZeroFee}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-[var(--accent-blue)]">
                    {t.catalog.bnplPrefix} {formatAed(Number(bnpl), lang)}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={checkingOut}
                  onClick={handleCheckout}
                  className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 min-h-[50px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] text-[var(--accent-ink)] text-sm font-extrabold cursor-pointer disabled:opacity-70"
                >
                  {checkingOut && (
                    <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
                  )}
                  <span>{t.cart.checkoutBtn}</span>
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
