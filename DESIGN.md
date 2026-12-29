# DESIGN.md — MAQAR (مقر) · Design-First Pet Interiors (UAE)

> Single source of truth for MAQAR's visual identity, semantic tokens, bilingual EN/AR typography, poster geometry, motion choreography, and anti-patterns.

## 1. Creative Direction & References (Borrow Rules, Not Looks)
- **Tone / Personality:** Deadpan editorial Riso-poster architecture meets sunlit UAE residential craft. Confident, tactile, specific, zero pet-store saccharine clichés.
- **Reference 1:** `https://dontboardme.com/` — Borrowing: Flat Riso-poster vector illustration, strict high-contrast 3-color editorial palette, interactive toy-entry mechanic, deadpan voice, and tight scroll-triggered character pacing.
- **Reference 2:** `https://tubikstudio.com/` — Borrowing: Expressive flat vector character storytelling reacting to scroll position, cursor proximity, and state toggles alongside architectural product photography.
- **Reference 3:** `https://www.humaan.com/` — Borrowing: Oversized grotesque display typography on warm off-white, tactile pill-shaped navigation, bouncy spring-based hover states, and energetic modular poster layout rhythm.

## 2. Color System (Locked Editorial Poster Palette + Product Finish Swatches)
Zero raw hex codes in components. All UI uses semantic CSS custom properties mapped via Tailwind v4 `@theme`.

```css
:root {
  /* Locked Poster Canvas & Ink */
  --bg:           #F6F4EF;   /* Warm Off-White poster canvas */
  --surface:      #EDE9DF;   /* Secondary tinted warm paper surface */
  --surface-elev: #FFFFFF;   /* Elevated drawer / product photo frame */
  --ink:          #1C1C1B;   /* Charcoal primary ink & 1.5px architectural borders (16.4:1 on --bg) */
  --ink-muted:    #52514E;   /* Secondary charcoal copy (7.3:1 on --bg — passes WCAG AA) */
  --border:       #1C1C1B;   /* Signature 1.5px editorial poster rule */
  --border-soft:  #D7D2C6;   /* Internal hairline divider inside tables/drawers */

  /* Locked Editorial Accents (Chapter Floods + Focal CTA) */
  --accent-red:       #CE1C24; /* Primary focal CTA & PLAY chapter flood (5.1:1 with white ink) */
  --accent-red-hover: #A9141B;
  --accent-blue:      #1F4E96; /* EAT chapter flood & utility emphasis (7.7:1 with white ink) */
  --accent-blue-hover:#173C75;
  --accent-ink:       #F6F4EF; /* High-contrast off-white ink on Charcoal / Red / Blue floods */

  /* Semantic Status */
  --success:      #166534;
  --warning:      #9A3412;
  --danger:       #B91C1C;

  /* Product Material Swatches (Strictly scoped to Finish Selectors) */
  --swatch-sand:      #D9CEBE;
  --swatch-alabaster: #F7F4EF;
  --swatch-olive:     #5E6B52;
  --swatch-ash:       #D8C5A8;
  --swatch-walnut:    #6E5441;
  --swatch-sisal:     #1C1C1B;
}
```
- **Rule:** Warm Off-White `#F6F4EF` + Charcoal `#1C1C1B` carry 75%+ of the storefront. `#CE1C24` (Red) and `#1F4E96` (Blue) are reserved strictly for the pinned `EAT → PLAY → REST` background floods, primary action pills, active tab indicators, and Riso poster mascot accents. Zero gradients.

## 3. Bilingual Typography (EN LTR + AR RTL)
- **English Display:** `Bricolage Grotesque` — Weights `600, 700, 800` (sculptural neo-grotesque poster voice)
- **English Body:** `Plus Jakarta Sans` — Weights `400, 500, 600` (crisp neo-grotesque readability; never `Inter`)
- **Arabic Display & Body (`[dir="rtl"]`):** `IBM Plex Sans Arabic` — Weights `400, 500, 600, 700` (bold neo-grotesque weight matching `Bricolage Grotesque` + `Plus Jakarta Sans`).
  - **RTL Hard Rule:** Zero negative `letter-spacing` on Arabic text (`letter-spacing: 0` enforced globally under `[dir="rtl"]`).
