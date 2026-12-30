"use client";

import React from "react";

interface FayyLogoProps {
  /** light = Charcoal ink on light backgrounds (#F6F4EF); dark = Alabaster reversed on #1C1C1B */
  theme?: "light" | "dark";
  /** horizontal = full FAYY / فَيّ lockup; compact = tilted slash + red dot + فَيّ monogram */
  variant?: "horizontal" | "compact";
  className?: string;
}

/**
 * Crisp FAYY | فَيّ Brand Lockup Component
 * Renders the exact geometric lockup with proper light/dark contrast and locked aspect ratio.
 */
export function FayyLogo({
  theme = "light",
  variant = "horizontal",
  className = "h-7",
}: FayyLogoProps) {
  const src =
    variant === "compact"
      ? theme === "dark"
        ? "/images/fayy-mark-dark.png"
        : "/images/fayy-mark-light.png"
      : theme === "dark"
        ? "/images/fayy-logo-dark.png"
        : "/images/fayy-logo-light.png";

  const width = variant === "compact" ? 404 : 801;
  const height = 237;

  return (
    <img
      src={src}
      alt="FAYY | فَيّ"
      width={width}
      height={height}
      decoding="async"
      className={`${className} w-auto object-contain block select-none shrink-0`}
    />
  );
}
