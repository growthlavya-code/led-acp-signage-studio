# Namho Galaxy Signage — Next.js 15 App Router + All-India SEO/AEO/GEO + 3D Studio + Visual CMS

Official Next.js 15 (App Router + TypeScript) web platform for **Namho Galaxy Signage** (Est. 2009 · Jodhpur · Pali · Mumbai · Pan-India · GST `08CPSPS4961P3ZJ`).

## Live URLs
- **Website Home**: https://growthlavya-code.github.io/led-acp-signage-studio/
- **3D Live Signboard Studio**: https://growthlavya-code.github.io/led-acp-signage-studio/studio/
- **All-India City Directory (165+ Cities)**: https://growthlavya-code.github.io/led-acp-signage-studio/cities/
- **Example City Pages**: `/jodhpur/`, `/jaipur/`, `/pali/`, `/mumbai/`, `/delhi/`, `/bengaluru/`, `/surat/`, `/hyderabad/` — **or literally `/<any-indian-city>`!**
- **Shopify + Elementor Visual CMS**: https://growthlavya-code.github.io/led-acp-signage-studio/cms/
- **AI Engine Knowledge File (GEO)**: https://growthlavya-code.github.io/led-acp-signage-studio/llms.txt
- **Sitemap**: https://growthlavya-code.github.io/led-acp-signage-studio/sitemap.xml

## Architecture Highlights
- **Automatic All-India City-Wise Landing Pages (`src/app/[city]/page.tsx` + `src/app/not-found.tsx`)**:
  - Pre-renders **165+ Indian cities** across all **28 States & 8 Union Territories** as static SEO HTML pages.
  - Supports **any custom Indian city or town** directly after `/` (e.g., `/sumerpur`, `/mount-abu`, `/falna`) via Next.js SSR (`npm start` / Vercel) AND zero-404 dynamic fallback on GitHub Pages!
- **SEO + AEO + GEO Engine (`src/lib/seo-schema.ts`, `scripts/generate-seo-files.mjs`)**:
  - **SEO**: Unique `<title>`, meta description, canonical URL, Open Graph, Twitter Card, breadcrumbs, internal city mesh, and auto-generated `sitemap.xml`.
  - **AEO (Answer Engine Optimization)**: Featured-snippet Quick Answer box, structured INR rate table, conversational city-specific FAQs, `FAQPage`, `HowTo`, and `SpeakableSpecification` voice schema.
  - **GEO (Generative Engine Optimization)**: `llms.txt`, `llms-full.txt`, explicit AI bot allow rules (`GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`), `GeoCoordinates`, `geo.region`/`ICBM` meta tags, and `@graph` entity linking.
- **3D Live Signboard Studio (`/studio/`)**: Live shop name, logo upload, 4mm PVDF ACP finishes, 3D acrylic/SS 304 Gold/Neon extrusion, Day/Night lighting, and WhatsApp quote.
- **Visual CMS (`/cms/`)**: Shopify Theme Editor + Elementor hybrid 3-pane editor with section add/duplicate/drag-reorder/hide/delete, `+ New Page`, Content/Style/Advanced inspector, and HTML/JSON export.

## Local Development & Deployment
```bash
npm install
npm run dev          # Standard Next.js App Router SSR dev server (http://localhost:3000)
npm run build        # Standard Next.js SSR production build (infinite dynamic /<any-city> SSR)
npm run build:pages  # Static export build for GitHub Pages (outputs to ./out)
```
