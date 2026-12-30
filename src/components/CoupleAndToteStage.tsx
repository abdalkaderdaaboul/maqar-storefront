"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Heart, Sparkles, UtensilsCrossed, Wand2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

type SceneMode = "cuddle-sandy" | "cuddle-aboud" | "wand-play" | "bowl-inspect";

/**
 * Interactive Couple & Cat Riso Poster Stage — "Aboud, Sandy & Tote"
 * Built for the /about page in MAQAR's flat 3-color editorial Riso language.
 * - Cursor eye-tracking across Aboud, Sandy, and Tote
 * - Click Aboud, Sandy, Tote, or the bowl directly (or use the tactile action pills)
 * - Tote hops between laps, leaps for the turned-ash linen wand, or inspects the 780g bowl
 */
export function CoupleAndToteStage() {
  const { lang } = useStore();
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<SceneMode>("cuddle-sandy");
  const [interactions, setInteractions] = useState(0);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [wandSwingKey, setWandSwingKey] = useState(0);

  const triggerMode = (next: SceneMode) => {
    setMode(next);
    setInteractions((n) => n + 1);
    if (next === "wand-play") {
      setWandSwingKey((k) => k + 1);
    }
  };

  const cycleCuddle = () => {
    triggerMode(mode === "cuddle-sandy" ? "cuddle-aboud" : "cuddle-sandy");
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setEyeOffset({
      x: Math.max(-2.6, Math.min(2.6, nx * 2.6)),
      y: Math.max(-1.8, Math.min(1.8, ny * 1.8)),
    });
  };

  // Tote coordinates per interactive mode (SVG viewBox 0 0 640 340)
  const totePos: Record<SceneMode, { x: number; y: number; scaleX: number }> = {
    "cuddle-sandy": { x: 372, y: 204, scaleX: -1 },
    "cuddle-aboud": { x: 256, y: 204, scaleX: 1 },
    "wand-play": { x: 162, y: 224, scaleX: 1 },
    "bowl-inspect": { x: 472, y: 252, scaleX: 1 },
  };

  const currentPos = totePos[mode];
  const isPurring = mode === "cuddle-sandy" || mode === "cuddle-aboud";
  const isPlaying = mode === "wand-play";
  const isInspecting = mode === "bowl-inspect";

  const caption = (() => {
    if (mode === "cuddle-sandy") {
      return lang === "ar"
        ? "توت متكّي بحضن ساندي... والكنباية ما عليها ولا خربشة."
        : "Tote claimed Sandy's lap. Bouclé sofa still 100% unscathed.";
    }
    if (mode === "cuddle-aboud") {
      return lang === "ar"
        ? "عبود: المهم ما في سجاد بيج بهالصالون. توت: موافق ١٠٠٪."
        : "Aboud: Still zero beige carpet in this living room. Tote: Approved.";
    }
    if (mode === "wand-play") {
      return lang === "ar"
        ? "عصاية الخشب مع الشراشيب الكتّان... توت نسي إنو في كنباية أصلاً!"
        : "Turned-ash linen wand deployed — Tote completely forgot the sofa exists.";
    }
    return lang === "ar"
      ? "فحص الجودة من توت: صحن الـ ٧٨٠ غرام ثابت عالبورسلان وما تزحلق ولا ملّي."
      : "Tote quality inspection: 780g stoneware bowl moved 0 mm on glossy tile.";
  })();

  return (
    <div className="poster-card bg-[var(--surface-elev)] overflow-hidden">
      {/* Top Studio Header Bar */}
      <div className="px-5 py-3.5 border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-start">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] shrink-0">
            <Heart className="w-4 h-4" strokeWidth={2} />
          </span>
          <div>
            <div className="font-display font-extrabold text-sm sm:text-base text-[var(--ink)] leading-tight">
              {lang === "ar"
                ? "شقة عبود وساندي وتوت — أبوظبي"
                : "Aboud, Sandy & Tote's Living Room — Abu Dhabi"}
            </div>
            <div className="text-xs text-[var(--ink-muted)] font-medium">
              {lang === "ar"
                ? "اكبس ع عبود أو ساندي أو توت أو الصحن لتشوف كيف منختبر كل قطعة بالبيت."
                : "Click Aboud, Sandy, Tote, or the bowl — or tap an action below."}
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--bg)] font-mono text-xs font-bold text-[var(--ink)] tabular-nums">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent-blue)]" strokeWidth={2} />
          <span>
            {lang === "ar"
              ? `موافقات توت: ${Math.max(1, interactions)}`
              : `Tote Approvals: ${Math.max(1, interactions)}`}
          </span>
        </span>
      </div>

      {/* Interactive Riso Poster Canvas */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        className="relative w-full bg-[var(--bg)] select-none overflow-hidden"
      >
        {/* Live Banter Speech Pill */}
        <div className="px-4 pt-3 flex justify-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${interactions}`}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--accent-ink)] text-xs font-bold max-w-full"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent-red)] shrink-0" />
              <span className="truncate sm:whitespace-normal">{caption}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <svg
          viewBox="0 0 640 320"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block max-h-[380px]"
          role="img"
          aria-label={
            lang === "ar"
              ? "رسمة تفاعلية لعبود وساندي وقطهم توت في شقتهم بأبوظبي"
              : "Interactive illustration of Aboud, Sandy, and their cat Tote in their Abu Dhabi apartment"
          }
        >
          {/* Floor-to-ceiling Abu Dhabi high-rise window backdrop */}
          <rect x="40" y="18" width="560" height="236" rx="10" fill="#EFECE4" stroke="#1C1C1B" strokeWidth="1.5" />
          {/* Window mullions */}
          <line x1="210" y1="18" x2="210" y2="254" stroke="#1C1C1B" strokeWidth="1.2" strokeOpacity="0.22" />
          <line x1="430" y1="18" x2="430" y2="254" stroke="#1C1C1B" strokeWidth="1.2" strokeOpacity="0.22" />
          {/* Minimal Abu Dhabi skyline towers + warm sun */}
          <circle cx="536" cy="64" r="22" fill="#CE1C24" opacity="0.18" />
          <rect x="78" y="88" width="32" height="110" fill="#D5CBB8" opacity="0.55" />
          <rect x="118" y="64" width="26" height="134" fill="#D5CBB8" opacity="0.45" />
          <rect x="466" y="78" width="30" height="120" fill="#D5CBB8" opacity="0.5" />
          <rect x="504" y="102" width="38" height="96" fill="#D5CBB8" opacity="0.4" />

          {/* Travertine stone apartment floor */}
          <rect x="0" y="254" width="640" height="66" fill="#F6F4EF" />
          <line x1="0" y1="254" x2="640" y2="254" stroke="#1C1C1B" strokeWidth="1.8" />
          <line x1="150" y1="254" x2="108" y2="320" stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.16" />
          <line x1="320" y1="254" x2="320" y2="320" stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.16" />
          <line x1="490" y1="254" x2="532" y2="320" stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.16" />

          {/* Warm Cream Bouclé Sofa */}
          <g>
            {/* Sofa backrest */}
            <rect x="172" y="138" width="288" height="104" rx="18" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="2" />
            {/* Left & right armrests */}
            <rect x="160" y="176" width="32" height="78" rx="12" fill="#EFECE4" stroke="#1C1C1B" strokeWidth="2" />
            <rect x="440" y="176" width="32" height="78" rx="12" fill="#EFECE4" stroke="#1C1C1B" strokeWidth="2" />
            {/* Sofa seat cushion */}
            <rect x="188" y="206" width="256" height="48" rx="10" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="2" />
            {/* Walnut sofa legs */}
            <rect x="174" y="254" width="12" height="10" rx="2" fill="#5C4636" stroke="#1C1C1B" strokeWidth="1.5" />
            <rect x="446" y="254" width="12" height="10" rx="2" fill="#5C4636" stroke="#1C1C1B" strokeWidth="1.5" />
          </g>

          {/* MAQAR Monolith Sofa-Corner Sisal Table protecting the left armrest */}
          <g>
            <rect x="136" y="174" width="46" height="84" rx="4" fill="#5C4636" stroke="#1C1C1B" strokeWidth="2" />
            {/* Sisal panel */}
            <rect x="142" y="186" width="32" height="62" rx="2" fill="#D5CBB8" stroke="#1C1C1B" strokeWidth="1.5" />
            {[196, 206, 216, 226, 236].map((y) => (
              <line key={y} x1="144" y1={y} x2="172" y2={y} stroke="#1C1C1B" strokeWidth="1" strokeOpacity="0.32" />
            ))}
            {/* C-top overhanging armrest */}
            <rect x="136" y="168" width="58" height="10" rx="3" fill="#5C4636" stroke="#1C1C1B" strokeWidth="2" />
          </g>

          {/* ==================== ABOUD (Left on Sofa — Clickable!) ==================== */}
          <g
            onClick={() => triggerMode("wand-play")}
            className="cursor-pointer"
          >
            {/* Aboud's Cobalt Crewneck Sweater */}
            <path
              d="M 218 214 C 218 164, 240 150, 264 150 C 288 150, 306 166, 306 214 Z"
              fill="#1F4E96"
              stroke="#1C1C1B"
              strokeWidth="2"
            />
            {/* Collar detail */}
            <path d="M 250 152 Q 262 162 274 152" fill="none" stroke="#F6F4EF" strokeWidth="2.5" strokeLinecap="round" />

            {/* Aboud's Head */}
            <circle cx="262" cy="120" r="24" fill="#F2D7BC" stroke="#1C1C1B" strokeWidth="2" />
            {/* Hair */}
            <path
              d="M 238 118 C 237 96, 254 88, 274 92 C 286 95, 290 108, 286 118 C 280 107, 254 105, 238 118 Z"
              fill="#1C1C1B"
            />
            {/* Neat short beard */}
            <path
              d="M 244 128 C 246 144, 278 144, 280 128 C 273 136, 251 136, 244 128 Z"
              fill="#1C1C1B"
            />
            {/* Eyes tracking cursor */}
            <circle cx="254" cy="118" r="3.5" fill="#F6F4EF" />
            <circle cx="271" cy="118" r="3.5" fill="#F6F4EF" />
            <circle cx={254 + eyeOffset.x * 0.55} cy={118 + eyeOffset.y * 0.55} r="2" fill="#1C1C1B" />
            <circle cx={271 + eyeOffset.x * 0.55} cy={118 + eyeOffset.y * 0.55} r="2" fill="#1C1C1B" />
            {/* Warm smile */}
            <path d="M 256 130 Q 262 135 269 130" fill="none" stroke="#F6F4EF" strokeWidth="2" strokeLinecap="round" />

            {/* Aboud's Arm — holds up MAQAR botanical teaser wand in wand-play mode! */}
            <motion.g
              key={wandSwingKey}
              animate={
                isPlaying && !prefersReduced
                  ? { rotate: [-14, 14, -8, 6, 0] }
                  : mode === "cuddle-aboud" && !prefersReduced
                    ? { rotate: [0, 4, 0] }
                    : { rotate: 0 }
              }
              transition={{ duration: isPlaying ? 0.9 : 1.4, repeat: isPlaying ? 1 : 0 }}
              style={{ transformOrigin: "234px 176px" }}
            >
              <path
                d={isPlaying ? "M 232 174 L 194 148" : "M 232 174 L 246 202"}
                stroke="#1F4E96"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <circle cx={isPlaying ? 192 : 247} cy={isPlaying ? 147 : 203} r="6.5" fill="#F2D7BC" stroke="#1C1C1B" strokeWidth="1.6" />

              {/* Turned-Ash Teaser Wand + Red-Tipped Linen Tassel */}
              {isPlaying && (
                <g>
                  <line x1="190" y1="146" x2="122" y2="108" stroke="#D4C3A8" strokeWidth="4.5" strokeLinecap="round" />
                  <line x1="190" y1="146" x2="122" y2="108" stroke="#1C1C1B" strokeWidth="1.2" strokeLinecap="round" />
                  <path
                    d="M 122 108 Q 134 142 152 174"
                    fill="none"
                    stroke="#1C1C1B"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {/* Dangling Linen Tassel */}
                  <polygon points="152,174 142,196 162,196" fill="#CE1C24" stroke="#1C1C1B" strokeWidth="1.5" />
                  <circle cx="152" cy="174" r="4" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="1.5" />
                </g>
              )}
            </motion.g>
          </g>

          {/* ==================== SANDY (Right on Sofa — Clickable!) ==================== */}
          <g
            onClick={() => triggerMode("cuddle-sandy")}
            className="cursor-pointer"
          >
            {/* Wavy Hair Behind Head */}
            <path
              d="M 342 114 C 334 146, 336 170, 348 176 L 398 176 C 410 170, 412 146, 404 114 C 402 90, 346 90, 342 114 Z"
              fill="#1C1C1B"
            />
            {/* Sandy's MAQAR Red Knit Sweater */}
            <path
              d="M 332 214 C 332 164, 350 150, 373 150 C 396 150, 414 166, 414 214 Z"
              fill="#CE1C24"
              stroke="#1C1C1B"
              strokeWidth="2"
            />
            {/* Turtleneck fold */}
            <rect x="362" y="142" width="22" height="12" rx="4" fill="#CE1C24" stroke="#1C1C1B" strokeWidth="1.8" />

            {/* Sandy's Face */}
            <circle cx="373" cy="122" r="22" fill="#F5DFC6" stroke="#1C1C1B" strokeWidth="2" />
            {/* Hair bangs sweep */}
            <path
              d="M 350 118 C 354 100, 382 96, 396 116 C 384 108, 364 108, 350 118 Z"
              fill="#1C1C1B"
            />
            {/* Eyes tracking cursor */}
            <circle cx="365" cy="121" r="3.5" fill="#F6F4EF" />
            <circle cx="381" cy="121" r="3.5" fill="#F6F4EF" />
            <circle cx={365 + eyeOffset.x * 0.55} cy={121 + eyeOffset.y * 0.55} r="2" fill="#1C1C1B" />
            <circle cx={381 + eyeOffset.x * 0.55} cy={121 + eyeOffset.y * 0.55} r="2" fill="#1C1C1B" />
            {/* Happy smile + subtle rosy cheek */}
            <circle cx="358" cy="128" r="3.2" fill="#CE1C24" opacity="0.24" />
            <circle cx="388" cy="128" r="3.2" fill="#CE1C24" opacity="0.24" />
            <path d="M 366 131 Q 373 137 380 131" fill="none" stroke="#1C1C1B" strokeWidth="2" strokeLinecap="round" />

            {/* Sandy's Arm petting Tote or pointing at bowl */}
            <motion.g
              animate={
                mode === "cuddle-sandy" && !prefersReduced
                  ? { y: [0, -2, 0] }
                  : { y: 0 }
              }
              transition={{ repeat: mode === "cuddle-sandy" ? Infinity : 0, duration: 1.4 }}
            >
              <path
                d={isInspecting ? "M 398 176 L 434 202" : "M 352 178 L 368 202"}
                stroke="#CE1C24"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <circle
                cx={isInspecting ? 436 : 370}
                cy={isInspecting ? 204 : 204}
                r="6"
                fill="#F5DFC6"
                stroke="#1C1C1B"
                strokeWidth="1.5"
              />
            </motion.g>
          </g>

          {/* Subtle Name Tags underneath sofa */}
          <text x="262" y="246" textAnchor="middle" fill="#1C1C1B" opacity="0.55" fontFamily="monospace" fontSize="10" fontWeight="700">
            {lang === "ar" ? "عبود" : "ABOUD"}
          </text>
          <text x="373" y="246" textAnchor="middle" fill="#1C1C1B" opacity="0.55" fontFamily="monospace" fontSize="10" fontWeight="700">
            {lang === "ar" ? "ساندي" : "SANDY"}
          </text>

          {/* ==================== MAQAR 780g TILTED STONEWARE BOWL (Right Floor — Clickable!) ==================== */}
          <g
            onClick={() => triggerMode("bowl-inspect")}
            className="cursor-pointer"
          >
            {/* Raised-lip silicone mat */}
            <ellipse cx="534" cy="284" rx="46" ry="11" fill="#D5CBB8" stroke="#1C1C1B" strokeWidth="1.8" />
            {/* Tilted 15° stoneware bowl */}
            <path
              d="M 516 282 L 520 264 L 548 260 L 552 282 Z"
              fill="#F6F4EF"
              stroke="#1C1C1B"
              strokeWidth="1.8"
            />
            <ellipse cx="534" cy="261" rx="18" ry="6" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="1.8" />
            <ellipse cx="534" cy="261" rx="12" ry="3.2" fill="#5C4636" opacity="0.35" />
          </g>

          {/* ==================== TOTE THE CAT (Hops smoothly between all 4 positions!) ==================== */}
          <motion.g
            onClick={cycleCuddle}
            className="cursor-pointer"
            animate={{
              x: currentPos.x,
              y: currentPos.y,
            }}
            transition={
              prefersReduced
                ? { duration: 0.1 }
                : { type: "spring", stiffness: 220, damping: 19, mass: 0.9 }
            }
          >
            <g transform={`scale(${currentPos.scaleX}, 1)`}>
              {/* Ground shadow when on floor */}
              {(isPlaying || isInspecting) && (
                <ellipse cx="0" cy="36" rx="28" ry="6" fill="#1C1C1B" opacity="0.16" />
              )}

              {/* Swishing Tail */}
              <motion.path
                d="M -22 14 C -42 10, -44 -14, -30 -18"
                fill="none"
                stroke="#1C1C1B"
                strokeWidth="7"
                strokeLinecap="round"
                animate={{ rotate: isPlaying ? [-14, 16, -14] : [-5, 6, -5] }}
                transition={{ repeat: Infinity, duration: isPlaying ? 0.5 : 2.1, ease: "easeInOut" }}
                style={{ transformOrigin: "-22px 14px" }}
              />

              {/* Tote Body */}
              <ellipse cx="-2" cy="14" rx="24" ry="16" fill="#1C1C1B" />
              {/* White chest patch */}
              <ellipse cx="10" cy="17" rx="8" ry="9" fill="#F6F4EF" />

              {/* Playful reaching swat paw when playing with wand */}
              <motion.g
                animate={
                  isPlaying && !prefersReduced
                    ? { y: [-10, 4, -10], rotate: [-18, 6, -18] }
                    : { y: 0, rotate: 0 }
                }
                transition={{ repeat: isPlaying ? Infinity : 0, duration: 0.55 }}
                style={{ transformOrigin: "14px 10px" }}
              >
                <line x1="14" y1="10" x2={isPlaying ? "24" : "20"} y2={isPlaying ? "-14" : "26"} stroke="#1C1C1B" strokeWidth="7" strokeLinecap="round" />
                <circle cx={isPlaying ? 24 : 20} cy={isPlaying ? -15 : 27} r="4" fill="#F6F4EF" />
              </motion.g>

              {/* Tote Head + Red Inner Ears */}
              <circle cx="14" cy="-6" r="17" fill="#1C1C1B" />
              <polygon points="1,-16 0,-32 13,-21" fill="#1C1C1B" />
              <polygon points="3,-18 2.5,-28 10.5,-21" fill="#CE1C24" />
              <polygon points="15,-21 28,-32 27,-16" fill="#1C1C1B" />
              <polygon points="17.5,-21 25.5,-28 25,-18" fill="#CE1C24" />

              {/* Tote Eyes — Closed happy purr arcs on lap, wide cobalt eyes when playing/inspecting */}
              {isPurring ? (
                <g>
                  <path d="M 4 -7 Q 8 -12 12 -7" fill="none" stroke="#F6F4EF" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M 16 -7 Q 20 -12 24 -7" fill="none" stroke="#F6F4EF" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              ) : (
                <g>
                  <circle cx="8" cy="-7" r="5.2" fill="#F6F4EF" />
                  <circle cx="20" cy="-7" r="5.2" fill="#F6F4EF" />
                  <circle cx={8 + eyeOffset.x * 0.5} cy={-7 + eyeOffset.y * 0.5} r="2.7" fill="#1F4E96" />
                  <circle cx={20 + eyeOffset.x * 0.5} cy={-7 + eyeOffset.y * 0.5} r="2.7" fill="#1F4E96" />
                </g>
              )}

              {/* Cute Red Nose + Whiskers */}
              <polygon points="14,-1 11.5,2 16.5,2" fill="#CE1C24" />
              <line x1="26" y1="-2" x2="38" y2="-4" stroke="#1C1C1B" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="26" y1="2" x2="38" y2="4" stroke="#1C1C1B" strokeWidth="1.4" strokeLinecap="round" />
            </g>

            {/* Floating Riso Hearts + PURRR badge when Tote cuddles on a lap */}
            {isPurring && (
              <motion.g
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: [0.85, 1, 0.85], y: [-2, -9, -2] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              >
                <rect x="-36" y="-54" width="74" height="22" rx="11" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="1.5" />
                <text x="1" y="-39" textAnchor="middle" fill="#CE1C24" fontFamily="monospace" fontSize="10.5" fontWeight="800">
                  {lang === "ar" ? "خررر ♥" : "PURRR ♥"}
                </text>
              </motion.g>
            )}

            {/* Official Red Approval Stamp when Tote inspects the 780g stoneware bowl */}
            {isInspecting && (
              <motion.g
                initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
                animate={{ scale: 1, opacity: 1, rotate: -6 }}
                transition={{ type: "spring", stiffness: 380, damping: 20 }}
              >
                <rect x="-56" y="-66" width="114" height="24" rx="12" fill="#CE1C24" stroke="#1C1C1B" strokeWidth="1.5" />
                <text x="1" y="-50" textAnchor="middle" fill="#F6F4EF" fontFamily="monospace" fontSize="10" fontWeight="800">
                  {lang === "ar" ? "توت وافق · ١٠/١٠" : "TOTE APPROVED"}
                </text>
              </motion.g>
            )}
          </motion.g>
        </svg>
      </div>

      {/* Bottom Interactive Controls */}
      <div className="px-4 py-3.5 border-t-[1.5px] border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={cycleCuddle}
            aria-pressed={isPurring}
            className={`btn-tactile inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-full border-[1.5px] border-[var(--border)] text-xs font-bold cursor-pointer ${
              isPurring
                ? "bg-[var(--accent-red)] text-[var(--accent-ink)]"
                : "bg-[var(--surface-elev)] text-[var(--ink)]"
            }`}
          >
            <Heart className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{lang === "ar" ? "دلّع توت عالكنباية" : "Couch Cuddle"}</span>
          </button>

          <button
            type="button"
            onClick={() => triggerMode("wand-play")}
            aria-pressed={isPlaying}
            className={`btn-tactile inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-full border-[1.5px] border-[var(--border)] text-xs font-bold cursor-pointer ${
              isPlaying
                ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                : "bg-[var(--surface-elev)] text-[var(--ink)]"
            }`}
          >
            <Wand2 className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{lang === "ar" ? "حرّك عصاية اللعب" : "Wave Linen Wand"}</span>
          </button>

          <button
            type="button"
            onClick={() => triggerMode("bowl-inspect")}
            aria-pressed={isInspecting}
            className={`btn-tactile inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-full border-[1.5px] border-[var(--border)] text-xs font-bold cursor-pointer ${
              isInspecting
                ? "bg-[var(--accent-blue)] text-[var(--accent-ink)]"
                : "bg-[var(--surface-elev)] text-[var(--ink)]"
            }`}
          >
            <UtensilsCrossed className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{lang === "ar" ? "فحص صحن الأكل" : "Inspect 780g Bowl"}</span>
          </button>
        </div>

        <span className="font-mono text-[11px] font-bold text-[var(--ink-muted)]">
          {lang === "ar" ? "— عبود، ساندي، وتوت · أبوظبي" : "— Aboud, Sandy & Tote · Abu Dhabi"}
        </span>
      </div>
    </div>
  );
}
