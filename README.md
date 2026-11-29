# Capsulab

Capsulab is a local-first web app for previewing Steam capsule artwork, store page screenshots, and Steam Library assets before you upload them to Steamworks.

Live app: https://steam-capsule-preview.vercel.app/

Everything runs in your browser. Files stay on your machine and are never uploaded to a server.

![Capsulab Store Page preview](docs/screenshots/store-page.png)

## Why this exists

Steamworks gives you pixel dimensions for each capsule, but it does not show how your artwork actually reads once Steam shrinks your Small Capsule to 120x45 px in quick-search results, places discount badges over your Vertical Capsule, or puts your Library Capsule next to other games on a shelf.

Capsulab renders your assets inside Steam-accurate layouts so you can catch readability, contrast, and cropping issues early.

## Features

- **Batch drag-and-drop with auto-matching**: Drop a folder of exported capsules and Capsulab assigns each file to the right Steam slot by pixel dimensions, transparency, or filename keywords.
- **Store Page simulation**: Preview your Header Capsule (920x430), optional Page Background (1438x810), and an interactive 16:9 screenshot gallery with thumbnails, trailer overlay toggle, wishlist/follow state, pricing, and Steam Deck compatibility badge.
- **Featured and seasonal sale shelves**: Test your Main Capsule (1232x706) with interactive 2x2 screenshot hover previews, and compare your Vertical Capsule (748x896) next to neighboring games under Steam discount strips.
- **1:1 micro-legibility check**: Inspect your Small Capsule (462x174) downscaled to real Steam sizes (231x87, 184x69, and 120x45) inside a simulated search list where you can move your row up and down.
- **Steam Library Hero and Logo placement**: Composite your transparent Library Logo over the Library Hero (3840x1240) with anchor presets, width slider, and vertical offset controls, plus shelf (600x900) and recent games (920x430) previews.
- **Readability lab**: Switch between Normal, Grayscale (value/contrast check), Squint (blur test), and Dim Screen, or overlay Steam badge and discount safe zones.
- **A/B comparison and spec audit**: Flicker between Variant A and Variant B (`A` / `B` keys), validate every asset against Steam's 2x high-DPI dimensions, and export exact-size center-cropped PNGs directly from the browser.
- **English and Turkish UI**: Switch languages from the top bar at any time.

## Screenshots

### Featured & Seasonal Sale

![Featured and Seasonal Sale preview](docs/screenshots/featured-sale.png)

### Search Results & 1:1 Small Capsule Downscale

![Search and micro-legibility preview](docs/screenshots/search-micro.png)

### Steam Library Hero, Logo Placement & Shelf

![Steam Library preview](docs/screenshots/steam-library.png)

### A/B Variant Lab & Steamworks Spec Audit

![A/B comparison and Steamworks spec audit](docs/screenshots/ab-spec-audit.png)

## Supported Steamworks Specifications

| Asset | Target (2x) | Legacy (1x) | Required | Notes |
| --- | --- | --- | --- | --- |
| Header Capsule | 920 x 430 | 460 x 215 | Yes | Store sidebar, Daily Deals, recommendations |
| Small Capsule | 462 x 174 | 231 x 87 | Yes | Search rows (184x69) and quick-search dropdown (120x45) |
| Main Capsule | 1232 x 706 | 616 x 353 | Yes | Homepage Featured & Recommended carousel |
| Vertical Capsule | 748 x 896 | 374 x 448 | Yes | Seasonal sales and special offer grids |
| Page Background | 1438 x 810 | - | No | Atmospheric backdrop behind the store page |
| Library Capsule | 600 x 900 | 300 x 450 | Yes | 2:3 vertical box art on the Steam Library shelf |
| Library Hero | 3840 x 1240 | 1920 x 620 | Yes | Text-free wide banner behind the Library Logo |
| Library Logo | Up to 1280 x 720 | - | Yes | Transparent PNG wordmark with tight crop |
| Library Header | 920 x 430 | 460 x 215 | No | Recent Games card (falls back to Header Capsule) |
| Store Screenshots | 1920 x 1080 | - | Recommended | 16:9 gallery images shown in Store Page and Featured hover grid |

## Running locally

Requirements: Node.js 18+

```bash
git clone https://github.com/enwsbayar/steam-capsule-preview.git
cd steam-capsule-preview
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To build a static production bundle for GitHub Pages, Cloudflare Pages, Netlify, or Vercel:

```bash
npm run build
```

The output is written to `dist/`.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Phosphor Icons

## License

MIT. See [LICENSE](LICENSE).
