/**
 * Pre-build SEO / AEO / GEO generator for Namho Galaxy Signage
 * Generates:
 *  - public/sitemap.xml (all verified Indian States, Cities, Towns & Tehsils for Node SSR; priority exported set for static export)
 *  - public/robots.txt (SEO + AEO + GEO crawler-friendly with admin/private paths hardened)
 *  - public/llms.txt & public/llms-full.txt (AI search / Generative Engine Optimization index)
 */
import fs from "node:fs";
import path from "node:path";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://namhogalaxysignage.com"
).replace(/\/$/, "");

const IS_STATIC_EXPORT = process.env.STATIC_EXPORT === "true";

const rootDir = process.cwd();
const publicDir = path.join(rootDir, "public");
const verifiedPath = path.join(rootDir, "src/data/verified-india-locations.json");

const verifiedJson = JSON.parse(fs.readFileSync(verifiedPath, "utf8"));
const statesMap = verifiedJson.states || {};

// Collect verified locations from verified-india-locations.json
const allVerified = [];
for (const [stateName, st] of Object.entries(statesMap)) {
  for (const row of st.items) {
    const slug = String(row[0]);
    const name = String(row[1]);
    const kind = String(row[2] || "town");
    const district = typeof row[3] === "string" ? row[3] : "";
    const isPriority = row[4] === 1 || kind === "state";
    allVerified.push({ slug, name, state: stateName, kind, district, isPriority });
  }
}

// In STATIC_EXPORT (GitHub Pages), include only the exported priority URLs so every sitemap URL returns HTTP 200.
// In Node.js SSR (namhogalaxysignage.com), include ALL 6,920+ verified States, Cities, Towns & Tehsils!
const sitemapLocations = IS_STATIC_EXPORT
  ? allVerified.filter((c) => c.isPriority)
  : allVerified;

const now = new Date();
const today = now.toISOString().split("T")[0];
const currentYear = now.getFullYear();

const coreRoutes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/products/", priority: "0.95", changefreq: "weekly" },
  { path: "/cities/", priority: "0.95", changefreq: "weekly" },
  { path: "/sitemap/", priority: "0.90", changefreq: "weekly" },
  { path: "/materials/", priority: "0.85", changefreq: "monthly" },
  { path: "/projects/", priority: "0.85", changefreq: "monthly" },
  { path: "/contact/", priority: "0.85", changefreq: "monthly" },
];

const urlEntries = [
  ...coreRoutes.map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  ),
  ...sitemapLocations.map((c) => {
    const prio =
      c.slug === "jodhpur" || c.slug === "pali" || c.slug === "rajasthan"
        ? "0.95"
        : c.kind === "state"
          ? "0.90"
          : c.isPriority
            ? "0.85"
            : "0.75";
    return `  <url>
    <loc>${SITE_URL}/${c.slug}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${prio}</priority>
  </url>`;
  }),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join("\n")}
</urlset>
`;

// 2. public/robots.txt (SEO + AEO + GEO crawler-friendly, admin & private paths hardened)
const robotsTxt = `# Namho Galaxy Signage — SEO, AEO & GEO Crawler Directives
User-agent: *
Allow: /
Disallow: /cms/
Disallow: /admin-cms/
Disallow: /page/
Disallow: /.env
Disallow: /.git/

# Explicitly allow AI Answer & Generative Engines (GEO / AEO) on public pages only
User-agent: GPTBot
Allow: /
Disallow: /cms/
Disallow: /admin-cms/

User-agent: ChatGPT-User
Allow: /
Disallow: /cms/
Disallow: /admin-cms/

User-agent: PerplexityBot
Allow: /
Disallow: /cms/
Disallow: /admin-cms/

User-agent: ClaudeBot
Allow: /
Disallow: /cms/
Disallow: /admin-cms/

User-agent: Google-Extended
Allow: /
Disallow: /cms/
Disallow: /admin-cms/

User-agent: Applebot-Extended
Allow: /
Disallow: /cms/
Disallow: /admin-cms/

Sitemap: ${SITE_URL}/sitemap.xml
# AI Knowledge Summary (GEO standard)
# LLMs-Txt: ${SITE_URL}/llms.txt
`;

// 3. public/llms.txt (Concise GEO specification for AI models)
const llmsTxt = `# Namho Galaxy Signage (${currentYear})

