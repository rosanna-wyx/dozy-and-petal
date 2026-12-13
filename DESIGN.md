---
version: "1.0"
name: "Dozy & Petal Design System"
brand: "Dozy & Petal"
origin: "Tokyo, Japan"
description: "Quiet-luxury Japanese botanical & handmade crochet lifestyle design system. Synthesizes Apple's photographic reverence and invisible UI clarity, Oura's warm-paper editorial rhythm, Saint Laurent's square-cornered gallery restraint, and Taste Skill 2.5's strict anti-slop rules."

colors:
  canvas-ivory: "#FAF8F3"
  surface-cream: "#F3EEE5"
  surface-linen: "#EAE2D5"
  ink-charcoal: "#2C2723"
  ink-muted: "#5E564E"
  ink-subtle: "#867C72"
  botanical-deep: "#2E4036"
  botanical-hover: "#233229"
  sage-muted: "#A8B39D"
  sage-wash: "#E7ECE2"
  rose-dusty: "#D7A6A2"
  rose-deep: "#8E5B57"
  rose-wash: "#F5EAE8"
  hairline: "#DED6C9"
  hairline-strong: "#C7BDB0"
  on-dark: "#FAF8F3"
  on-dark-muted: "#C8C2B8"

typography:
  en-serif: "'Cormorant Garamond', 'Shippori Mincho', Georgia, serif"
  jp-serif: "'Shippori Mincho', 'Noto Serif JP', serif"
  zh-serif: "'Noto Serif SC', 'Shippori Mincho', serif"
  sans-body: "'Plus Jakarta Sans', 'Noto Sans JP', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif"

spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  3xl: "64px"
  section-mobile: "72px"
  section-desktop: "120px"

radii:
  none: "0px"
  subtle: "2px"
  soft: "4px"
---

# Dozy & Petal — Official Design System (`DESIGN.md`)

## 1. Visual Theme & Atmosphere

**Dozy & Petal** is an independent handmade crochet floral and lifestyle studio based in Tokyo, Japan, inspired by quiet everyday life with Dozy, a British Longhair cat, and the unhurried craft of crochet flowers that never fade.

