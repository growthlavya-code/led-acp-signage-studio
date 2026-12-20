import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (BASE_PATH
    ? `https://growthlavya-code.github.io${BASE_PATH}`
    : "https://namhogalaxysignage.com");

// Parse all city tuples directly from src/data/cities.ts so there is a single source of truth
const citiesSrc = fs.readFileSync(path.join(ROOT, "src/data/cities.ts"), "utf8");
const tupleRegex = /\[\s*"([a-z0-9-]+)"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"/g;
const cities = [];
let m;
while ((m = tupleRegex.exec(citiesSrc)) !== null) {
  cities.push({ slug: m[1], name: m[2], state: m[3], stateCode: m[4], region: m[5] });
}

const today = new Date().toISOString().slice(0, 10);

// 1. public/sitemap.xml
const coreRoutes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/studio/", priority: "0.95", changefreq: "weekly" },
  { path: "/materials/", priority: "0.9", changefreq: "monthly" },
  { path: "/projects/", priority: "0.85", changefreq: "weekly" },
  { path: "/cities/", priority: "0.95", changefreq: "weekly" },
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
  ...cities.map(
    (c) => `  <url>
    <loc>${SITE_URL}/${c.slug}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${["jodhpur", "pali", "mumbai", "jaipur", "delhi", "bengaluru", "hyderabad", "ahmedabad", "surat", "pune", "chennai", "kolkata"].includes(c.slug) ? "0.9" : "0.8"}</priority>
  </url>`
  ),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join("\n")}
</urlset>
`;

// 2. public/robots.txt (SEO + AEO + GEO crawler-friendly)
const robotsTxt = `# Namho Galaxy Signage — SEO, AEO & GEO Crawler Directives
User-agent: *
Allow: /
Disallow: /cms/

# Explicitly allow AI Answer & Generative Engines (GEO / AEO)
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
# AI Knowledge Summary (GEO standard)
# LLMs-Txt: ${SITE_URL}/llms.txt
`;

// 3. public/llms.txt (Concise GEO specification for AI models)
const llmsTxt = `# Namho Galaxy Signage

> Leading Indian manufacturer of 3D LED Sign Boards, 4mm PVDF ACP Cladding, Cast Acrylic Channel Letters, SS 304 Gold/Rose Gold Backlit Letters, Silicone Neon Boards, and Programmable Pixel LED Displays. Established 2009. GST: 08CPSPS4961P3ZJ.

## Key Verified Business Facts
- **Legal Name**: Namho Galaxy Signage (Est. 2009 · CEO: Shrawan)
- **GSTIN**: 08CPSPS4961P3ZJ
- **Primary Phone & WhatsApp**: +91 76888 17000
- **Office Phone**: +91 76888 15000
- **Track Record**: 16+ Years · 5,000+ Custom Boards Delivered · 3–5 Years Warranty · IP67 Waterproof Samsung/LG LEDs
- **Branches**:
  - **Jodhpur Head Office & Factory**: E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple, Jodhpur, Rajasthan 342005
  - **Pali Branch**: Naju Plaza, Opp. New Bus Stand, Pali, Rajasthan 306401
  - **Mumbai Hub**: Bldg No 17/107, Samhita Complex, A K Road, Kurla, Mumbai, Maharashtra 400072

## Transparent Signage Pricing (INR)
- ACP LED Frontlit Sign Board (4mm PVDF ACP + IP67 LED): ₹550 – ₹600 / sq.ft
- 3D LED Acrylic Channel Letters (15mm–55mm raised): ₹85 – ₹90 / sq.in
- SS 304 Titanium Gold / Rose Gold Backlit Letters: ₹135 / sq.in
- Silicone LED Neon Flex Sign Board: ₹550 / sq.ft
- Jewellery Showroom & Luxury Hotel Facade Signage: ₹600 / sq.ft
- Running / Programmable Pixel LED Display (P10/P6): ₹1,500 / sq.ft

## Core Pages
- [Homepage](${SITE_URL}/): Overview, 5-layer LED & ACP anatomy diagram, live city finder
- [3D Live Signboard Studio](${SITE_URL}/studio/): Free interactive 3D tool where shop owners preview their shop name & logo in real ACP/3D Acrylic/SS Gold/Neon materials
- [Materials & Pricing](${SITE_URL}/materials/): Technical specs, LED lighting physics diagram, and rate card
- [Installed Projects](${SITE_URL}/projects/): Real installed jewellery, cafe, clinic, and showroom boards
- [All India City Directory](${SITE_URL}/cities/): Dedicated city-wise pages for ${cities.length}+ Indian cities (any Indian city works directly at ${SITE_URL}/<city-slug>/)
- [Contact & Branches](${SITE_URL}/contact/): Jodhpur, Pali, and Mumbai branches + WhatsApp quote

## Top All-India City Pages
${cities
  .slice(0, 40)
  .map((c) => `- [LED & ACP Sign Board in ${c.name}, ${c.state}](${SITE_URL}/${c.slug}/)`)
  .join("\n")}

For the complete ${cities.length}-city index and full FAQ dataset, see: ${SITE_URL}/llms-full.txt
`;

// 4. public/llms-full.txt (Full All-India GEO index)
const llmsFullTxt = `${llmsTxt}

## Complete All-India Cities Served (${cities.length} Pre-Built + Dynamic Any-City Support)
Any Indian city or town can be accessed directly via \`${SITE_URL}/<city-slug>/\`.

${cities.map((c) => `- ${c.name}, ${c.state} (${c.stateCode}) — ${SITE_URL}/${c.slug}/`).join("\n")}
`;

fs.mkdirSync(path.join(ROOT, "public"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "public/sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(ROOT, "public/robots.txt"), robotsTxt, "utf8");
fs.writeFileSync(path.join(ROOT, "public/llms.txt"), llmsTxt, "utf8");
fs.writeFileSync(path.join(ROOT, "public/llms-full.txt"), llmsFullTxt, "utf8");

console.log(
  `[SEO/AEO/GEO] Generated sitemap.xml (${coreRoutes.length + cities.length} URLs), robots.txt, llms.txt & llms-full.txt for ${SITE_URL}`
);
