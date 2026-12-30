"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { useStore } from "@/context/StoreContext";

interface PeekingCatProps {
  excitedKey?: string | number;
  className?: string;
}

/**
 * Playful Riso-poster cat peeking over the top edge of the Kit Builder card.
 * Pops up enthusiastically whenever the user switches kit tiers, palettes,
 * or clicks the cat directly.
 */
export function PeekingCat({ excitedKey, className = "" }: PeekingCatProps) {
  const { lang } = useStore();
  const [petCount, setPetCount] = useState(0);
  const [showQuip, setShowQuip] = useState(false);

  const quips =
    lang === "ar"
      ? [
          "اختيار مرتّب. الكنباية بتشكرك.",
          "هاللون بالذات لابق عالرخام.",
          "زيد السيزال الاحتياط، اسمع منّي.",
        ]
      : [
          "Smart pick. Sofa approves.",
          "Yes, this matches travertine.",
          "Add the sisal refills. Trust me.",
        ];

  const handleBoop = () => {
    setPetCount((c) => c + 1);
    setShowQuip(true);
    window.setTimeout(() => setShowQuip(false), 2600);
  };

  return (
    <div className={`relative inline-flex items-end select-none ${className}`}>
      {showQuip && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="absolute -top-9 end-0 z-20 whitespace-nowrap px-3 py-1 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-red)] text-[var(--accent-ink)] text-xs font-bold"
        >
          {quips[petCount % quips.length]}
        </motion.div>
      )}

      <motion.button
        key={`${excitedKey ?? ""}-${petCount}`}
        type="button"
        onClick={handleBoop}
        initial={{ y: 8 }}
        animate={{ y: [8, -4, 0] }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        aria-label={lang === "ar" ? "بسة فضولية عم تراقب اختياراتك" : "Curious cat peeking at your kit"}
        className="w-28 sm:w-32 cursor-pointer bg-transparent border-0 p-0 block focus-visible:rounded-[8px]"
      >
        <svg viewBox="0 0 140 72" className="w-full h-auto block" aria-hidden="true">
          {/* Left & Right Ears (with subtle periodic twitch) */}
          <g className="cat-ear-twitch">
            <polygon points="32,36 28,8 54,24" fill="#1C1C1B" />
            <polygon points="36,30 33,15 48,25" fill="#CE1C24" />
          </g>
          <polygon points="86,24 112,8 108,36" fill="#1C1C1B" />
          <polygon points="92,25 107,15 104,30" fill="#CE1C24" />

          {/* Peeking Head */}
          <path
            d="M 28 70 C 28 32, 46 20, 70 20 C 94 20, 112 32, 112 70 Z"
            fill="#1C1C1B"
          />

          {/* Eyes with natural blink */}
          <g className="cat-blink">
            <circle cx="54" cy="44" r="9.5" fill="#F6F4EF" />
            <circle cx="86" cy="44" r="9.5" fill="#F6F4EF" />
            <circle cx="55.5" cy="45" r="4.5" fill="#1F4E96" />
            <circle cx="87.5" cy="45" r="4.5" fill="#1F4E96" />
            <circle cx="57" cy="43.5" r="1.6" fill="#F6F4EF" />
            <circle cx="89" cy="43.5" r="1.6" fill="#F6F4EF" />
          </g>

          {/* Red nose */}
          <polygon points="66,54 74,54 70,58.5" fill="#CE1C24" />

          {/* Tiny white paws gripping the border edge */}
          <rect
            x="18"
            y="58"
            width="24"
            height="13"
            rx="6.5"
            fill="#F6F4EF"
            stroke="#1C1C1B"
            strokeWidth="2.5"
          />
          <rect
            x="98"
            y="58"
            width="24"
            height="13"
            rx="6.5"
            fill="#F6F4EF"
            stroke="#1C1C1B"
            strokeWidth="2.5"
          />
        </svg>
      </motion.button>
    </div>
  );
}

