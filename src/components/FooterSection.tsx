"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { UI_COPY } from "@/data/i18n";
import { PetMascotStage } from "./PetMascotStage";
import { FayyLogo } from "./FayyLogo";

export function FooterSection() {
  const { lang, toggleLang } = useStore();
  const t = UI_COPY[lang];

  const [catAwake, setCatAwake] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleWakeCat = () => {
    setCatAwake(true);
    setQuoteIdx((prev) => (prev + 1) % t.footer.catAwakeQuotes.length);
    window.setTimeout(() => {
      setCatAwake(false);
    }, 3200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 650);
  };

  return (
    <footer className="w-full bg-[var(--ink)] text-[var(--accent-ink)] pt-16 pb-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Top Row: Refill Club Signup + Storefront Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Refill Club Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-[var(--radius-card)] border-[1.5px] border-[var(--accent-ink)]/30 bg-white/[0.03] flex flex-col gap-4 text-start">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--accent-ink)] m-0">
              {t.footer.refillTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--accent-ink)]/80 m-0 leading-relaxed max-w-[50ch]">
              {t.footer.refillDesc}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col sm:flex-row gap-2.5 pt-1"
            >
              <label htmlFor="fayy-refill-email" className="sr-only">
                Email
              </label>
              <input
                id="fayy-refill-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder={t.footer.emailPlaceholder}
                className="flex-1 min-h-[48px] px-4 rounded-full border-[1.5px] border-[var(--accent-ink)]/50 bg-[var(--bg)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] text-sm font-medium"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-tactile inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-full border-[1.5px] border-[var(--accent-ink)] bg-[var(--accent-red)] hover:bg-[var(--accent-red-hover)] text-[var(--accent-ink)] text-sm font-extrabold cursor-pointer shrink-0 disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
                    <span>{t.footer.subscribing}</span>
                  </>
                ) : (
                  <>
                    <span>{t.footer.subscribeBtn}</span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" strokeWidth={2} />
                  </>
                )}
              </button>
            </form>

            {status === "success" && (
              <div
                role="status"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-300"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>{t.footer.subscribeSuccess}</span>
              </div>
            )}
            {status === "error" && (
              <div
                role="alert"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>{t.footer.subscribeError}</span>
              </div>
            )}
          </div>

          {/* Navigation + UAE Dispatch Columns */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 text-start">
            <div className="flex flex-col gap-3">
              <div className="font-mono text-xs font-bold uppercase text-[var(--accent-ink)]/65">
                {t.footer.linksTitle}
              </div>
              <nav aria-label="Footer" className="flex flex-col gap-0.5">
                <a
                  href="/#rituals"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[var(--accent-ink)] hover:text-[var(--accent-red)] transition-colors"
                >
                  {t.nav.story}
                </a>
                <a
                  href="/#catalog"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[var(--accent-ink)] hover:text-[var(--accent-red)] transition-colors"
                >
                  {t.nav.catalog}
                </a>
                <a
                  href="/#kits"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[var(--accent-ink)] hover:text-[var(--accent-red)] transition-colors"
                >
                  {t.nav.kits}
                </a>
                <a
                  href="/#proof"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[var(--accent-ink)] hover:text-[var(--accent-red)] transition-colors"
                >
                  {t.nav.proof}
                </a>
                <a
                  href="/about/"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[var(--accent-ink)] hover:text-[var(--accent-red)] transition-colors"
                >
                  {t.nav.about}
                </a>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="inline-flex items-center min-h-[44px] text-start text-sm font-semibold text-[var(--accent-ink)]/80 hover:text-[var(--accent-ink)] transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  {t.footer.langSwitch}
                </button>
              </nav>
            </div>

            <div className="flex flex-col gap-3">
              <div className="font-mono text-xs font-bold uppercase text-[var(--accent-ink)]/65">
                {t.footer.locationsTitle}
              </div>
              <p className="text-sm text-[var(--accent-ink)]/85 leading-relaxed m-0 max-w-[36ch]">
                {t.footer.locationsBody}
              </p>
            </div>
          </div>
        </div>

        {/* Clickable Sleeping-Cat Poster Baseline */}
        <div className="pt-8 border-t-[1.5px] border-[var(--accent-ink)]/25 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-start">
            <a
              href="/"
              dir="ltr"
              aria-label="FAYY | فَيّ Home"
              className="inline-flex items-center min-h-[44px] py-1"
            >
              <FayyLogo theme="dark" variant="horizontal" className="h-10 sm:h-12" />
            </a>
            <p className="text-xs text-[var(--accent-ink)]/75 m-0 max-w-[54ch] leading-relaxed">
              {t.footer.legal}
            </p>
          </div>

          {/* Interactive Clickable Sleeping Cat */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="min-h-[32px] flex items-center justify-center">
              <span
                role="status"
                className={`px-3.5 py-1 rounded-full text-xs font-bold border border-[var(--accent-ink)]/40 transition-opacity duration-200 ${
                  catAwake
                    ? "bg-[var(--accent-red)] text-[var(--accent-ink)] opacity-100"
                    : "bg-white/10 text-[var(--accent-ink)]/85 opacity-100"
                }`}
              >
                {catAwake
                  ? t.footer.catAwakeQuotes[quoteIdx]
                  : t.footer.catPrompt}
              </span>
            </div>

            <button
              type="button"
              onClick={handleWakeCat}
              aria-label={t.footer.catPrompt}
              className="btn-tactile w-64 sm:w-72 cursor-pointer bg-transparent border-0 p-0 focus-visible:rounded-[var(--radius-card)]"
            >
              <PetMascotStage mode="sleeping" awake={catAwake} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
