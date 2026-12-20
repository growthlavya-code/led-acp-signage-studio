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
const currentYear = new Date().getFullYear();

// 1. public/sitemap.xml
const coreRoutes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/products/", priority: "0.95", changefreq: "weekly" },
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
Disallow: /admin-cms/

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
const llmsTxt = `# Namho Galaxy Signage (${currentYear})

> Leading Indian manufacturer of 3D LED Sign Boards, 4mm PVDF ACP Cladding, Cast Acrylic Channel Letters, SS 304 Gold/Rose Gold Backlit Letters, Silicone Neon Boards, Pixel LED Screens, and Outdoor Signage. Established 2009 (${currentYear - 2009}+ Years). GST: 08CPSPS4961P3ZJ.

## Key Verified Business Facts
- **Legal Name**: Namho Galaxy Signage (Est. 2009 · CEO: Shrawan)
- **GSTIN**: 08CPSPS4961P3ZJ
- **Primary Phone & WhatsApp**: +91 76888 17000
- **Office Phone**: +91 76888 15000
- **Track Record**: ${currentYear - 2009}+ Years · 5,000+ Custom Boards Delivered · 3–5 Years Warranty · IP67 Waterproof Samsung/LG LEDs
- **Branches**:
  - **Jodhpur Head Office & Factory**: E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple, Jodhpur, Rajasthan 342005
  - **Pali Branch**: Naju Plaza, Opp. New Bus Stand, Pali, Rajasthan 306401
  - **Mumbai Hub**: Bldg No 17/107, Samhita Complex, A K Road, Kurla, Mumbai, Maharashtra 400072

## Complete Verified Product & Service Catalogue (28 Solutions · ${currentYear} INR Rates)
- ACP LED Sign Board (4mm PVDF ACP + IP67 LED): ₹550 – ₹600 / sq.ft
- Custom LED Sign Board Manufacturing / Acrylic LED Sign Board / Outdoor IP67 LED Signage: ₹600 / sq.ft
- Jewellery Shop & Hotel Luxury LED Board: ₹600 / sq.ft
- Commercial Building ACP Elevation & ACP Cladding: From ₹550 / sq.ft
- LED Acrylic Letter (Frontlit & Backlit SMD LED): ₹85 / sq.in
- Acrylic 3D Raised Channel Letter: ₹90 / sq.in
- Golden Acrylic Letter for Showroom & Reception: ₹95 / sq.in
- Stainless Steel 304 Channel Sign Letter (Titanium Gold / Rose Gold / Silver): ₹135 / sq.in
- CNC Laser-Cut Acrylic Letter (Reception / Non-Lit): ₹310 / sq.ft
- Custom Neon Sign Board (Silicone LED Neon) & Restaurant/Bar Show Lighting: ₹550 / sq.ft
- P10 Running LED Display Board (Scrolling Digital Display): ₹1,500 / sq.ft
- Pixel LED Outdoor Advertising Panel (P08): ₹3,670 – ₹6,200 / Panel
- Pixel LED Indoor SMD Display Panel: ₹5,080 – ₹5,900 / Panel
- Glow Sign Board (Backlit Box Signage): ₹190 / sq.ft
- Digital Sign Board (High-Res UV / Eco-Solvent): ₹165 / sq.ft
- Flex Printing (Star, Backlit & Frontlit Banners): ₹18 – ₹45 / sq.ft
- UV Printing (Acrylic, ACP, Glass & Sunboard): ₹95 – ₹180 / sq.ft
- Digital Printing, Shop Front Design & Commercial Branding: From ₹65 / sq.ft
- Custom LED Name Plate (Home, Villa, Doctor & Office): ₹1,800 – ₹4,500 / Piece
- Custom Acrylic Logo Board for Office Reception: ₹3,500 – ₹12,000 / Set
- Double-Sided Flange / Lollipop Projection Sign: ₹3,500 / Piece
- Fire Extinguisher & Health/Safety Compliance Signs: ₹150 / Piece
- Unipole & Outdoor Hoarding Advertising: ₹20 / sq.ft
- LED Mobile Advertising Display Van: ₹15,000 / Unit

## Core Capabilities & Search Specialties (Jodhpur, Pali, Rajasthan & Pan-India)
LED Board Manufacturer, Sign Board Maker, Signage Company, Acrylic Letter Manufacturer, ACP Elevation & ACP Cladding, LED Display & P10 Running LED Display Board, Neon Sign Board, Glow Sign Board, Flex Printing, UV Printing, Digital Printing, Advertising Agency, Shop Front Design, LED Name Plate, 3D Letter Manufacturer, Golden Acrylic Letter for Showroom, Stainless Steel LED Letter Board, Acrylic Logo Board for Office Reception, Signage Fabrication, and Outdoor Advertising across all Indian states and cities.

## Google Business Profile Rating
- **4.9 / 5 ★ Verified Google Rating** (Namho Galaxy Signage, Basni, Jodhpur, Rajasthan)

## Core Pages
- [Homepage](${SITE_URL}/): Overview, 5-layer LED & ACP anatomy diagram, verified Google reviews
- [Complete Products Catalogue (28 Products)](${SITE_URL}/products/): Full searchable product catalogue with photos, specs, ${currentYear} factory prices & 3D preview links
- [3D Live Signboard Studio](${SITE_URL}/studio/): Free interactive 3D tool where shop owners preview their shop name & logo in real ACP/3D Acrylic/SS Gold/Neon materials
- [Materials & LED Physics](${SITE_URL}/materials/): Technical specs, material photos, interactive lighting physics diagram, and rate card
- [Installed Projects](${SITE_URL}/projects/): Real installed jewellery, cafe, clinic, and showroom boards
- [All India City Directory](${SITE_URL}/cities/): Dedicated city-wise pages for ${cities.length}+ Indian cities (any Indian city works directly at ${SITE_URL}/<city-slug>/)
- [Contact & Branches](${SITE_URL}/contact/): Jodhpur, Pali, and Mumbai branches, Google Maps & WhatsApp quote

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
