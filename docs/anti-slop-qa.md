# Anti-Slop & Technical QA Rubric

Every page must pass **ALL 4 Technical Tiers** AND score **>= 12/15 on the Anti-Slop Rubric** before completion.

---

## Part A: Tiered Engineering Gates (Pass/Fail in Order)

### Tier 1 — Structure & Mobile Stop-Gate (MUST PASS BEFORE TIER 2)
- [ ] **T1.1 Single H1 & Hero Clarity:** Exactly one `<h1>`; headline is ~10 words communicating *what* + *for whom*; visual preview peeks above the fold ("show, don't tell to scroll").
- [ ] **T1.2 Grid & Alignment:** Sections align cleanly to `DESIGN.md` container/grid; body text is `text-start` (left-aligned in LTR / right-aligned in RTL).
- [ ] **T1.3 Type Hierarchy:** Follows `DESIGN.md` scale; max 1 font pair; zero unintended `Inter` defaults.
- [ ] **T1.4 Mobile 390px + Desktop 1440px Playwright Check:** Real screenshots captured at `390×844` and `1440×900`; ZERO horizontal overflow (`scrollWidth <= innerWidth`), zero clipped text, zero overlapping elements.

### Tier 2 — Visual System & Token Fidelity
- [ ] **T2.1 Semantic Tokens Only:** Zero hardcoded arbitrary colors or random spacing values (`13px`, `19px`) outside `DESIGN.md` variables.
- [ ] **T2.2 Color Restraint (60-30-10):** Tinted neutral canvas + single brand accent reserved for primary actions/emphasis.
- [ ] **T2.3 Surface & Icon Discipline:** Single radius scale; border OR shadow (never both on the same card); single icon set (`lucide-react`); ZERO emojis used as UI icons.
- [ ] **T2.4 RTL Compliance (if enabled):** Logical CSS properties used everywhere; `dir="rtl"` verified via screenshot; zero negative tracking on Arabic text.

### Tier 3 — Intentional Motion & Interaction
- [ ] **T3.1 Spring / Eased UI Physics:** Hover, press, modal, and drawer transitions use `120–250ms` ease-out or spring physics; ZERO default `linear` UI transitions.
- [ ] **T3.2 Hero-Only Spectacle:** Heavy motion (GSAP ScrollTrigger, WebGL, 3D/Spline) confined to 1–2 focal moments with a clean static fallback; never sprinkled everywhere.
- [ ] **T3.3 GPU-Only & Reduced Motion:** Animations mutate `transform` / `opacity` only (zero layout thrash); `@media (prefers-reduced-motion: reduce)` degrades gracefully to opacity-only or instant transitions.

### Tier 4 — Accessibility, Performance & Copy Polish
- [ ] **T4.1 WCAG AA Contrast:** Body text `>= 4.5:1`, large text & UI controls `>= 3:1`.
- [ ] **T4.2 Keyboard & Touch Accessibility:** Visible `:focus-visible` states on every interactive element, semantic HTML landmarks (`header`, `main`, `nav`, `footer`), `alt` text on meaningful images, touch targets `>= 44×44px`.
- [ ] **T4.3 Performance & Zero CLS:** Explicit image dimensions, below-fold media/3D lazy-loaded, no font-swap layout jumps, no console errors.
- [ ] **T4.4 Human Voice & Real States:** Zero AI-filler copy (*elevate, unlock, seamless, journey*); forms/lists include real loading, empty, and error states.

---

## Part B: 15-Point Anti-Slop Checklist (Score 0 or 1 · Min 12/15 to Ship)
1. Could this page be mistaken for a default AI template? *(0 if yes, 1 if genuinely distinct)*
2. Was it built from a named reference + `DESIGN.md` rather than a blank prompt?
3. Max one font pair used consistently (no Inter-by-default headings unless chosen)?
4. One icon set everywhere with zero emoji-as-icons?
5. Neutrals + one brand accent doing hierarchy work (no rainbow/purple gradients)?
6. Hero communicates *what + for whom* in ~10 words with a preview pulling the scroll?
7. Spacing strictly follows the token scale (no random per-section values)?
8. UI motion uses intentional springs/easing (no default linear transitions)?
9. Heavy motion (GSAP/Three.js/3D) is confined to the hero or 1–2 intentional moments?
10. Scroll triggers fire reliably and never hijack or break mobile scrolling?
11. Real, cohesive imagery and copy (zero lorem, zero generic stock smiles, zero AI text/hand artifacts)?
12. Copy sounds like a human with a point of view (zero *"elevate your journey"* filler)?
13. Verified via desktop (`1440px`) + mobile (`390px`) screenshots with zero overlap/overflow/CLS?
14. Every section earns its place for conversion or story (no filler bento grids)?
15. **Human Taste Gate:** Would you proudly sign your name to this in a portfolio?

---

## Part C: Awwwards `/jury` Benchmark (Score Each 0.0–10.0)
- **Design (40%):** Visual craft, typography, color harmony, art direction, originality.
- **Usability (30%):** Clarity, navigation, responsiveness, accessibility, speed, form/state polish.
- **Creativity (20%):** Memorable concept, tasteful signature interaction, editorial restraint.
- **Content (10%):** Specificity, message-match, proof, voice, absence of filler.
- **Weighted Score:** `(Design * 0.4) + (Usability * 0.3) + (Creativity * 0.2) + (Content * 0.1)` (Target: `>= 7.8 / 10` for commercial polish; `>= 8.5 / 10` for showcase craft).