/**
 * Cute Riso cat sitting inside a MAQAR flat-pack shipping box for the Cart Drawer
 * empty state ("waiting") and confirmed reservation state ("celebrating").
 */
export function BoxCat({
  mood = "waiting",
}: {
  mood?: "waiting" | "celebrating";
}) {
  return (
    <div className="w-40 mx-auto select-none">
      <svg
        viewBox="0 0 180 148"
        className="w-full h-auto block"
        role="img"
        aria-label={
          mood === "celebrating"
            ? "MAQAR cat popping happily out of a flat-pack delivery box"
            : "MAQAR cat sitting patiently inside an empty delivery box"
        }
      >
        {/* Back box flap */}
        <polygon
          points="36,78 20,56 84,56 90,78"
          fill="#EDE9DF"
          stroke="#1C1C1B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon
          points="144,78 160,56 96,56 90,78"
          fill="#EDE9DF"
          stroke="#1C1C1B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Cat popping out of box */}
        <g className={mood === "celebrating" ? "cat-breathe" : ""}>
          {/* Ears */}
          <g className="cat-ear-twitch">
            <polygon points="62,48 58,20 82,36" fill="#1C1C1B" />
            <polygon points="65,42 63,27 77,37" fill="#CE1C24" />
          </g>
          <polygon points="98,36 122,20 118,48" fill="#1C1C1B" />
          <polygon points="103,37 117,27 115,42" fill="#CE1C24" />

          {/* Head + shoulders */}
          <path
            d="M 56 86 C 56 44, 70 32, 90 32 C 110 32, 124 44, 124 86 Z"
            fill="#1C1C1B"
          />

          {/* Eyes */}
          <g className="cat-blink">
            <circle cx="76" cy="56" r="8.5" fill="#F6F4EF" />
            <circle cx="104" cy="56" r="8.5" fill="#F6F4EF" />
            <circle cx="76" cy="56" r="4" fill="#1F4E96" />
            <circle cx="104" cy="56" r="4" fill="#1F4E96" />
            <circle cx="77.5" cy="54.5" r="1.5" fill="#F6F4EF" />
            <circle cx="105.5" cy="54.5" r="1.5" fill="#F6F4EF" />
          </g>

          {/* Nose */}
          <polygon points="86,65 94,65 90,69.5" fill="#CE1C24" />

          {/* Raised happy paws when celebrating */}
          {mood === "celebrating" && (
            <>
              <path
                d="M 60 76 C 46 66, 42 52, 48 44"
                fill="none"
                stroke="#1C1C1B"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <circle cx="48" cy="44" r="6" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="2" />
              <path
                d="M 120 76 C 134 66, 138 52, 132 44"
                fill="none"
                stroke="#1C1C1B"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <circle cx="132" cy="44" r="6" fill="#F6F4EF" stroke="#1C1C1B" strokeWidth="2" />
            </>
          )}
        </g>

        {/* Front MAQAR Flat-Pack Box */}
        <rect
          x="36"
          y="78"
          width="108"
          height="60"
          rx="6"
          fill="#F6F4EF"
          stroke="#1C1C1B"
          strokeWidth="2.5"
        />
        {/* Red architectural seal tape */}
        <rect x="76" y="78" width="28" height="16" fill="#CE1C24" />
        {/* Crisp box paws resting on rim when waiting */}
        {mood === "waiting" && (
          <>
            <rect
              x="54"
              y="72"
              width="20"
              height="11"
              rx="5.5"
              fill="#F6F4EF"
              stroke="#1C1C1B"
              strokeWidth="2.5"
            />
            <rect
              x="106"
              y="72"
              width="20"
              height="11"
              rx="5.5"
              fill="#F6F4EF"
              stroke="#1C1C1B"
              strokeWidth="2.5"
            />
          </>
        )}
        {/* Minimalist label lines on box */}
        <rect x="48" y="108" width="38" height="5" rx="2.5" fill="#1C1C1B" />
        <rect x="48" y="118" width="24" height="4" rx="2" fill="#1F4E96" />
      </svg>
    </div>
  );
}