- **Monospace (strictly for SKUs, AED currency, BNPL math, dimensions):** `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Type Scale:**
  - `display-xl`: `clamp(2.75rem, 6.2vw, 5.5rem)` · line-height `0.98` (LTR) / `1.14` (RTL) · tracking `-0.03em` (LTR) / `0` (RTL)
  - `h1`: `clamp(2.5rem, 5.4vw, 4.75rem)` · line-height `1.0` (LTR) / `1.15` (RTL) · tracking `-0.03em` (LTR) / `0` (RTL)
  - `h2`: `clamp(1.85rem, 3.6vw, 3.25rem)` · line-height `1.08` (LTR) / `1.2` (RTL) · tracking `-0.025em` (LTR) / `0` (RTL)
  - `h3`: `1.25rem` (`20px`) · line-height `1.25`
  - `body`: `1rem` (`16px`) · line-height `1.6` · max measure `65ch`
  - `small / label`: `0.875rem` (`14px`) · line-height `1.45`
- **Alignment:** Logical `text-start` on all body copy, product descriptions, and specs.

## 4. Spacing, Layout & Poster Surface Geometry
- **Spacing Scale (Base-4):** `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px`.
- **Container Strategy:** `1360px` max-width editorial poster frame with `16px` mobile / `32px` desktop inline gutters, plus full-bleed `1.5px`-bordered chapters and marquee bands.
- **Breakpoints:** Mobile `390px` (first), Tablet `768px`, Desktop `1280px`, Wide `1440px`.
- **Radius Scale (Strict Two-Tier System):**
  - Architectural cards, poster frames, Polaroids, drawers: `12px` (`--radius-card`)
  - Tactile navigation, tabs, filter controls, CTAs, swatches: `9999px` (`--radius-pill`)
- **Depth Strategy (BORDER ONLY — ZERO CARD DROP SHADOWS):**
  - All poster cards, catalog tiles, kit panels, and Polaroids use crisp `1.5px solid var(--ink)` borders on `#F6F4EF` / `#FFFFFF` / `#EDE9DF` surfaces.
  - Zero drop shadows stacked on bordered cards. Floating cart/quick-view drawers use crisp `1.5px` border + backdrop scrim.

## 5. Component Rules & Interactive Motion Physics
- **Icons:** `lucide-react` ONLY · Stroke width `1.75` · Sizes `16px / 20px / 24px`. Strictly ZERO emojis as UI icons.
- **Motion Curves & Budgets:**
  - `--ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)` (`160–240ms` for hovers, pills, drawer slides)
  - `--ease-drawer`: `cubic-bezier(0.32, 0.72, 0, 1)` (`320ms` cart & quick-view drawers)
  - Tactile spring (`motion/react`): `{ type: "spring", stiffness: 420, damping: 30 }` for sliding kit tab indicators & bouncy poster pill micro-interactions.
  - Button press feedback: `transform: scale(0.97)` on `:active` (`140ms`).
  - Hover gating: All hover lifts/un-tilts gated inside `@media (hover: hover) and (pointer: fine)`.
- **Focal Motion Moments (Strictly 2):**
  1. **Hero Interactive Mascot + Cursor-Tracking Toy Gate** (Rive-ready `<PetMascotStage />` with live spring-physics vector mascot fallback).
  2. **Pinned `EAT → PLAY → REST` Background-Flood Chapters + Velocity Marquee** (GSAP 3 `ScrollTrigger` + `Lenis`, disabled cleanly on `<1024px` touch viewports & `prefers-reduced-motion: reduce` so mobile scroll is never hijacked).
- **RTL Motion Rules:**
  - Kinetic marquee reverses horizontal translate direction when `dir="rtl"`.
  - Cart drawer enters from `inline-end` (right in LTR, left in RTL).
  - Sliding kit tab indicator mirrors natively via logical flex layout.

## 6. Explicit Anti-Patterns (Never Ship)
- No beige carpeted cat trees, paw-print clip art, or cute pet-shop pastels.
- No kicker/eyebrow labels above `<h1>` or section headings.
- No emojis as UI icons; no `Inter` headings; no purple/blue SaaS gradients.
- No `transition: all`; no `linear` UI transitions (except constant marquee); no `scale(0)` entrances.
- No horizontal overflow at `390px` or `1440px` in either `dir="ltr"` or `dir="rtl"`.
