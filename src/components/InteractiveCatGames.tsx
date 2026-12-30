"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Crosshair, RefreshCw, Sparkles, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

/**
 * Interactive Cat Feature #1: Red Laser Dot Chase Stage
 * Placed in #catalog — move cursor or tap anywhere on the glossy apartment floor
 * to guide a red laser dot while the Riso cat tracks, sprints, and pounces.
 */
export function LaserDotChaseStage() {
  const { lang } = useStore();
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  // Laser position in SVG coordinates (viewBox 0 0 720 220)
  const [laser, setLaser] = useState({ x: 520, y: 152 });
  // Cat position in SVG coordinates (follows laser with playful spring lag)
  const [catX, setCatX] = useState(210);
  const [facingRight, setFacingRight] = useState(true);
  const [pouncing, setPouncing] = useState(false);
  const [pounceCount, setPounceCount] = useState(0);
  const [quipIndex, setQuipIndex] = useState(0);
  const [showBurst, setShowBurst] = useState(false);

  const quips =
    lang === "ar"
      ? [
          "مسكت الليزر! والكنباية ما انقرّبت.",
          "٠٪ سجاد بيج. ١٠٠٪ رياضة.",
          "طوّلت عالرخام... بس التأمين بعده سالم.",
          "كمّل! لسه عندي طاقة ٣ ساعات.",
        ]
      : [
          "Laser caught. Bouclé sofa untouched.",
          "0% beige carpet. 100% apartment cardio.",
          "Zero skid marks on the UAE porcelain.",
          "Deposit status: still 100% intact.",
        ];

  const updatePointerToSvg = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(0.08, Math.min(0.92, (clientX - rect.left) / rect.width));
    const ny = Math.max(0.28, Math.min(0.84, (clientY - rect.top) / rect.height));
    return { x: nx * 720, y: ny * 220 };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const pt = updatePointerToSvg(e.clientX, e.clientY);
    if (!pt) return;
    setLaser(pt);
    setFacingRight(pt.x >= catX);
  };

  const triggerPounce = (targetX: number, targetY: number) => {
    setLaser({ x: targetX, y: targetY });
    setFacingRight(targetX >= catX);
    setPouncing(true);
    setShowBurst(true);
    // Cat lands just beside the red dot ready to swat it
    const landedX = Math.max(105, Math.min(615, targetX + (targetX >= catX ? -56 : 56)));
    setCatX(landedX);
    setPounceCount((c) => c + 1);
    setQuipIndex((q) => (q + 1) % quips.length);

    window.setTimeout(() => {
      setPouncing(false);
    }, 420);
    window.setTimeout(() => {
      setShowBurst(false);
    }, 680);
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const pt = updatePointerToSvg(e.clientX, e.clientY);
    if (!pt) return;
    triggerPounce(pt.x, pt.y);
  };

  const handleZapButton = () => {
    // Bounce laser to the opposite side of the room so the cat does a dramatic full-floor sprint
    const nextX = catX < 360 ? 545 + Math.round(Math.random() * 65) : 135 + Math.round(Math.random() * 65);
    const nextY = 128 + Math.round(Math.random() * 44);
    triggerPounce(nextX, nextY);
  };

  // Subtle pupil offset tracking the laser dot
  const dx = laser.x - catX;
  const dy = laser.y - 126;
  const dist = Math.hypot(dx, dy) || 1;
  const pupilX = (dx / dist) * 3.4;
  const pupilY = (dy / dist) * 2.4;

  return (
    <div className="poster-card bg-[var(--surface-elev)] overflow-hidden">
      {/* Header Strip */}
      <div className="px-5 py-3.5 border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-start">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] shrink-0">
            <Crosshair className="w-4 h-4" strokeWidth={2} />
          </span>
          <div>
            <div className="font-display font-extrabold text-sm sm:text-base text-[var(--ink)] leading-tight">
              {lang === "ar"
                ? "اختبار الليزر الأحمر — جرّب تخلّيه يلحقه!"
                : "Red Laser Floor Test — Make Him Sprint."}
            </div>
            <div className="text-xs text-[var(--ink-muted)] font-medium">
              {lang === "ar"
                ? "حرّك الماوس أو اكبس بأي مكان عالبلاط لحتى ينطّ ويمسك النقطة الحمرا."
                : "Move cursor or tap anywhere on the travertine floor to make the cat pounce."}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] font-mono text-xs font-bold text-[var(--ink)] tabular-nums">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-red)]" />
            <span>
              {lang === "ar" ? `قفزات: ${pounceCount}` : `Pounces: ${pounceCount}`}
            </span>
          </span>
          <button
            type="button"
            onClick={handleZapButton}
            className="btn-tactile inline-flex items-center gap-1.5 px-4 min-h-[38px] rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] text-xs font-bold cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{lang === "ar" ? "شغّل الليزر" : "Zap Laser"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Riso Floor Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onClick={handleStageClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleZapButton();
          }
        }}
        aria-label={
          lang === "ar"
            ? "مساحة لعب الليزر مع البسة — اكبس لترمي نقطة الليزر"
            : "Interactive cat laser chase area — click to pounce"
        }
        className="relative w-full h-[210px] sm:h-[230px] bg-[var(--bg)] cursor-crosshair select-none overflow-hidden touch-none"
      >
        {/* Quip Speech Bubble */}
        <AnimatePresence mode="wait">
          {pounceCount > 0 && (
            <motion.div
              key={pounceCount}
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="absolute top-3 start-4 z-10 px-3.5 py-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)] text-xs font-bold pointer-events-none"
            >
              {quips[quipIndex]}
            </motion.div>
          )}
        </AnimatePresence>

        <svg
          viewBox="0 0 720 220"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full block"
          aria-hidden="true"
        >
          {/* Minimal UAE Apartment Floor Horizon + Tile Seams */}
          <line x1="0" y1="158" x2="720" y2="158" stroke="#1C1C1B" strokeWidth="1.5" strokeOpacity="0.22" />
          <line x1="120" y1="158" x2="60" y2="220" stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.14" />
          <line x1="270" y1="158" x2="245" y2="220" stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.14" />
          <line x1="450" y1="158" x2="475" y2="220" stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.14" />
          <line x1="600" y1="158" x2="660" y2="220" stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.14" />

          {/* Silhouette of MAQAR Credenza in background (left) */}
          <g opacity="0.22">
            <rect x="34" y="96" width="112" height="62" rx="4" fill="none" stroke="#1C1C1B" strokeWidth="1.8" />
            <line x1="52" y1="96" x2="52" y2="158" stroke="#1C1C1B" strokeWidth="1.5" />
            <line x1="68" y1="96" x2="68" y2="158" stroke="#1C1C1B" strokeWidth="1.5" />
            <line x1="84" y1="96" x2="84" y2="158" stroke="#1C1C1B" strokeWidth="1.5" />
            <line x1="100" y1="96" x2="100" y2="158" stroke="#1C1C1B" strokeWidth="1.5" />
            <path d="M 116 158 L 116 126 C 116 116, 134 116, 134 126 L 134 158" fill="#1F4E96" />
          </g>

          {/* Silhouette of MAQAR Monolith Sofa Corner (right) */}
          <g opacity="0.22">
            <rect x="596" y="100" width="90" height="58" rx="4" fill="none" stroke="#1C1C1B" strokeWidth="1.8" />
            <rect x="606" y="110" width="46" height="40" rx="2" fill="#1F4E96" />
            <path d="M 658 100 L 686 100 L 686 158" fill="none" stroke="#1C1C1B" strokeWidth="2" />
          </g>

          {/* Animated Riso Black Cat chasing the red laser */}
          <motion.g
            animate={{
              x: catX,
              y: pouncing ? 104 : 124,
            }}
            transition={
              prefersReduced
                ? { duration: 0.1 }
                : { type: "spring", stiffness: 210, damping: 18, mass: 0.85 }
            }
          >
            {/* Floor shadow */}
            <ellipse
              cx="0"
              cy={pouncing ? 78 : 58}
              rx={pouncing ? 42 : 48}
              ry="7"
              fill="#1C1C1B"
              opacity="0.14"
            />

            {/* Flip body horizontally based on chase direction */}
            <g transform={facingRight ? "scale(1, 1)" : "scale(-1, 1)"}>
              {/* Expressive Swishing Tail */}
              <motion.path
                d="M -38 30 C -64 24, -68 -8, -50 -16"
                fill="none"
                stroke="#1C1C1B"
                strokeWidth="9"
                strokeLinecap="round"
                animate={{
                  rotate: pouncing ? [-12, 18, -8] : [-5, 7, -5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: pouncing ? 0.35 : 1.8,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "-38px 30px" }}
              />

              {/* Athletic Crouching / Pouncing Body */}
              <ellipse cx="-6" cy="30" rx="38" ry="22" fill="#1C1C1B" />
              {/* White Chest Bib */}
              <ellipse cx="16" cy="34" rx="11" ry="13" fill="#F6F4EF" />

              {/* Back Paw & Front Reaching Swat Paw */}
              <ellipse cx="-28" cy="50" rx="12" ry="7" fill="#1C1C1B" />
              <motion.g
                animate={
                  pouncing
                    ? { x: 16, y: -6, rotate: -18 }
                    : { x: 0, y: 0, rotate: 0 }
                }
                transition={{ type: "spring", stiffness: 420, damping: 18 }}
              >
                <ellipse cx="26" cy="48" rx="13" ry="7" fill="#1C1C1B" />
                <circle cx="35" cy="48" r="4" fill="#F6F4EF" />
              </motion.g>

              {/* Head + Red Inner Ears */}
              <circle cx="24" cy="4" r="24" fill="#1C1C1B" />
              <polygon points="6,-10 4,-34 22,-18" fill="#1C1C1B" />
              <polygon points="9,-13 8,-28 19,-18" fill="#CE1C24" />
              <polygon points="26,-18 44,-34 42,-10" fill="#1C1C1B" />
              <polygon points="29,-18 40,-28 39,-13" fill="#CE1C24" />

              {/* Wide Laser-Locked Cobalt Eyes */}
              <circle cx="17" cy="2" r="7.5" fill="#F6F4EF" />
              <circle cx="34" cy="2" r="7.5" fill="#F6F4EF" />
              <circle
                cx={17 + (facingRight ? pupilX : -pupilX)}
                cy={2 + pupilY}
                r={pouncing ? 4.4 : 3.5}
                fill="#1F4E96"
              />
              <circle
                cx={34 + (facingRight ? pupilX : -pupilX)}
                cy={2 + pupilY}
                r={pouncing ? 4.4 : 3.5}
                fill="#1F4E96"
              />
              <circle
                cx={18.5 + (facingRight ? pupilX : -pupilX)}
                cy={0.5 + pupilY}
                r="1.3"
                fill="#F6F4EF"
              />
              <circle
                cx={35.5 + (facingRight ? pupilX : -pupilX)}
                cy={0.5 + pupilY}
                r="1.3"
                fill="#F6F4EF"
              />

              {/* Red Nose & Focused Whiskers */}
              <polygon points="25.5,10 22.5,14 28.5,14" fill="#CE1C24" />
              <line x1="42" y1="9" x2="58" y2="6" stroke="#1C1C1B" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="42" y1="14" x2="58" y2="16" stroke="#1C1C1B" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </motion.g>

          {/* Glowing MAQAR Red Laser Dot + Comic Pounce Burst */}
          <motion.g
            animate={{ x: laser.x, y: laser.y }}
            transition={{ type: "spring", stiffness: 600, damping: 32 }}
          >
            {/* Outer laser halo */}
            <motion.circle
              cx="0"
              cy="0"
              r="14"
              fill="#CE1C24"
              opacity="0.22"
              animate={{ scale: [1, 1.35, 1] }}
              transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
            />
            <circle cx="0" cy="0" r="6.5" fill="#CE1C24" stroke="#1C1C1B" strokeWidth="1.2" />
            <circle cx="-1.5" cy="-1.5" r="2" fill="#F6F4EF" />

            {/* Comic Impact Lines on Pounce */}
            {showBurst && (
              <motion.g
                initial={{ scale: 0.4, opacity: 1 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <line x1="-18" y1="-14" x2="-28" y2="-22" stroke="#CE1C24" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="18" y1="-14" x2="28" y2="-22" stroke="#1F4E96" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="0" y1="-20" x2="0" y2="-32" stroke="#1C1C1B" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="20" y1="8" x2="30" y2="12" stroke="#CE1C24" strokeWidth="2.5" strokeLinecap="round" />
              </motion.g>
            )}
          </motion.g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Interactive Cat Feature #2: Velcro Sisal Scratcher & 10-Second Swap Tester
 * Placed in #proof — click or tap the scratching post to let the Riso cat go wild
 * on the Kenya sisal sleeve, watch wear marks appear, then snap a brand-new
 * Velcro refill sleeve on in one click.
 */
export function SisalScratchTester() {
  const { lang } = useStore();
  const prefersReduced = useReducedMotion();

  const [scratches, setScratches] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [isScratching, setIsScratching] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);
  const [purring, setPurring] = useState(false);

  const maxScratches = 8;
  const durability = Math.max(0, Math.round(((maxScratches - scratches) / maxScratches) * 100));
  const needsRefill = scratches >= maxScratches;

  const handleScratch = () => {
    if (isSwapping) return;
    setPurring(false);
    setIsScratching(true);
    setScratches((s) => Math.min(maxScratches, s + 1));
    window.setTimeout(() => setIsScratching(false), 260);
  };

  const handleSwapSleeve = () => {
    setIsSwapping(true);
    window.setTimeout(() => {
      setScratches(0);
      setSwaps((n) => n + 1);
      setIsSwapping(false);
      setPurring(true);
    }, 320);
  };

  const statusLine = (() => {
    if (purring) {
      return lang === "ar"
        ? "بـ ١٠ ثواني رجعت متل الجديدة! الكنباية عم تتنفّس الصعداء."
        : "Fresh Kenya sisal snapped on in 10 seconds. Sofa spared.";
    }
    if (needsRefill) {
      return lang === "ar"
        ? "الغلاف خلّص شغله! اكبس «بدّل الغلاف» وبلا ما ترمي القطعة."
        : "Sleeve shredded! Tap Swap Velcro Sleeve — zero furniture waste.";
    }
    if (scratches > 0) {
      return lang === "ar"
        ? `ممتاز! كل خربشة هون يعني خربشة أقل عالكنباية (${durability}٪ باقي).`
        : `Nice! Every claw mark here is one off your bouclé (${durability}% sleeve left).`;
    }
    return lang === "ar"
      ? "اكبس عالخدّاشة لتخلّي البسة تخربش السيزال الكيني، وبعدين بدّل الغلاف بكبسة."
      : "Tap the sisal post to unleash the claws — then test the 10-second Velcro sleeve swap.";
  })();

  return (
    <div className="poster-card bg-[var(--surface-elev)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
      {/* Left/Start Controls & Live Telemetry */}
      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6 text-start border-b-[1.5px] lg:border-b-0 lg:border-e-[1.5px] border-[var(--border)]">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-blue)] text-[var(--accent-ink)] text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} />
              <span>{lang === "ar" ? "تجربة تفاعلية · سيزال كيني" : "Interactive Test · Kenya Sisal"}</span>
            </span>
            {swaps > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] font-bold text-[var(--ink)] tabular-nums">
                <Sparkles className="w-3 h-3 text-[var(--accent-red)]" strokeWidth={2} />
                <span>
                  {lang === "ar" ? `تأمينات محمية: ${swaps}` : `Deposits Saved: ${swaps}`}
                </span>
              </span>
            )}
          </div>

          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ink)] m-0 leading-tight">
            {lang === "ar"
              ? "جرّب خربشة السيزال وتبديل الغلاف بـ ١٠ ثواني."
              : "Test the 10-Second Velcro Sisal Refill."}
          </h3>

          <p className="text-sm sm:text-base text-[var(--ink-muted)] m-0 leading-relaxed max-w-[54ch]">
            {statusLine}
          </p>
        </div>

        {/* Wear Meter + Tactile Action Buttons */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-[var(--ink)]">
                {lang === "ar" ? "عمر غلاف السيزال الحالي" : "VELCRO SISAL SLEEVE HEALTH"}
              </span>
              <span
                className={
                  needsRefill ? "text-[var(--accent-red)]" : "text-[var(--accent-blue)]"
                }
              >
                {durability}%
              </span>
            </div>
            <div className="h-3 w-full rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] overflow-hidden p-0.5">
              <motion.div
                className="h-full rounded-full"
                animate={{
                  width: `${durability}%`,
                  backgroundColor:
                    durability <= 25 ? "#CE1C24" : durability <= 55 ? "#1F4E96" : "#1C1C1B",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleScratch}
              disabled={needsRefill}
              className={`btn-tactile inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] text-sm font-bold cursor-pointer ${
                needsRefill
                  ? "bg-[var(--surface)] text-[var(--ink-muted)] opacity-55 cursor-not-allowed"
                  : "bg-[var(--ink)] text-[var(--accent-ink)]"
              }`}
            >
              <span>{lang === "ar" ? "خربِش السيزال!" : "Unleash Claws!"}</span>
            </button>

            <button
              type="button"
              onClick={handleSwapSleeve}
              disabled={scratches === 0 && !purring}
              className={`btn-tactile inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full border-[1.5px] border-[var(--border)] text-sm font-bold cursor-pointer ${
                needsRefill
                  ? "bg-[var(--accent-red)] text-[var(--accent-ink)]"
                  : scratches > 0
                    ? "bg-[var(--accent-blue)] text-[var(--accent-ink)]"
                    : "bg-[var(--bg)] text-[var(--ink-muted)] opacity-60 cursor-not-allowed"
              }`}
            >
              <RefreshCw
                className={`w-4 h-4 ${isSwapping ? "animate-spin" : ""}`}
                strokeWidth={2}
              />
              <span>
                {lang === "ar" ? "بدّل غلاف السيزال (١٠ ثواني)" : "Swap Velcro Sleeve (10s)"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Right/End Interactive Riso Scratching Post Stage */}
      <div
        onClick={needsRefill ? handleSwapSleeve : handleScratch}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (needsRefill) handleSwapSleeve();
            else handleScratch();
          }
        }}
        aria-label={
          lang === "ar"
            ? "خدّاشة السيزال التفاعلية — اكبس للخربشة أو تبديل الغلاف"
            : "Interactive sisal scratching post — click to scratch or swap sleeve"
        }
        className="lg:col-span-5 relative min-h-[250px] bg-[var(--surface)] flex items-center justify-center p-4 cursor-pointer select-none overflow-hidden"
      >
        <svg viewBox="0 0 360 240" className="w-full max-w-[360px] h-auto block" aria-hidden="true">
          {/* Floor line */}
          <line x1="20" y1="214" x2="340" y2="214" stroke="#1C1C1B" strokeWidth="2" />

          {/* Architectural Walnut Frame Base & Top Cap of MAQAR Monolith Post */}
          <rect x="206" y="198" width="96" height="16" rx="3" fill="#5C4636" stroke="#1C1C1B" strokeWidth="2" />
          <rect x="218" y="34" width="72" height="14" rx="3" fill="#5C4636" stroke="#1C1C1B" strokeWidth="2" />

          {/* Replaceable Velcro Sisal Sleeve (slides out & snaps in on swap!) */}
          <motion.g
            animate={
              isSwapping
                ? { x: 80, opacity: 0 }
                : isScratching && !prefersReduced
                  ? { x: [0, 3, -2, 0] }
                  : { x: 0, opacity: 1 }
            }
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
          >
            {/* Sisal cylinder */}
            <rect
              x="224"
              y="48"
              width="60"
              height="150"
              rx="4"
              fill="#D5CBB8"
              stroke="#1C1C1B"
              strokeWidth="2"
            />
            {/* Horizontal woven sisal ribs */}
            {[64, 80, 96, 112, 128, 144, 160, 176].map((y) => (
              <line
                key={y}
                x1="226"
                y1={y}
                x2="282"
                y2={y}
                stroke="#1C1C1B"
                strokeWidth="1.2"
                strokeOpacity="0.28"
              />
            ))}
            {/* Velcro Side Seam */}
            <line
              x1="276"
              y1="52"
              x2="276"
              y2="194"
              stroke="#1F4E96"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />

            {/* Progressive Claw Scratch Marks appear as user scratches! */}
            {Array.from({ length: scratches }).map((_, i) => {
              const yStart = 66 + (i % 4) * 28;
              const xOff = i >= 4 ? 14 : 0;
              return (
                <g key={i}>
                  <line
                    x1={230 + xOff}
                    y1={yStart}
                    x2={252 + xOff}
                    y2={yStart + 22}
                    stroke="#CE1C24"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <line
                    x1={238 + xOff}
                    y1={yStart - 2}
                    x2={260 + xOff}
                    y2={yStart + 20}
                    stroke="#1C1C1B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
          </motion.g>

          {/* Flying Sisal Lint Flecks on each scratch */}
          {isScratching && !prefersReduced && (
            <motion.g
              initial={{ opacity: 1, x: 0, y: 0 }}
              animate={{ opacity: 0, x: -24, y: 18 }}
              transition={{ duration: 0.28 }}
            >
              <circle cx="218" cy="108" r="3" fill="#CE1C24" />
              <circle cx="212" cy="126" r="2.5" fill="#1F4E96" />
              <circle cx="222" cy="142" r="2.8" fill="#1C1C1B" />
            </motion.g>
          )}

          {/* Expressive Standing Riso Cat scratching the post */}
          <motion.g
            animate={
              isScratching && !prefersReduced
                ? { y: [0, -6, 2, 0] }
                : purring
                  ? { y: [0, -2, 0] }
                  : { y: 0 }
            }
            transition={{ duration: purring ? 1.8 : 0.25, repeat: purring ? Infinity : 0 }}
          >
            {/* Happy curving tail */}
            <path
              d="M 106 186 C 72 182, 62 146, 82 126"
              fill="none"
              stroke="#1C1C1B"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Upright stretched cat torso */}
            <path
              d="M 104 212 C 102 150, 122 108, 152 108 C 176 108, 186 150, 184 212 Z"
              fill="#1C1C1B"
            />
            {/* White tummy oval */}
            <ellipse cx="152" cy="166" rx="18" ry="28" fill="#F6F4EF" />

            {/* Two animated scratching paws reaching onto the sisal sleeve */}
            <motion.g
              animate={
                isScratching && !prefersReduced
                  ? { y: [-12, 10, -8] }
                  : { y: 0 }
              }
              transition={{ duration: 0.24 }}
            >
              <line x1="170" y1="126" x2="222" y2="108" stroke="#1C1C1B" strokeWidth="12" strokeLinecap="round" />
              <circle cx="224" cy="108" r="6" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="1.5" />
            </motion.g>
            <motion.g
              animate={
                isScratching && !prefersReduced
                  ? { y: [10, -10, 6] }
                  : { y: 0 }
              }
              transition={{ duration: 0.24 }}
            >
              <line x1="174" y1="146" x2="222" y2="138" stroke="#1C1C1B" strokeWidth="12" strokeLinecap="round" />
              <circle cx="224" cy="138" r="6" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="1.5" />
            </motion.g>

            {/* Cat Head */}
            <circle cx="152" cy="84" r="28" fill="#1C1C1B" />
            {/* Ears */}
            <polygon points="128,68 124,40 146,58" fill="#1C1C1B" />
            <polygon points="131,64 129,48 142,59" fill="#CE1C24" />
            <polygon points="158,58 180,40 176,68" fill="#1C1C1B" />
            <polygon points="162,59 175,48 173,64" fill="#CE1C24" />

            {/* Eyes: Happy Purring Arcs after fresh swap, Excited Wide Eyes while scratching */}
            {purring ? (
              <g>
                <path d="M 136 82 Q 143 75 150 82" fill="none" stroke="#F6F4EF" strokeWidth="3" strokeLinecap="round" />
                <path d="M 156 82 Q 163 75 170 82" fill="none" stroke="#F6F4EF" strokeWidth="3" strokeLinecap="round" />
              </g>
            ) : (
              <g>
                <circle cx="143" cy="82" r="7.5" fill="#F6F4EF" />
                <circle cx="163" cy="82" r="7.5" fill="#F6F4EF" />
                <circle cx="146" cy="82" r="3.8" fill="#1F4E96" />
                <circle cx="166" cy="82" r="3.8" fill="#1F4E96" />
              </g>
            )}

            {/* Red Nose */}
            <polygon points="153,91 149,96 157,96" fill="#CE1C24" />
          </motion.g>

          {/* Floating Purr Badges after fresh sleeve swap */}
          {purring && (
            <motion.g
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <text
                x="112"
                y="34"
                fill="#CE1C24"
                fontFamily="monospace"
                fontSize="13"
                fontWeight="800"
              >
                {lang === "ar" ? "خررر ✦" : "PURRR ✦"}
              </text>
            </motion.g>
          )}
        </svg>
      </div>
    </div>
  );
}
