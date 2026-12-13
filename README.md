# Dozy & Petal — Official Brand Website

Official multilingual brand storefront, editorial product archive, vertical short-film studio journal, and custom-order inquiry platform for **Dozy & Petal** — an independent handmade crochet floral and lifestyle studio based in Tokyo, Japan.

Built with **Astro 5 + TypeScript**, static site generation (`output: 'static'`), automated **Playwright + Axe WCAG 2.2 AA** verification, and **GitHub Actions** deployment for GitHub Pages.

---

## 1. Running the Project Locally

**Prerequisites:** Node.js 20+ (tested on Node 22 & Node 26) and `npm`.

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev
# Open: http://localhost:4321/dozy-and-petal/

# 3. Run TypeScript & Astro content schema checks
npm run check

# 4. Build the production static site into ./dist
npm run build

# 5. Preview the production build locally
npm run preview

# 6. Run the full Playwright + WCAG 2.2 AA browser test suite
npm run test
```

> **Note on Subdirectory Base Path:** By default, `astro.config.mjs` builds under `/dozy-and-petal/` so routes and assets work identically on GitHub Pages project hosting (`https://<username>.github.io/dozy-and-petal/`). To run or build at root `/` (for example, after connecting a custom domain), run `SITE_BASE=/ npm run dev` or `SITE_BASE=/ npm run build`.

---

## 2. How to Add a New Product

Products are managed purely via structured JSON files in [`src/content/products/`](./src/content/products/) — **no frontend Astro component editing is required**.

1. Duplicate an existing file in `src/content/products/`, e.g. `src/content/products/my-new-bouquet.json`.
2. Fill in the validated fields (defined in [`src/content.config.ts`](./src/content.config.ts)):
   - `slug`: URL-safe identifier (becomes `/collection/<slug>/`, `/en/collection/<slug>/`, `/zh/collection/<slug>/`).
   - `order`: Number controlling display order (`1`, `2`, `3`…).
   - `featured`: `true` to highlight on the homepage Collection preview.
   - `category`: One of `"bouquets" | "single-flowers" | "flower-baskets" | "bridal" | "seasonal"`.
   - `name`, `subtitle`, `description`, `customizationInfo`: Localized objects `{ "ja": "...", "en": "...", "zh": "..." }`.
   - `images`: Array of `{ "src": "/images/products/...", "width": 1000, "height": 1250, "alt": { "ja": "...", "en": "...", "zh": "..." }, "isDemoStandIn": false }`.
   - `video` *(optional)*: `{ "mp4": "/videos/...", "webm": "/videos/...", "poster": "/images/...", "externalUrl": null }` or `null`.
3. Run `npm run check` to validate your JSON against the schema automatically.

---

## 3. How to Update Prices and Inventory

Open the product's JSON file in [`src/content/products/`](./src/content/products/):

- **Price:**
  - Set `"priceJpy": 12800` (integer JPY) to automatically format currency across locales (`￥12,800` / `¥12,800`).
  - Keep `"priceJpy": null` when unconfirmed (displays a polite notice directing visitors to official channels), or set `"priceNote": { "ja": "...", "en": "...", "zh": "..." }`.
- **Availability & Confirmed Inventory:**
  - `"availability"`: `"ready-made"` | `"custom-order"` | `"inquiry-only"`.
  - `"confirmedInventory"`: Set to `true` once real product photography and live stock are confirmed.
  - `"purchaseLinks"`: Set specific confirmed URLs for `"minne"`, `"creema"`, or `"instagram"` if linking directly to an individual product listing.

---

## 4. How to Upload & Replace Product Photographs (Asset Inventory)

All static media lives under `public/images/` and `public/videos/`:

| Directory | Purpose | Current Files & Status |
| :--- | :--- | :--- |
| `public/images/brand/` | Official brand emblem, favicons, hero image, OG share image | `logo-emblem.webp`, `favicon-64.png`, `apple-touch-icon.png` (**Real from `Logo.png`**)<br>`hero-bouquet.webp`, `og-share.jpg` (**Demo Stand-In — Replace**) |
| `public/images/products/` | Product photographs (`4:5` or `3:4` portrait recommended, `1000–1400px` wide WebP) | `bouquet-signature.webp`<br>`single-tulip-chamomile.webp`<br>`basket-garden.webp`<br>`bridal-heirloom.webp`<br>`seasonal-camellia.webp`<br>(**All Demo Stand-Ins — Replace**) |
| `public/images/studio/` | Behind-the-scenes process, yarn palettes, gift wrapping (`9:16` or `4:5` WebP) | `process-crocheting-petal.webp`<br>`yarn-palette-morning.webp`<br>`wrapping-linen-bouquet.webp`<br>(**All Demo Stand-Ins — Replace**) |
| `public/images/dozy/` | Real photographs of Dozy (British Longhair cat) | `dozy-studio-yarn.webp`<br>`dozy-afternoon-nap.webp`<br>(**Demo Stand-Ins — Replace with real photos of Dozy**) |
| `public/videos/` | Short-form `9:16` vertical videos (`.mp4` + optional `.webm`) | `reel-crochet-process.{mp4,webm}`<br>`reel-yarn-palette.{mp4,webm}`<br>`reel-wrapping-gift.{mp4,webm}`<br>`reel-life-with-dozy.{mp4,webm}`<br>(**Demo Reels — Replace with real Reels**) |

### Simple Photo Optimization Command (macOS Homebrew `webp`)
```bash
cwebp -q 84 -resize 1200 0 path/to/original-photo.jpg -o public/images/products/my-photo.webp
```

Once all demo stand-in photos are replaced with your real photographs:
1. Set `"isDemoStandIn": false` on replaced image entries in `src/content/products/*.json` and `src/content/journal/*.json`.
2. Open [`src/config/site.ts`](./src/config/site.ts) and change `demoAssetMode: true` → `demoAssetMode: false` to hide the Visual Preview Mode notice banner across the entire website.

---

## 5. How to Publish a New Journal Entry & Add a Crochet Video

1. Compress your vertical `9:16` video so mobile visitors enjoy fast playback without committing huge raw camera files (target `540×960` or `720×1280`, `< 5 MB`):
   ```bash
   ffmpeg -i raw-reel.mov -vf "scale=720:-2" -c:v libx264 -crf 26 -preset slow -movflags +faststart -an public/videos/my-new-reel.mp4
   ```
   *(If audio is desired, replace `-an` with `-c:a aac -b:a 96k`.)*
2. Save a `9:16` WebP poster thumbnail into `public/images/studio/my-new-reel-poster.webp`.
3. Create a new JSON file in [`src/content/journal/`](./src/content/journal/), e.g. `src/content/journal/spring-tulip-study.json`, specifying:
   - `category`: `"behind-the-scenes"` | `"crochet-process"` | `"flower-arrangements"` | `"day-in-the-studio"` | `"life-with-dozy"` | `"seasonal-inspirations"` | `"gift-ideas"`.
   - `title`, `excerpt`, `body` (array of localized paragraphs), `poster`, and `video` (`mp4`, `webm`, `durationSeconds`, or `externalUrl`).

---

## 6. How to Modify Translations (`日本語 / EN / 中文`)

- **Interface labels, navigation, hero copy, Our Story chapters, Custom Order form labels, and SEO defaults:** Edit [`src/i18n/ui.ts`](./src/i18n/ui.ts). Every key is structured side-by-side under `ja`, `en`, and `zh`.
- **Product & Journal content:** Edit the localized `{ "ja": "...", "en": "...", "zh": "..." }` fields directly inside [`src/content/products/*.json`](./src/content/products/) and [`src/content/journal/*.json`](./src/content/journal/).

---

## 7. How to Change Social Media & Sales Channel Links

Open [`src/config/site.ts`](./src/config/site.ts) and update `SITE_CONFIG.channels`:

```ts
instagram: {
  id: 'instagram',
  name: 'Instagram',
  accountName: '@your_confirmed_handle',
  url: 'https://www.instagram.com/your_confirmed_handle/',
  confirmedUrl: true, // <-- Flip to true to activate clickable purchase/DM buttons site-wide!
  ...
},
minne: {
  id: 'minne',
  name: 'minne',
  accountName: 'dozypetal99',
  url: 'https://minne.com/@dozypetal99', // <-- Confirm exact URL first
  confirmedUrl: true,
  ...
},
creema: {
  id: 'creema',
  name: 'Creema',
  accountName: 'dozy&petal',
  url: 'https://www.creema.jp/c/...', // <-- Confirm exact URL first
  confirmedUrl: true,
  ...
}
```

As soon as `confirmedUrl` is set to `true` with a valid `url`, all purchase buttons on Product Detail pages, Shopping & Contact, Custom Orders (direct Instagram DM button), and Footer links automatically activate.

---

## 8. How to Update the Brand Logo

Replace `Logo.png` or regenerate the optimized web icons directly into `public/images/brand/`:

```bash
cwebp -q 88 -resize 800 800 Logo.png -o public/images/brand/logo-emblem.webp
sips -z 180 180 Logo.png --out public/images/brand/apple-touch-icon.png
sips -z 64 64 Logo.png --out public/images/brand/favicon-64.png
```

---

## 9. Deploying & Redeploying to GitHub Pages

Automated deployment is configured in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. Push your repository to GitHub on the `main` branch (recommended repository name: `dozy-and-petal`).
2. In your GitHub repository, navigate to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every `git push origin main` (or manual click on **Actions → Deploy Dozy & Petal to GitHub Pages → Run workflow**) will automatically:
   1. Install dependencies (`npm ci`)
   2. Run `astro check`
   3. Build static pages (`npm run build`)
   4. Run Playwright visual, functional & WCAG 2.2 AA tests (`npm run test`)
   5. Upload `./dist` and deploy to GitHub Pages.

---

## 10. Connecting a Custom Domain in the Future

When you purchase a custom domain (for example, `dozyandpetal.com`):

1. Add a file `public/CNAME` containing your domain on a single line:
   ```text
   dozyandpetal.com
   ```
2. In GitHub **Settings → Environments / Actions Variables**, add repository variables:
   - `SITE_URL` = `https://dozyandpetal.com`
   - `PUBLIC_CONFIRMED_SITE_URL` = `https://dozyandpetal.com`
   - `SITE_BASE` = `/`
3. Configure your DNS provider's `A` / `AAAA` (or `CNAME` for `www`) records to point to GitHub Pages IP addresses, then enable **Enforce HTTPS** in GitHub **Settings → Pages**.

---

## 11. Checklist of Missing Brand Assets & Unconfirmed Business Information

Before switching `demoAssetMode` to `false` for public commercial launch, confirm and replace the following:

- [ ] **Exact Instagram Handle & URL** (`SITE_CONFIG.channels.instagram` in `src/config/site.ts`)
- [ ] **Exact Minne Shop URL** for account `dozypetal99` (`SITE_CONFIG.channels.minne`)
- [ ] **Exact Creema Shop URL** for account `dozy&petal` (`SITE_CONFIG.channels.creema`)
- [ ] **Real Photographs of Dozy** (`public/images/dozy/dozy-studio-yarn.webp`, `dozy-afternoon-nap.webp`)
- [ ] **Real Product Photographs** (`public/images/brand/hero-bouquet.webp` & `public/images/products/*.webp`)
- [ ] **Real Studio Process Photographs & 9:16 Short Videos** (`public/images/studio/*.webp` & `public/videos/*.mp4`)
- [ ] **Confirmed Product Prices (`priceJpy`), Exact Dimensions, Yarn Material Breakdowns, and Stock Flags** (`src/content/products/*.json`)
- [ ] **Optional Direct Contact Email** (`SITE_CONFIG.contactEmail` in `src/config/site.ts`, if desired alongside Instagram DM)
- [ ] **Disable Demo Mode** (`demoAssetMode: false` in `src/config/site.ts`)
