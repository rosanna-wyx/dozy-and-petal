# GEMINI.md — Persistent Agent Instructions for Dozy & Petal

Always read [`DESIGN.md`](./DESIGN.md) before modifying any visual styles, components, layouts, copy, or content schemas in this repository.

## 1. Brand Identity & Creative Guardrails

- **Brand:** **Dozy & Petal** — independent handmade crochet floral and lifestyle studio based in Tokyo, Japan, inspired by quiet everyday life with Dozy (a British Longhair cat).
- **Aesthetic Benchmark:** Quiet luxury Japanese botanical & editorial lifestyle design (synthesizing Apple's photographic reverence, Oura's warm-paper rhythm, Saint Laurent's square-cornered gallery discipline, and Taste Skill 2.5's anti-slop rules).
- **Strict Visual Prohibitions:**
  - Never introduce SaaS aesthetics: no purple/indigo/blue gradients, no glassmorphism cards, no rounded `24px` bento boxes, no drop-shadows on cards or buttons, no pill-button spam, no emoji navigation, and no auto-playing carousels or marquees.
  - Keep page backgrounds on Warm Ivory (`#FAF8F3`) alternating with Soft Cream (`#F3EEE5`) and Deep Botanical Green (`#2E4036`) dark bands.
  - Keep corners architectural (`0px` on photo frames, `2px` on buttons and form inputs).

## 2. Honesty & Business Information Rules

- **Zero Fabricated Data:** Never invent store URLs, product prices, inventory counts, shipping fees, customer reviews, trust badges, or founder biographies.
- **Centralized Configuration (`src/config/site.ts`):**
  - Sales channel handles (`minne: dozypetal99`, `Creema: dozy&petal`, `Instagram`) and URLs live exclusively in `src/config/site.ts`.
  - Keep channel links inactive (`confirmedUrl: false`, `url: null`) until the exact live destination URL is confirmed by the brand owner.
  - Keep `demoAssetMode: true` until all AI-generated visual preview stand-ins in `public/images/` and `public/videos/` are replaced with real photographs/videos of Dozy & Petal's handmade works and Dozy. Never present generated stand-ins as live purchasable inventory.

## 3. Multilingual Parity (`ja` / `en` / `zh`)

- Japanese (`ja`, mounted at root `/`) is the default primary language.
- English (`/en/`) and Simplified Chinese (`/zh/`) must remain 100% translated with zero untranslated UI strings.
- Whenever adding a UI label in `src/i18n/ui.ts` or adding a JSON entry in `src/content/products/` or `src/content/journal/`, always provide `ja`, `en`, and `zh` fields.

## 4. Technical & Accessibility Requirements

- **Stack:** Astro 5 static site generation (`output: 'static'`), strict TypeScript, vanilla scoped CSS + `src/styles/global.css`, zero unnecessary client JS frameworks.
- **GitHub Pages Base Path Safety:** Always wrap internal routes with `localePath(locale, ...)` and static asset paths with `withBase(...)` from `src/utils/paths.ts` so subdirectory hosting (`/dozy-and-petal/`) never breaks links or media.
- **Accessibility & Performance:**
  - Maintain WCAG 2.2 AA contrast (`>= 4.5:1` for normal text) across both `#FAF8F3` and `#F3EEE5` surfaces.
  - Every `<img>` must include explicit `width`, `height`, and descriptive localized `alt`.
  - Animate only `transform` and `opacity`, and honor `@media (prefers-reduced-motion: reduce)`.
- **Verification Gate:** Always run `npm run verify` (`astro check && astro build && playwright test`) before committing or deploying changes.