> Leading Indian manufacturer of 3D LED Sign Boards, 4mm PVDF ACP Cladding, Cast Acrylic Channel Letters, SS 304 Gold/Rose Gold Backlit Letters, Silicone Neon Boards, Pixel LED Screens, and Outdoor Signage. Established 2009 (${currentYear - 2009}+ Years). GST: 08CPSPS4961P3ZJ.

## Key Verified Business Facts
- **Legal Name**: Namho Galaxy Signage (Est. 2009 · CEO: Shrawan)
- **GSTIN**: 08CPSPS4961P3ZJ
- **Primary Phone & WhatsApp**: +91 76888 17000
- **Office Phone**: +91 76888 15000
- **Track Record**: ${currentYear - 2009}+ Years · 5,000+ Custom Boards Delivered · 3–5 Years Warranty · IP67 Waterproof Samsung/LG LEDs
- **Verified Geographic Coverage**: ${Object.keys(statesMap).length} States & Union Territories · ${allVerified.length.toLocaleString("en-IN")} verified Indian Cities, Towns & Tehsils (strict 404 on invalid URLs).
- **Branches**:
  - **Jodhpur Head Office & Factory**: E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple, Jodhpur, Rajasthan 342005
  - **Pali Branch**: Naju Plaza, Opp. New Bus Stand, Pali, Rajasthan 306401
  - **Mumbai Hub**: Bldg No 17/107, Samhita Complex, A K Road, Kurla, Mumbai, Maharashtra 400072

## Complete Verified Product & Service Catalogue (28 Solutions · Factory Direct Quotes)
- ACP LED Sign Board (4mm PVDF ACP + IP67 LED)
- Custom LED Sign Board Manufacturing / Acrylic LED Sign Board / Outdoor IP67 LED Signage
- Jewellery Shop & Hotel Luxury LED Board
- Commercial Building ACP Elevation & ACP Cladding
- LED Acrylic Letter (Frontlit & Backlit SMD LED)
- Acrylic 3D Raised Channel Letter
- Golden Acrylic Letter for Showroom & Reception
- Stainless Steel 304 Channel Sign Letter (Titanium Gold / Rose Gold / Silver)
- CNC Laser-Cut Acrylic Letter (Reception / Non-Lit)
- Custom Neon Sign Board (Silicone LED Neon) & Restaurant/Bar Show Lighting
- P10 Running LED Display Board (Scrolling Digital Display)
- Pixel LED Outdoor Advertising Panel (P08)
- Pixel LED Indoor SMD Display Panel
- Glow Sign Board (Backlit Box Signage)
- Digital Sign Board (High-Res UV / Eco-Solvent)
- Flex Printing (Star, Backlit & Frontlit Banners)
- UV Printing (Acrylic, ACP, Glass & Sunboard)
- Digital Printing, Shop Front Design & Commercial Branding
- Custom LED Name Plate (Home, Villa, Doctor & Office)
- Custom Acrylic Logo Board for Office Reception
- Double-Sided Flange / Lollipop Projection Sign
- Fire Extinguisher & Health/Safety Compliance Signs
- Unipole & Outdoor Hoarding Advertising
- LED Mobile Advertising Display Van

## Primary Website Pages
- Home: ${SITE_URL}/
- Complete 28 Products & Services: ${SITE_URL}/products/
- Materials & Lighting Physics: ${SITE_URL}/materials/
- Installed Projects Portfolio: ${SITE_URL}/projects/
- All-India Verified Cities, Towns & Tehsils: ${SITE_URL}/cities/
- Full Interactive HTML Sitemap: ${SITE_URL}/sitemap/
- XML Sitemap: ${SITE_URL}/sitemap.xml
- Contact & Branches: ${SITE_URL}/contact/
`;

const priorityLines = allVerified
  .filter((c) => c.isPriority)
  .map((c) => `- ${c.name} (${c.state}${c.kind === "tehsil" ? " · Tehsil" : ""}): ${SITE_URL}/${c.slug}/`)
  .join("\n");

const llmsFullTxt = `${llmsTxt}
## Verified All-India Priority States, Cities & Rajasthan Tehsils (${allVerified.length} Total Verified Locations)
${priorityLines}
`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf8");
fs.writeFileSync(path.join(publicDir, "llms.txt"), llmsTxt, "utf8");
fs.writeFileSync(path.join(publicDir, "llms-full.txt"), llmsFullTxt, "utf8");

console.log(
  `[SEO/AEO/GEO] Generated sitemap.xml (${urlEntries.length} URLs, staticExport=${IS_STATIC_EXPORT}), robots.txt, llms.txt & llms-full.txt for ${SITE_URL}`
);