The website must feel like stepping into an intimate, sunlit Tokyo floral atelier and opening a printed art-book lookbook (in the spirit of *&Premium*, *Kinfolk*, Arts & Science, and Aesop, executed with Apple's typographic and structural precision).

### Core Design Pillars
1. **Photography-First Pedestal (Apple & Saint Laurent):** UI chrome recedes completely. Photographs of yarn textures, botanical arrangements, studio process, and Dozy carry 90% of the emotional weight. Zero decorative gradients, zero glassmorphism cards, zero SaaS badges, zero drop shadows on cards or buttons.
2. **Warm Paper Worlds (Oura & Anthropic):** Pure `#FFFFFF` is avoided as a page background. Every page breathes on **Warm Ivory (`#FAF8F3`)**, alternating rhythmically with **Soft Cream (`#F3EEE5`)** packshot stages and a single grounding **Deep Botanical (`#2E4036`)** or **Warm Charcoal (`#2C2723`)** editorial/closing band.
3. **Architectural Quietude (Taste Skill 2.5):**
   - Equal left and right content edges (`max-width: 1280px`, `80px` desktop gutters, `24px` mobile gutters) on a strict 12-column grid.
   - Asymmetric editorial splits (5/7 or 6/6) rather than repetitive 3-card SaaS grids.
   - Crisp gallery corners (`0px` to `2px` on photographs and editorial tiles; `2px` on buttons and form inputs — never pill-shaped button spam or bloated `24px` rounded cards).
   - Plain, honest storytelling copy with zero fabricated prices, reviews, inventory counts, or urgency banners.

---

## 2. Color Palette & Accessibility Roles

Refined from the brand's natural palette to guarantee **WCAG 2.2 AA** contrast across all three languages (`ja`, `en`, `zh`):

| Token | Hex | Contrast vs `#FAF8F3` | Functional Role |
| :--- | :--- | :--- | :--- |
| `--bg-ivory` | `#FAF8F3` | — | Default primary page canvas (Warm Ivory paper) |
| `--bg-cream` | `#F3EEE5` | — | Alternating editorial band, product packshot pedestal, subtle card surface |
| `--bg-linen` | `#EAE2D5` | — | Active filter surface, subtle tag surface, secondary button hover |
| `--ink-primary` | `#2C2723` | **13.6 : 1** (AAA) | Primary headlines, body copy, navigation links, hairline base |
| `--ink-muted` | `#5E564E` | **6.7 : 1** (AA) | Supporting copy, bilingual sub-captions, metadata, dimensions, dates |
| `--ink-subtle` | `#867C72` | **3.9 : 1** (Large/UI) | Decorative index numerals (`01`, `02`), subtle dividers (never small body text) |
| `--accent-botanical` | `#2E4036` | **10.6 : 1** (AAA) | **Single decisive primary action fill** (primary CTA buttons, active focus ring, dark editorial band) |
| `--accent-botanical-hover` | `#233229` | **12.8 : 1** (AAA) | Primary CTA hover & active state |
| `--accent-rose` | `#D7A6A2` | Decorative / Surface | Dusty Rose botanical accent: subtle 2px underlines, category dot markers, `#F5EAE8` wash surfaces |
| `--accent-rose-ink` | `#7D4B47` | **6.1 : 1** (AA) | Accessible text companion when rose tone is used for status labels (e.g., Custom Order notice) |
| `--accent-sage` | `#A8B39D` | Decorative / Surface | Muted Sage accent: botanical rules, `#E7ECE2` ready-made status surface paired with `#2E4036` ink |
| `--border-hairline` | `#DED6C9` | — | 1px architectural rules separating spec rows, navigation bar, and table lists |

**Strict Color Guardrails:**
- Never use purple, indigo, neon blue, or CSS mesh gradients.
- Never place white text over Dusty Rose (`#D7A6A2`) or Muted Sage (`#A8B39D`); use `--accent-botanical` (`#2E4036`) for filled dark buttons with `#FAF8F3` text.
- Demo/Concept photography notices use a calm `#F3EEE5` band with a `1px solid #DED6C9` border and `#5E564E` text — honest, clear, and harmonious.

---

## 3. Multilingual Typography System

Because **Dozy & Petal** serves primarily Japanese visitors while welcoming English and Simplified Chinese readers, typography adapts dynamically via `<html lang="ja|en|zh">`:

### Font Stack Pairing
- **English Editorial Display (`--font-en-display`):** `'Cormorant Garamond'`, weight `400` and `500` (with italic `400i` for poetic sub-phrases). Paired silently inside Japanese/Chinese headings for Latin words (*Dozy & Petal*, numerals, collection indices).
- **Japanese Editorial Serif (`--font-jp-serif`):** `'Shippori Mincho'` / `'Noto Serif JP'`, weight `400` and `500`. Chosen for its delicate brush terminals that echo Japanese floral & literary magazines.
- **Simplified Chinese Editorial Serif (`--font-zh-serif`):** `'Noto Serif SC'`, weight `400` and `500`.
- **Multilingual Body Sans (`--font-sans`):** `'Noto Sans JP'` (ja), `'Noto Sans SC'` (zh), and `'DM Sans'` / system sans (en) — clean, open counters, weight `400` and `500` (never heavy `700`–`900` blocks).

### Type Hierarchy Scale (Desktop 1440px → Mobile 375px)

| Role | Desktop | Mobile | Line Height | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Headline (`h1`)** | `clamp(2.35rem, 4.2vw, 3.75rem)` | `2.15rem` (34px) | `1.22` (EN `1.08`) | `-0.01em` (JP `0.03em`) | `text-wrap: balance` / `auto-phrase` feel; bilingual whisper linepaired cleanly |
| **Section Headline (`h2`)** | `clamp(1.75rem, 2.8vw, 2.5rem)` | `1.65rem` (26px) | `1.28` | `0.02em` | Editorial serif, weight 400–500 |
| **Editorial Subhead (`h3`)** | `clamp(1.2rem, 1.6vw, 1.45rem)` | `1.15rem` (18.5px) | `1.4` | `0.01em` | Product titles & journal headlines |
| **Lead Paragraph** | `1.125rem` (18px) | `1.0rem` (16px) | `1.85` (JP/ZH) / `1.65` (EN) | `0.02em` | Max measure `60ch` (`38em` in CJK) |
| **Body Copy** | `1.0rem` (16px) | `1.0rem` (16px) | `1.8` (JP/ZH) / `1.65` (EN) | `0.015em` | Minimum 16px for effortless reading & zero iOS input zoom |
| **Metadata / Spec Row** | `0.875rem` (14px) | `0.875rem` (14px) | `1.5` | `0.02em` | Dimensions, craft hours, availability, dates |
| **Eyebrow / Index** | `0.8125rem` (13px) | `0.8125rem` (13px) | `1.4` | `0.08em` | English/bilingual section index (`01 — Collection`), minimum 13px |

**CJK Line-Wrapping Rule:** Avoid orphaned single characters at the end of Japanese headlines by composing natural phrase breaks (`<span class="ib">`) and `word-break: keep-all` / `overflow-wrap: anywhere` where appropriate.

---

## 4. Layout, Grid & Spatial Rhythm

- **Container (`.wrap`):** `width: min(100% - 2 * var(--gutter), 1280px)` where `--gutter` is `24px` (`< 768px`), `48px` (`768px–1199px`), and `80px` (`≥ 1200px`). Every header, hero, section, and footer aligns strictly to the exact same left and right container lines.
- **12-Column Architectural Grid:** `24px` desktop column gap (`16px` mobile).
- **Editorial Asymmetry over Card Grids:**
  - *Homepage Hero:* Split or full-stage editorial composition — serene crochet floral bouquet photograph occupying 7 columns on `--bg-cream` stage, paired with 5-column typographic introduction (`「枯れない花に、想いを込めて。」` + `"Flowers that never fade."`), craftsmanship fact (`5–8 hours per signature bouquet`), and two refined CTAs.
  - *Curated Collection Preview:* Asymmetric lookbook gallery (e.g., large 6-column signature bouquet anchor paired with offset 6-column dual-item stack, or clean 3-column packshot gallery on `#F3EEE5` portrait 4:5 frames without card borders or box shadows).
  - *Craftsmanship Chapter:* Two-column editorial narrative with macro yarn texture photography and hairline-ruled specification facts (`40–50 cm`, `5–8 hours`, `100% hand-crocheted petal by petal`).
  - *Studio & Journal (9:16 Vertical Reels):* Magazine-style vertical video shelf featuring genuine `9:16` portrait frames (`aspect-ratio: 9 / 16`), custom tactile play/pause controls, poster thumbnails, lazy loading, and editorial notes alongside — never resembling an embedded social widget.

---

## 5. Component Specifications

### Navigation Header (`header.site-header`)
- Fixed/sticky top bar, `72px` desktop / `60px` mobile, solid `#FAF8F3` background (with subtle `rgba(250, 248, 243, 0.94)` + `1px solid var(--border-hairline)`), zero drop shadow.
- **Left:** Brand wordmark (`Dozy & Petal` set in Cormorant Garamond + subtle emblem mark).
- **Center:** Clean text navigation (`Collection`, `Our Story`, `Studio & Journal`, `Custom Orders`, `Shop & Contact`) with a 1px underline that draws smoothly on hover and persists (`2px` `--accent-botanical`) on `aria-current="page"`.
- **Right:** Functional language switcher (`日本語 / EN / 中文`) with accessible `aria-label` and `aria-current`, plus mobile menu toggle (`44×44px` hit target) below `960px`.
- **Mobile Drawer:** Full-viewport calm ivory sheet (`overscroll-behavior: contain`), generous `52px` row height, language selector, and studio channels at the foot.

### Buttons (Two Grammars Only)
1. **Primary Button (`.btn-primary`):** Background `#2E4036` (`--accent-botanical`), text `#FAF8F3`, height `46px`, padding `0 26px`, `border-radius: 2px`, font-size `15px`, weight `500`. Hover shifts to `#233229` and lifts `-1px`; active presses `scale(0.985)`.
2. **Secondary Button (`.btn-secondary`):** Transparent fill, `1px solid #2C2723` (or `#C7BDB0`), text `#2C2723`, height `46px`, padding `0 26px`, `border-radius: 2px`. Hover fills with `#F3EEE5` and sharpens border to `#2C2723`.
3. **Editorial Text Link (`.link-editorial`):** Inline text with a quiet `1px` bottom rule and subtle `→` (`svg.arrow-icon` shifting `3px` right on hover).

### Product Packshot Tile (`.product-tile`)
- **No outer card box, no drop shadow, no rounded card border.**
- Image frame: `aspect-ratio: 4 / 5`, background `#F3EEE5`, `overflow: hidden`, `border-radius: 0px` (or `2px`). Image scales gently `1.0 → 1.025` over `600ms cubic-bezier(0.22, 1, 0.36, 1)` on pointer hover.
- Below image (`16px` top gap): Category & availability indicator in `13px` `--ink-muted` (with a tiny `6px` botanical sage or dusty rose dot), Product Title in `18px` editorial serif, and Price / Status (`価格未定・お問い合わせ` / `Price upon confirmation` when unconfirmed in config).

### Vertical 9:16 Video Frame (`.reel-player`)
- `aspect-ratio: 9 / 16`, background `#EAE2D5`, poster image visible immediately from first paint.
- Click-to-play `<video preload="none" playsinline>` supporting local `.mp4` / `.webm` and optional external link fallback.
- Accessible `<button>` overlay (`48×48px` minimum hit target, `aria-label` dynamically announcing Play/Pause + title), keyboard operable (`Space`/`Enter`), with mute/unmute toggle and automatic pause of sibling videos when one starts playing.
- Under `prefers-reduced-motion: reduce`, any optional ambient hero video pauses automatically on its poster frame.

### Custom-Order Inquiry Composer (Static-Safe Architecture)
- Hairline-bordered architectural form fields (`height: 48px`, `background: #FAF8F3`, `border: 1px solid #C7BDB0`, `border-radius: 2px`, `font-size: 16px` to prevent iOS zoom).
- Every control has an explicit visible `<label for="...">`, proper `name`, `autocomplete`, and inline accessible validation (`aria-invalid`, `aria-describedby`).
- Generates a beautifully formatted multilingual inquiry summary (Japanese / English / Chinese) in a live preview sheet with one-click **Copy Inquiry Message** (`navigator.clipboard` + `aria-live="polite"` confirmation) and conditional direct links to confirmed channels (Instagram DM, Minne `dozypetal99`, Creema `dozy&petal`). Unconfirmed URLs remain safely inactive with clear status explanations rather than broken or fabricated links.

---

## 6. Motion & Interaction Rules

- **Compositor-Only Properties:** Animate `transform` and `opacity` exclusively. Never use `transition: all`.
- **Curves:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` for entrances and image hovers; `--ease-ui: cubic-bezier(0.2, 0.8, 0.2, 1)` for `150ms` button/link feedback.
- **Restraint:**
  - Hero entrance runs once on initial load (`~800ms` gentle settle).
  - Subtle image hover zoom (`1.025`).
  - Zero scroll-jacking, zero custom cursors, zero loading splash screens, zero infinite marquees or auto-advancing carousels.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables all transforms/entrances immediately and pauses any background video.

---

## 7. Honesty & Content Configuration Rules

1. **Zero Fabricated Business Data:** Do not invent store URLs, product prices, shipping fees, customer testimonials, review stars, or founder biographies.
2. **Centralized Config (`src/config/site.ts`):** Store all sales channel accounts (`Minne: dozypetal99`, `Creema: dozy&petal`, `Instagram`), contact settings, lead times (`~1 month` for custom arrangements), and demo-mode flags in one strongly-typed configuration file.
3. **Demo Asset Transparency:** Because initial studio photographs are generated/curated visual placeholders alongside the user's real `Logo.png`, clearly mark demo imagery via a refined, toggleable editorial notice (`DEMO_ASSET_MODE = true` in `src/config/site.ts`) and never present AI-generated example flowers as immediately purchasable stock items.
