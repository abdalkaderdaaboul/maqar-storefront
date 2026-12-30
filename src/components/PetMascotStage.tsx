"use client";

import React, { useEffect, useRef, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { UI_COPY } from "@/data/i18n";

type MascotMode = "hero" | "eat" | "play" | "rest" | "sleeping";

interface PetMascotStageProps {
  mode: MascotMode;
  onInteract?: () => void;
  awake?: boolean;
  className?: string;
}

/**
 * Rive-compatible interactive Riso-poster cat mascot stage.
 * - Ready for `/rive/pet-mascot.riv` drop-in via @rive-app/react-canvas
 * - Ships with a zero-latency, crisp geometric flat-vector Riso cat
 *   featuring real spring-damped cursor tracking, toy toss physics,
 *   EAT/PLAY/REST chapter poses, and clickable sleeping-cat wake state.
 */
export function PetMascotStage({
  mode,
  onInteract,
  awake = false,
  className = "",
}: PetMascotStageProps) {
  const { lang } = useStore();
  const t = UI_COPY[lang];
  const stageRef = useRef<HTMLDivElement>(null);

  // Normalized cursor offsets (-1..1) for smooth pupil & toy tracking
  const [pointer, setPointer] = useState({ x: 0.25, y: -0.15 });
  const [toyTossed, setToyTossed] = useState(false);
  const [tossCount, setTossCount] = useState(0);

  // Refs for frame-locked string + yarn ball pendulum physics (zero CSS desync!)
  const stringPathRef = useRef<SVGPathElement>(null);
  const toyGroupRef = useRef<SVGGElement>(null);
  const targetRef = useRef({ x: 233, y: 61 });
  const physicsRef = useRef({ x: 233, y: 61, vx: 0, vy: 0 });
  const tossTimersRef = useRef<number[]>([]);
  const reducedMotionRef = useRef(false);

  const ANCHOR_X = 238;
  const ANCHOR_Y = 0;
  const BALL_RADIUS = 16;

  // Helper that paints BOTH the string and ball in the exact same coordinates
  const applyToyGeometry = (bx: number, by: number, vx: number, vy: number) => {
    const knotY = by - BALL_RADIUS;
    const dx = bx - ANCHOR_X;
    const dy = Math.max(8, knotY - ANCHOR_Y);
    const dist = Math.hypot(dx, dy);
    // Subtle natural inertia bow in the string opposite to horizontal velocity
    const slack = Math.max(0, 16 - dist * 0.08);
    const midX = (ANCHOR_X + bx) * 0.5 - vx * 0.032;
    const midY = (ANCHOR_Y + knotY) * 0.52 + slack * 0.55 - vy * 0.012;
    const swingAngle = Math.max(-26, Math.min(26, -vx * 0.075));

    if (stringPathRef.current) {
      stringPathRef.current.setAttribute(
        "d",
        `M ${ANCHOR_X} ${ANCHOR_Y} Q ${midX.toFixed(2)} ${midY.toFixed(2)} ${bx.toFixed(2)} ${knotY.toFixed(2)}`
      );
    }
    if (toyGroupRef.current) {
      toyGroupRef.current.setAttribute(
        "transform",
        `translate(${bx.toFixed(2)} ${by.toFixed(2)}) rotate(${swingAngle.toFixed(2)})`
      );
    }
  };

  useEffect(() => {
    if (mode !== "hero") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    reducedMotionRef.current = prefersReduced;
    if (prefersReduced) {
      applyToyGeometry(233, 61, 0, 0);
      return;
    }

    const handleMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      setPointer({ x: nx, y: ny });
      targetRef.current = {
        x: 234 + nx * 30,
        y: 66 + ny * 20,
      };
    };

    window.addEventListener("pointermove", handleMove, { passive: true });

    // Frame-locked damped spring-pendulum loop (keeps string 100% attached to yarn ball)
    let rafId = 0;
    let lastTime = performance.now();
    const stiffness = 115;
    const damping = 9.5;

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      const p = physicsRef.current;
      const tgt = targetRef.current;

      const ax = (tgt.x - p.x) * stiffness - p.vx * damping;
      const ay = (tgt.y - p.y) * stiffness - p.vy * damping;

      p.vx += ax * dt;
      p.vy += ay * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Soft physical leash so string stays naturally taut within stage bounds
      const maxLen = 152;
      const dx = p.x - ANCHOR_X;
      const dy = p.y - ANCHOR_Y;
      const len = Math.hypot(dx, dy);
      if (len > maxLen) {
        const scale = maxLen / len;
        p.x = ANCHOR_X + dx * scale;
        p.y = ANCHOR_Y + dy * scale;
        p.vx *= 0.72;
        p.vy *= 0.72;
      }
      p.y = Math.max(26, Math.min(176, p.y));
      p.x = Math.max(175, Math.min(330, p.x));

      applyToyGeometry(p.x, p.y, p.vx, p.vy);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.cancelAnimationFrame(rafId);
      tossTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, [mode]);

  const triggerToss = () => {
    tossTimersRef.current.forEach((id) => window.clearTimeout(id));
    tossTimersRef.current = [];

    setToyTossed(true);
    setTossCount((c) => c + 1);
    onInteract?.();

    if (reducedMotionRef.current) {
      applyToyGeometry(252, 108, 0, 0);
      const tEnd = window.setTimeout(() => {
        setToyTossed(false);
        applyToyGeometry(233, 61, 0, 0);
      }, 650);
      tossTimersRef.current.push(tEnd);
      return;
    }

    // Phase 1: Drop toward cat's reaching paw
    targetRef.current = { x: 238, y: 122 };
    physicsRef.current.vx -= 85;
    physicsRef.current.vy += 260;

    // Phase 2: Cat bats the yarn ball upward & right into a natural pendulum swing!
    const tBat = window.setTimeout(() => {
      targetRef.current = { x: 264, y: 68 };
      physicsRef.current.vx += 340;
      physicsRef.current.vy -= 360;
    }, 240);

    // Phase 3: Settle smoothly back into gentle dangling rest
    const tSettle = window.setTimeout(() => {
      setToyTossed(false);
      targetRef.current = {
        x: 234 + pointer.x * 24,
        y: 66 + pointer.y * 16,
      };
    }, 920);

    tossTimersRef.current.push(tBat, tSettle);
  };

  const pupilX = pointer.x * 5.5;
  const pupilY = pointer.y * 4;
  const earTilt = pointer.x * 4;
  const initialToyX = 233;
  const initialToyY = 61;

  if (mode === "sleeping") {
    return (
      <div
        className={`relative select-none ${className}`}
        data-rive-asset="/rive/pet-mascot.riv"
        data-rive-state={awake ? "wake" : "sleep"}
      >
        <svg
          viewBox="0 0 360 128"
          className="w-full h-auto block"
          role="img"
          aria-label={
            awake
              ? "FAYY cat awake and looking alert"
              : "FAYY cat curled up sleeping"
          }
        >
          {/* Baseline architectural rug strip */}
          <rect
            x="24"
            y="108"
            width="312"
            height="10"
            rx="5"
            fill="#CE1C24"
          />
          {/* Curled tail */}
          <path
            d={
              awake
                ? "M 262 104 C 304 104, 326 62, 304 42"
                : "M 262 104 C 308 104, 322 86, 294 82"
            }
            fill="none"
            stroke="#F6F4EF"
            strokeWidth="15"
            strokeLinecap="round"
            style={{
              transition: "d 240ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          />
          {/* Curled Body */}
          <path
            d="M 96 108 C 96 52, 160 36, 224 46 C 266 53, 276 78, 276 108 Z"
            fill="#F6F4EF"
            stroke="#1C1C1B"
            strokeWidth="3"
          />
          {/* Head */}
          <circle
            cx="124"
            cy={awake ? 64 : 78}
            r="34"
            fill="#F6F4EF"
            stroke="#1C1C1B"
            strokeWidth="3"
            style={{
              transition: "cy 220ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          />
          {/* Ears */}
          <polygon
            points={
              awake
                ? "98,46 92,16 119,35"
                : "96,58 88,36 114,48"
            }
            fill="#F6F4EF"
            stroke="#1C1C1B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon
            points={
              awake
                ? "134,34 156,16 154,46"
                : "136,48 156,36 152,60"
            }
            fill="#F6F4EF"
            stroke="#1C1C1B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Inner red Riso ear accent */}
          <polygon
            points={awake ? "100,41 97,24 113,36" : "98,54 94,42 109,49"}
            fill="#CE1C24"
          />
          {/* Eyes: closed arcs vs wide awake editorial blue eyes */}
          {awake ? (
            <>
              <circle cx="111" cy="63" r="6.5" fill="#1F4E96" />
              <circle cx="137" cy="63" r="6.5" fill="#1F4E96" />
              <circle cx="112.5" cy="61.5" r="2.2" fill="#F6F4EF" />
              <circle cx="138.5" cy="61.5" r="2.2" fill="#F6F4EF" />
            </>
          ) : (
            <>
              <path
                d="M 104 79 Q 111 85 118 79"
                fill="none"
                stroke="#1C1C1B"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 130 79 Q 137 85 144 79"
                fill="none"
                stroke="#1C1C1B"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          )}
          {/* Nose & deadpan mouth */}
          <polygon
            points={
              awake
                ? "120,72 128,72 124,77"
                : "120,86 128,86 124,90"
            }
            fill="#CE1C24"
          />
          {/* Paws tucked */}
          <rect
            x="76"
            y="95"
            width="38"
            height="14"
            rx="7"
            fill="#F6F4EF"
            stroke="#1C1C1B"
            strokeWidth="3"
          />
          {/* Subtle Zzz when sleeping */}
          {!awake && (
            <g fill="#F6F4EF" fontFamily="monospace" fontWeight="700">
              <text x="58" y="44" fontSize="14" opacity="0.85">
                Z
              </text>
              <text x="42" y="28" fontSize="11" opacity="0.55">
                z
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  }

  if (mode === "eat" || mode === "play" || mode === "rest") {
    const accent =
      mode === "eat" ? "#F6F4EF" : mode === "play" ? "#F6F4EF" : "#CE1C24";
    return (
      <div
        className={`relative select-none ${className}`}
        data-rive-asset="/rive/pet-mascot.riv"
        data-rive-state={mode}
      >
        <svg
          viewBox="0 0 260 150"
          className="w-full h-auto block"
          role="img"
          aria-label={`FAYY mascot illustrating ${mode}`}
        >
          {/* Architectural ground line */}
          <line
            x1="12"
            y1="136"
            x2="248"
            y2="136"
            stroke="#F6F4EF"
            strokeWidth="2.5"
          />
          {mode === "eat" && (
            <>
              {/* 15-degree tilted ceramic bowl */}
              <polygon
                points="156,134 218,134 210,112 164,112"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2.5"
              />
              <path
                d="M 152 104 L 222 114 L 214 124 L 158 124 Z"
                fill="#CE1C24"
                stroke="#1C1C1B"
                strokeWidth="2.5"
              />
              {/* Cat leaning cleanly to bowl */}
              <path
                d="M 48 135 C 48 84, 90 74, 124 88 L 132 135 Z"
                fill="#1C1C1B"
                stroke="#F6F4EF"
                strokeWidth="2.5"
              />
              <circle
                cx="132"
                cy="92"
                r="24"
                fill="#1C1C1B"
                stroke="#F6F4EF"
                strokeWidth="2.5"
              />
              <polygon
                points="116,74 114,54 132,68"
                fill="#1C1C1B"
                stroke="#F6F4EF"
                strokeWidth="2.5"
              />
              <polygon
                points="136,68 152,56 150,78"
                fill="#1C1C1B"
                stroke="#F6F4EF"
                strokeWidth="2.5"
              />
              <circle cx="141" cy="91" r="3.5" fill={accent} />
            </>
          )}
          {mode === "play" && (
            <>
              {/* Monolith Sisal Post */}
              <rect
                x="166"
                y="34"
                width="54"
                height="102"
                rx="6"
                fill="#1C1C1B"
                stroke="#F6F4EF"
                strokeWidth="2.5"
              />
              {/* Sisal weave crossbars */}
              {[50, 66, 82, 98, 114].map((y) => (
                <line
                  key={y}
                  x1="174"
                  y1={y}
                  x2="212"
                  y2={y}
                  stroke="#F6F4EF"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
              ))}
              {/* Cat reaching high to scratch sisal */}
              <path
                d="M 62 135 C 72 86, 108 66, 146 66 L 166 56 L 166 74 L 128 96 L 106 135 Z"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2.5"
              />
              <circle
                cx="126"
                cy="62"
                r="22"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2.5"
              />
              <polygon
                points="110,46 108,28 126,42"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2.5"
              />
              <circle cx="134" cy="60" r="3.5" fill="#1C1C1B" />
            </>
          )}
          {mode === "rest" && (
            <>
              {/* High-rise window frame + hammock */}
              <rect
                x="146"
                y="18"
                width="92"
                height="96"
                rx="8"
                fill="#1F4E96"
                stroke="#F6F4EF"
                strokeWidth="2.5"
              />
              <line
                x1="146"
                y1="90"
                x2="238"
                y2="90"
                stroke="#F6F4EF"
                strokeWidth="4"
              />
              <line
                x1="156"
                y1="38"
                x2="168"
                y2="90"
                stroke="#F6F4EF"
                strokeWidth="2"
              />
              <line
                x1="228"
                y1="38"
                x2="216"
                y2="90"
                stroke="#F6F4EF"
                strokeWidth="2"
              />
              {/* Cat lounging in hammock */}
              <path
                d="M 162 88 C 164 64, 210 62, 222 88 Z"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2.5"
              />
              <circle
                cx="176"
                cy="70"
                r="16"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2.5"
              />
              <polygon
                points="164,58 162,44 174,54"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2"
              />
              <polygon
                points="178,54 190,44 188,58"
                fill="#F6F4EF"
                stroke="#1C1C1B"
                strokeWidth="2"
              />
              <circle cx="172" cy="70" r="2.5" fill={accent} />
              <circle cx="182" cy="70" r="2.5" fill={accent} />
            </>
          )}
        </svg>
      </div>
    );
  }

  // HERO INTERACTIVE TOY-GATE MASCOT
  return (
    <div
      ref={stageRef}
      onClick={triggerToss}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerToss();
        }
      }}
      aria-label={t.hero.toyHint}
      data-rive-asset="/rive/pet-mascot.riv"
      data-rive-state={toyTossed ? "toss" : "track"}
      className={`relative w-full h-full flex flex-col justify-between rounded-[var(--radius-card)] border-[1.5px] border-[var(--border)] bg-[var(--surface-elev)] overflow-hidden cursor-pointer select-none ${className}`}
    >
      {/* Interactive Flat-Vector Riso Cat + Cursor-Tracking Red Toy */}
      <svg
        viewBox="0 0 360 272"
        className="relative z-10 w-full h-auto block"
        aria-hidden="true"
      >
        {/* Toy string attached directly to top knot of yarn ball — updated frame-locked with ball */}
        <path
          ref={stringPathRef}
          d={`M ${ANCHOR_X} ${ANCHOR_Y} Q ${(ANCHOR_X + initialToyX) / 2} ${(initialToyY - BALL_RADIUS) * 0.55} ${initialToyX} ${initialToyY - BALL_RADIUS}`}
          fill="none"
          stroke="#1C1C1B"
          strokeWidth="2.2"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />

        {/* Dangling Red Yarn / Botanical Toy — synchronized 60fps spring-pendulum transform */}
        <g
          ref={toyGroupRef}
          transform={`translate(${initialToyX} ${initialToyY})`}
        >
          {/* Attachment knot where string locks to yarn ball */}
          <circle cx="0" cy="-16" r="2.6" fill="#1C1C1B" />
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="#CE1C24"
            stroke="#1C1C1B"
            strokeWidth="2.5"
          />
          <path
            d="M -9 -6 Q 0 2 10 -4 M -10 4 Q 2 -2 9 7"
            fill="none"
            stroke="#F6F4EF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="16"
            x2="-6"
            y2="30"
            stroke="#CE1C24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="16"
            x2="6"
            y2="31"
            stroke="#CE1C24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Architectural Blue Pedestal Block */}
        <rect
          x="36"
          y="206"
          width="164"
          height="54"
          rx="8"
          fill="#1F4E96"
          stroke="#1C1C1B"
          strokeWidth="2.5"
        />
        {/* Pedestal slatted lines */}
        {[58, 76, 94, 112, 130, 148, 166, 182].map((x) => (
          <line
            key={x}
            x1={x}
            y1="214"
            x2={x}
            y2="252"
            stroke="#F6F4EF"
            strokeWidth="2"
            opacity="0.7"
          />
        ))}

        {/* Curled Tail with subtle organic sway */}
        <g className={toyTossed ? "" : "cat-tail-sway"}>
          <path
            d={
              toyTossed
                ? "M 72 200 C 26 196, 18 134, 48 118"
                : "M 72 200 C 30 198, 22 156, 46 144"
            }
            fill="none"
            stroke="#1C1C1B"
            strokeWidth="16"
            strokeLinecap="round"
            style={{
              transition: "d 240ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          />
        </g>

        {/* Cat Torso (Bold Charcoal Riso Block) */}
        <path
          d="M 74 206 C 72 146, 96 116, 128 116 C 162 116, 182 146, 180 206 Z"
          fill="#1C1C1B"
        />

        {/* Crisp Off-White Chest Patch */}
        <path
          d="M 110 156 C 110 184, 120 198, 130 198 C 140 198, 150 184, 150 156 Z"
          fill="#F6F4EF"
        />

        {/* Interactive Reaching Paw */}
        <g
          style={{
            transform: toyTossed
              ? "translate(38px, -42px) rotate(-26deg)"
              : `translate(${Math.max(0, pointer.x * 10)}px, ${Math.min(
                  0,
                  pointer.y * 8
                )}px)`,
            transformOrigin: "168px 168px",
            transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <path
            d="M 158 176 C 180 166, 198 156, 208 144"
            fill="none"
            stroke="#1C1C1B"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <circle cx="209" cy="143" r="9" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="2.5" />
        </g>

        {/* Cat Head + Swiveling Ears */}
        <g
          style={{
            transform: `rotate(${earTilt}deg)`,
            transformOrigin: "128px 102px",
            transition: "transform 160ms ease-out",
          }}
        >
          {/* Left & Right Ears */}
          <g className="cat-ear-twitch">
            <polygon points="88,78 82,30 120,58" fill="#1C1C1B" />
            <polygon points="93,71 90,42 112,60" fill="#CE1C24" />
          </g>
          <polygon points="138,58 174,30 168,78" fill="#1C1C1B" />
          <polygon points="145,60 166,42 162,71" fill="#CE1C24" />

          {/* Head Circle */}
          <ellipse cx="128" cy="96" rx="46" ry="38" fill="#1C1C1B" />

          {/* Eyes (Off-White Sclera + Cursor-Tracking Blue Pupils + Organic Blink) */}
          <g className="cat-blink">
            <circle cx="110" cy="94" r="12" fill="#F6F4EF" />
            <circle cx="146" cy="94" r="12" fill="#F6F4EF" />

            <circle
              cx={110 + pupilX}
              cy={94 + pupilY}
              r={toyTossed ? "6.5" : "5.2"}
              fill="#1F4E96"
            />
            <circle
              cx={146 + pupilX}
              cy={94 + pupilY}
              r={toyTossed ? "6.5" : "5.2"}
              fill="#1F4E96"
            />
            <circle
              cx={110 + pupilX + 1.8}
              cy={94 + pupilY - 1.8}
              r="2"
              fill="#F6F4EF"
            />
            <circle
              cx={146 + pupilX + 1.8}
              cy={94 + pupilY - 1.8}
              r="2"
              fill="#F6F4EF"
            />
          </g>

          {/* Riso Red Nose */}
          <polygon points="123,106 133,106 128,112" fill="#CE1C24" />

          {/* Deadpan Mouth */}
          <path
            d="M 118 117 Q 128 114 138 117"
            fill="none"
            stroke="#F6F4EF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Architectural Whiskers */}
          <line x1="62" y1="100" x2="88" y2="103" stroke="#1C1C1B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="60" y1="112" x2="88" y2="111" stroke="#1C1C1B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="168" y1="103" x2="196" y2="100" stroke="#1C1C1B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="168" y1="111" x2="198" y2="112" stroke="#1C1C1B" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>

      {/* Bottom Interactive Caption Strip inside Poster Stage */}
      <div className="relative z-10 px-4 py-2.5 flex items-center justify-between gap-2 bg-[var(--surface)] border-t-[1.5px] border-[var(--border)]">
        <span className="text-xs font-semibold text-[var(--ink)]">
          {tossCount > 0 ? t.hero.toyActiveMsg : t.hero.toyHint}
        </span>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--accent-red)] text-[var(--accent-ink)] text-xs font-bold shrink-0">
          {t.hero.toyTossBtn}
        </span>
      </div>
    </div>
  );
}
