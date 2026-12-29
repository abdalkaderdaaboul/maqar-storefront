# Project: [Project Name] — [One-line purpose, target audience, primary conversion goal]

> Drop this file at your repository root. Google Antigravity loads `GEMINI.md` automatically.
> (Optional: run `ln -s GEMINI.md AGENTS.md` if you also open this repo in other coding agents.)

## 1. Tech Stack Defaults
- **Framework:** React / Next.js (App Router) + TypeScript + Tailwind CSS (v4 `@theme` tokens)
- **Primitives:** `shadcn/ui` (copy-owned, accessible Radix primitives)
- **Icons:** One icon set only — `lucide-react` (strictly ZERO emojis as UI icons)
- **UI Motion:** `motion/react` (springs & micro-interactions, 120–250ms)
- **Scroll / Showcase Motion:** `gsap` + `ScrollTrigger` + `lenis` (hero or max 1–2 story moments)
- **Visual Feedback (Dev only):** `agentation` toolbar paired with `agentation-mcp`
- **Deploy:** Vercel / Cloudflare Pages

## 2. Curated Component Routing (Parts Bin — Never the Whole Design)
Only pull third-party UI blocks from this approved list. Never invent unverified packages or mix conflicting Tailwind/animation stacks:
- **Core animated primitives:** `shadcn/ui` + Animate UI (`@animate-ui/cli`) or Motion Primitives
- **Hero effects / shaders / text:** React Bits (`@react-bits`) or Magic UI
- **AI / agent UI (tool calls, approvals, orbs):** `affectUI` (MIT) or `Libraries.dev` (MIT packages only)
- **Dashboards & charts:** `BoardUI` (MIT core) or `Evil Charts` (Recharts/ECharts)
- **Cross-library search:** `21st.dev` MCP (use sparingly; adapt every snippet to `DESIGN.md` tokens)

## 3. Non-Negotiable Engineering & Design Rules
1. **Read `DESIGN.md` first.** Every color, font family, size, radius, shadow, spacing value, and motion curve MUST map to a token in `DESIGN.md`. Zero hardcoded arbitrary hex/px values.
2. **Never build from a blank prompt.** Require a brief + 3 reference URLs (extracted via Dembrandt MCP or Stitch MCP) before writing code.
3. **Build section by section.** Scaffold one section at a time (Hero first). Never generate an entire multi-section site in one shot.
4. **Give yourself eyes after every section.** Use Playwright MCP to capture both **desktop (`1440×900`)** and **mobile (`390×844`)** screenshots saved to `./mcp-out/`. Fix horizontal overflow, clipping, hierarchy, or spacing defects before moving to the next section.
5. **Motion restraint:** Springs/ease-out for UI feedback; never default `linear` transitions; animate `transform` and `opacity` only (zero layout shift); keep GSAP/Three.js strictly in the hero with a static fallback and `prefers-reduced-motion` support.
6. **Copy discipline:** Specific > clever. Hero headline ≤10 words stating *what* + *for whom*. Ban AI filler phrases (*"elevate"*, *"unlock"*, *"seamless"*, *"delve"*, *"revolutionize"*, *"next-generation"*, *"game-changer"*, *"your journey"*).
7. **Accessibility & Performance:** WCAG AA contrast (4.5:1 body, 3:1 large text/UI), visible `:focus-visible` states, touch targets ≥44×44px, semantic landmarks, lazy-loaded below-fold media/3D.
8. **RTL readiness (when Arabic/bilingual is enabled in `DESIGN.md`):** Use CSS logical properties (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `text-end`) and test `dir="rtl"` at both `390px` and `1440px`.
9. **Definition of Done:** Never claim completion without running the `web-qa-gate` skill against `docs/anti-slop-qa.md`, reporting the `✓ / ✗` Tier 1–4 status, Anti-Slop score (must be ≥12/15), and Playwright screenshots.
10. **Ask before:** Adding new npm dependencies, deleting files, or changing tokens in `DESIGN.md`.

## 4. Repeated Mistakes Log (Append One Line via `/learn` After Every Fix)
- `[YYYY-MM-DD]` Agent centered body paragraphs; left-align (`text-start`) all body copy unless `DESIGN.md` explicitly specifies centered display text.
- `[YYYY-MM-DD]` Agent stacked both borders and heavy drop shadows on cards; choose ONE depth strategy per `DESIGN.md`.
