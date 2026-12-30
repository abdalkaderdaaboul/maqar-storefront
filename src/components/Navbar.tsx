"use client";

import React, { useState } from "react";
import { Menu, ShoppingBag, X, Languages } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { UI_COPY } from "@/data/i18n";
import { FayyLogo } from "./FayyLogo";

export function Navbar() {
  const { lang, toggleLang, cartCount, setCartOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const navLinks = [
    { href: "/#rituals", label: t.nav.story },
    { href: "/#catalog", label: t.nav.catalog },
    { href: "/#kits", label: t.nav.kits },
    { href: "/#proof", label: t.nav.proof },
    { href: "/about/", label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--bg)]/95 backdrop-blur-sm border-b-[1.5px] border-[var(--border)]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
        {/* Brand Logo Lockup Pill — Horizontal on sm+, Compact Monogram on mobile */}
        <a
          href="/"
          dir="ltr"
          className="btn-tactile inline-flex items-center justify-center px-3.5 sm:px-4 h-11 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] shrink-0"
          aria-label="FAYY | فَيّ Home"
        >
          <span className="hidden sm:inline-flex items-center">
            <FayyLogo theme="light" variant="horizontal" className="h-[26px]" />
          </span>
          <span className="inline-flex sm:hidden items-center">
            <FayyLogo theme="light" variant="compact" className="h-[26px]" />
          </span>
        </a>

        {/* Desktop Tactile Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 p-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="btn-tactile px-4 min-h-[44px] inline-flex items-center rounded-full text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-elev)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language Toggle + Bag Pill + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="btn-tactile inline-flex items-center justify-center gap-1.5 px-3.5 h-11 min-w-[44px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] text-sm font-bold text-[var(--ink)] cursor-pointer"
            aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Languages className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>{t.nav.langToggle}</span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="btn-tactile inline-flex items-center justify-center gap-2 px-4 h-11 min-w-[44px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)] text-sm font-bold cursor-pointer"
            aria-label={`${t.nav.bag} (${cartCount})`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span className="hidden sm:inline">{t.nav.bag}</span>
            <span className="font-mono tabular-nums inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[var(--accent-red)] text-[var(--accent-ink)] text-xs font-bold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="btn-tactile md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] text-[var(--ink)] cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-[1.5px] border-[var(--border)] bg-[var(--bg)] px-4 py-4 flex flex-col gap-3">
          <div dir="ltr" className="px-2 pb-1 flex items-center justify-start">
            <FayyLogo theme="light" variant="horizontal" className="h-6" />
          </div>
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-tactile flex items-center justify-between px-4 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] text-base font-bold text-[var(--ink)]"
              >
                <span>{link.label}</span>
                <span className="w-2 h-2 rounded-full bg-[var(--accent-red)]" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
