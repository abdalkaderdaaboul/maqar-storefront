# MAQAR (مقر) — Design-First Pet Interiors Storefront (UAE)

Bilingual (**English LTR + Arabic RTL**) editorial e-commerce storefront for **MAQAR**, a design-first pet furniture and apartment-reset brand built for high-rise homes in Abu Dhabi & Dubai.

## Architecture & Craft
- **Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4 (`@theme` tokens mapped 1:1 to `DESIGN.md`), `lucide-react`, `motion/react`, `gsap` + `ScrollTrigger`, `lenis`, and `@rive-app/react-canvas`.
- **Design System (`DESIGN.md`):** Locked editorial Riso-poster palette (`#F6F4EF` Off-White, `#1C1C1B` Charcoal, `#CE1C24` Red, `#1F4E96` Blue) paired with UAE apartment material finishes (`Travertine Sand`, `Alabaster`, `Olive/Ash`, `Walnut`, `Matte Black Sisal`), `1.5px` architectural poster borders (zero stacked card shadows), `Bricolage Grotesque` + `Plus Jakarta Sans` (LTR), and `IBM Plex Sans Arabic` (RTL, zero negative letter-spacing).
- **7-Section Storefront Flow:**
  1. **Hero Poster + Interactive Mascot Toy Gate** (`PetMascotStage` — Rive-ready `/rive/pet-mascot.riv` stage with live cursor-tracking pupils, swiveling ears, tossable red yarn toy, and above-the-fold product anchor).
  2. **Sticky `EAT → PLAY → REST` Background-Flood Chapters** (GSAP `ScrollTrigger` desktop progress scrub flooding `#1F4E96 → #CE1C24 → #1C1C1B` with zero mobile scroll hijacking).
  3. **RTL-Safe Kinetic Velocity Marquee** (GSAP scroll velocity boost, auto-reversing in `dir="rtl"`, reduced-motion safe).
  4. **Asymmetric `1.5px`-Bordered 15-Piece Catalog** (category filters, UAE 3-palette previewer, per-card finish swatch selectors, VAT-inclusive AED + Tabby/Tamara `4×` zero-surcharge math, Quick-View specs modal).
  5. **Sliding 3-Tier Apartment Reset Kit Builder** (`The Day-1 Edit`, `Apartment Signature`, `Deposit-Saver Suite` with spring `layoutId` tab indicator, Tier 3 anchor choice, and 60-day Velcro sisal refill engine).
  6. **Tilted Polaroid Pull-Quotes & UAE Engineering Moats** (tagged by UAE tower/neighborhood, pet breed, and kit tier + Dubai Law No. 26 Art. 21 proof).
  7. **Clickable Sleeping-Cat Poster Footer** (click to wake the cat for deadpan UAE apartment quips + 60-day refill drop signup with validation/loading/error/success states).

## Local Development

```bash
npm install
npm run dev
```

To drop in a custom Rive binary, place `pet-mascot.riv` at `public/rive/pet-mascot.riv`.

## Visual QA (`mcp-out/`)
```bash
python3 scripts/capture.py http://localhost:3000 final
```
