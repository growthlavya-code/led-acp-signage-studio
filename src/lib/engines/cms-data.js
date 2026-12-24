// @ts-nocheck
const BP = process.env.NEXT_PUBLIC_BASE_PATH || "";
/**
 * Namho Galaxy Signage — Unified Site Data Store & Shopify/Elementor CMS Engine
 * Pre-populated with authentic Namho Galaxy Signage business details (Est. 2009, Jodhpur / Pali / Mumbai).
 */

import { FULL_PRODUCTS_CATALOG, PRODUCT_CATEGORIES } from "@/data/products";

export { PRODUCT_CATEGORIES };
export const CMS_STORAGE_KEY = "namho_galaxy_cms_v3";

let uidSeq = 1;
export function genId(prefix = "sec") {
  uidSeq += 1;
  return `${prefix}_${Date.now().toString(36)}_${uidSeq.toString(36)}`;
}

export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function defaultSectionStyle(surface = "white", overrides = {}) {
  return {
    surface, // 'white' | 'soft' | 'black'
    align: "left",
    paddingY: 80,
    customBg: "",
    accentColor: "",
    radius: 16,
    animation: "reveal",
    hideMobile: false,
    anchorId: "",
    ...overrides
  };
}

export const CMS_PHOTO_SPECS = {
  logo: {
    label: "Company Logo",
    recommended: "480 × 140 px · Transparent PNG · Max 150 KB",
    shortSize: "480×140 px PNG",
    maxW: 640,
    maxH: 220,
    preservePng: true,
  },
  heroPoster: {
    label: "Hero Background Poster",
    recommended: "1920 × 1080 px (16:9) · JPG / WEBP · Max 500 KB",
    shortSize: "1920×1080 px (16:9)",
    maxW: 1600,
    maxH: 900,
    preservePng: false,
  },
  product: {
    label: "Product Photo",
    recommended: "1200 × 800 px (3:2) · JPG / WEBP · Max 300 KB",
    shortSize: "1200×800 px (3:2)",
    maxW: 1200,
    maxH: 800,
    preservePng: false,
  },
  project: {
    label: "Project Photo",
    recommended: "1200 × 800 px (3:2) · JPG / WEBP · Max 300 KB",
    shortSize: "1200×800 px (3:2)",
    maxW: 1200,
    maxH: 800,
    preservePng: false,
  },
  material: {
    label: "Material / Finish Photo",
    recommended: "800 × 500 px (16:10) · JPG / WEBP · Max 200 KB",
    shortSize: "800×500 px (16:10)",
    maxW: 900,
    maxH: 560,
    preservePng: false,
  },
};

export const CMS_GALLERY_ASSETS = [
  { label: "ACP LED Showroom", src: `${BP}/assets/products/acp-led-showroom.jpg` },
  { label: "ACP Elevation", src: `${BP}/assets/products/acp-building-elevation.jpg` },
  { label: "3D Acrylic Letters", src: `${BP}/assets/products/acrylic-3d-letters.jpg` },
  { label: "SS 304 Gold Halo", src: `${BP}/assets/products/ss-gold-halo.jpg` },
  { label: "Neon Sign Lounge", src: `${BP}/assets/products/neon-sign-lounge.jpg` },
  { label: "Pixel LED Display", src: `${BP}/assets/products/pixel-led-display.jpg` },
  { label: "Flex & UV Printing", src: `${BP}/assets/products/uv-flex-printing.jpg` },
  { label: "LED Name Plate", src: `${BP}/assets/products/led-nameplate-reception.jpg` },
  { label: "Lollipop Flange", src: `${BP}/assets/products/flange-lollipop-sign.jpg` },
  { label: "Outdoor Unipole", src: `${BP}/assets/products/outdoor-unipole-glow.jpg` },
  { label: "Jewellery Board", src: `${BP}/assets/jewellery-board.jpg` },
  { label: "Cafe Wood Board", src: `${BP}/assets/cafe-board.jpg` },
  { label: "Optics Showroom", src: `${BP}/assets/optics-board.jpg` },
  { label: "Namho Gold Logo", src: `${BP}/assets/brand/namho-logo.png` },
  { label: "Namho Dark Logo", src: `${BP}/assets/brand/namho-logo-black.png` },
];

export const SECTION_TYPES = [
  {
    type: "hero-video",
    label: "Video Hero",
    desc: "Full-bleed looping signage video with minimal headline & quick action buttons",
    defaults: () => ({
      style: defaultSectionStyle("black", { paddingY: 110, align: "center" }),
      data: {
        kicker: "NAMHO GALAXY SIGNAGE · EST. 2009",
        headline: "3D LED & ACP Signboards.",
        subtitle: "Custom LED Sign Boards, Commercial ACP Elevations, 3D Acrylic & SS 304 Letters, Flex & UV Printing across India.",
        primaryLabel: "Explore 28 Products →",
        primaryHref: `${BP}/products/`,
        secondaryLabel: "WhatsApp Quote",
        secondaryHref: `${BP}/contact/`,
        videoSrc: `${BP}/assets/hero-bg.mp4`,
        posterSrc: `${BP}/assets/jewellery-board.jpg`
      }
    })
  },
  {
    type: "page-banner",
    label: "Page Header Banner",
    desc: "Clean architectural header banner for inner & custom pages",
    defaults: () => ({
      style: defaultSectionStyle("black", { paddingY: 64 }),
      data: {
        eyebrow: "NAMHO GALAXY SIGNAGE",
        headline: "Custom Signage Solutions",
        subtitle: "Signage is more than brand identification — it is a vital business asset engineered for lasting impact."
      }
    })
  },
  {
    type: "trust-strip",
    label: "Trust Metrics",
    desc: "4 icon highlight cards (Experience, Warranty, ACP Grade, Delivery)",
    defaults: () => ({
      style: defaultSectionStyle("white", { paddingY: 36 }),
      data: {
        items: [
          { icon: "award", value: "Since 2009", label: "17+ Years Craftsmanship" },
          { icon: "shield", value: "IP67 Rated", label: "Waterproof LED Modules" },
          { icon: "layers", value: "4mm PVDF", label: "Exterior Weatherproof ACP" },
          { icon: "clock", value: "3 Branches", label: "Jodhpur · Pali · Mumbai" }
        ]
      }
    })
  },
  {
    type: "anatomy-diagram",
    label: "3D Anatomy Diagram",
    desc: "Interactive 5-layer exploded LED ACP signboard engineering SVG",
    defaults: () => ({
      style: defaultSectionStyle("soft", { paddingY: 84 }),
      data: {
        eyebrow: "ENGINEERING DIAGRAM",
        heading: "Inside a Namho Galaxy LED & ACP Board",
        subheading: "Hover or tap any layer to inspect how we build weatherproof, long-lasting signage.",
        layers: [
          { id: "frame", num: "01", title: "Heavy MS Steel Tube Frame", desc: "Rust-primed structural grid anchored securely to your storefront facade." },
          { id: "acp", num: "02", title: "4mm Exterior PVDF ACP Sheet", desc: "CNC groove-routed Matte Black, Gold, Wood, or Silver panels with sealed seams." },
          { id: "led", num: "03", title: "Waterproof IP67 SMD LED Modules", desc: "Warm White 3000K, Cool White 6500K & RGB LEDs built for heavy Indian monsoons." },
          { id: "letters", num: "04", title: "3D Acrylic / 304 SS Letter Shell", desc: "Laser-cut 3mm cast acrylic, 15mm solid acrylic, epoxy liquid, or Rose Gold SS 304." },
          { id: "smps", num: "05", title: "Concealed 12V Waterproof SMPS", desc: "Surge-protected power unit hidden behind the tray with clean zero-wire aesthetics." }
        ]
      }
    })
  },
  {
    type: "products-grid",
    label: "Products & Services Grid",
    desc: "Namho Galaxy Signage products with photos, specs, custom quote tags & inquiry links",
    defaults: () => ({
      style: defaultSectionStyle("black", { paddingY: 84 }),
      data: {
        eyebrow: "PRODUCT CATALOGUE",
        heading: "LED Signboards, 3D Letters, ACP Elevations & Printing",
        subheading: "Manufactured in-house at our Jodhpur, Pali & Mumbai facilities with pan-India dispatch.",
        items: [
          {
            badge: "ACP LED BOARD",
            image: `${BP}/assets/products/acp-led-showroom.jpg`,
            swatchBg: "#141619",
            swatchColor: "#ffffff",
            title: "ACP LED Sign Board & Elevations",
            description: "Indoor & outdoor waterproof IP67 ACP cladding trays with custom 3D acrylic LED letters.",
            price: "Custom Factory Quote",
            linkLabel: "Get Quote →",
            linkHref: `${BP}/contact/`
          },
          {
            badge: "3D ACRYLIC LED",
            image: `${BP}/assets/products/acrylic-3d-letters.jpg`,
            swatchBg: "#111827",
            swatchColor: "#7dd3fc",
            title: "LED Acrylic & Golden 3D Letters",
            description: "3mm glossy virgin cast acrylic front-lit & backlit SMD LED letters in Warm, Cool & RGB colors.",
            price: "Custom Factory Quote",
            linkLabel: "Get Quote →",
            linkHref: `${BP}/contact/`
          },
          {
            badge: "SS 304 GOLD",
            image: `${BP}/assets/products/ss-gold-halo.jpg`,
            swatchBg: "#18181b",
            swatchColor: "#f5c556",
            title: "S.S. 304 Rose Gold & Gold Letters",
            description: "Matt & glossy SS 304 border letters with acrylic face & ACP tray, plus 15mm solid & liquid epoxy options.",
            price: "Custom Factory Quote",
            linkLabel: "Get Quote →",
            linkHref: `${BP}/contact/`
          },
          {
            badge: "NEON FLEX",
            image: `${BP}/assets/products/neon-sign-lounge.jpg`,
            swatchBg: "#191118",
            swatchColor: "#f472b6",
            title: "Neon & Glow Sign Boards",
            description: "Vibrant shatterproof 12V silicone neon boards for cafes, restaurants, bars & LED selfie points.",
            price: "Custom Factory Quote",
            linkLabel: "Get Quote →",
            linkHref: `${BP}/contact/`
          },
          {
            badge: "FLEX & UV PRINTING",
            image: `${BP}/assets/products/uv-flex-printing.jpg`,
            swatchBg: "linear-gradient(135deg,#3d2618,#1d120b)",
            swatchColor: "#fde68a",
            title: "Flex, UV & Digital Shop Branding",
            description: "In-house star flex printing, 1440 DPI UV flatbed printing, LED name plates & office reception logo boards.",
            price: "Custom Factory Quote",
            linkLabel: "Get Quote →",
            linkHref: `${BP}/contact/`
          },
          {
            badge: "P10 & PIXEL LED",
            image: `${BP}/assets/products/pixel-led-display.jpg`,
            swatchBg: "#0f172a",
            swatchColor: "#34d399",
            title: "P10 Running & Pixel LED Displays",
            description: "Programmable P10 scrolling LED boards, full-color outdoor digital LED screens & lollipop flanges.",
            price: "Custom Factory Quote",
            linkLabel: "Get Quote →",
            linkHref: `${BP}/contact/`
          }
        ]
      }
    })
  },
  {
    type: "lighting-diagram",
    label: "Lighting Physics Diagram",
    desc: "Animated SVG comparing Front-Lit Acrylic, Halo Back-Lit SS & Neon Flex",
    defaults: () => ({
      style: defaultSectionStyle("white", { paddingY: 84 }),
      data: {
        eyebrow: "LIGHTING PHYSICS",
        heading: "How each 3D LED letter projects light",
        subheading: "Pick high-visibility forward acrylic glow, luxury rear halo bounce, or 360° neon diffusion.",
        items: [
          {
            diagram: "front",
            title: "Front-Lit Acrylic LED",
            description: "Direct bright glow through 3mm virgin cast acrylic with IP67 Samsung/LG LEDs."
          },
          {
            diagram: "halo",
            title: "SS 304 Halo / Back-Lit",
            description: "Raised Gold or Rose Gold 304 steel casting a luxury warm 3000K architectural halo."
          },
          {
            diagram: "neon",
            title: "Silicone Neon Flex",
            description: "Shatterproof 12V LED neon flex CNC-grooved for cafes, bars & selfie points."
          }
        ]
      }
    })
  },
  {
    type: "acp-finishes",
    label: "8 ACP Finishes Grid",
    desc: "Showcase all 8 PVDF ACP sheet finishes with specs and quote links",
    defaults: () => ({
      style: defaultSectionStyle("black", { paddingY: 84 }),
      data: {
        eyebrow: "4MM PVDF EXTERIOR ACP",
        heading: "8 Architectural ACP Backing Finishes",
        subheading: "Explore exterior-grade 4mm PVDF ACP sheet finishes engineered for Indian weather.",
        items: [
          { id: "matte-black", badge: "MATTE BLACK", bg: "linear-gradient(160deg,#1e2026,#121418)", color: "#fff", name: "Matte Charcoal Black", desc: "4mm PVDF Exterior · Ideal for luxury gold halo letters." },
          { id: "brushed-gold", badge: "BRUSHED GOLD", bg: "linear-gradient(135deg,#c9a24b,#997123,#d9b662)", color: "#111", name: "Brushed Gold ACP", desc: "4mm PVDF Exterior · Hairline metallic gold showroom fascia." },
          { id: "brushed-silver", badge: "SILVER METALLIC", bg: "linear-gradient(135deg,#cfd5dc,#98a1ac,#dde2e8)", color: "#111", name: "Brushed Silver ACP", desc: "4mm PVDF Exterior · Architectural corporate elevation." },
          { id: "walnut-wood", badge: "WALNUT WOOD", bg: "linear-gradient(145deg,#5a3a26,#3a2316)", color: "#fff", name: "Walnut Wood-Grain", desc: "4mm PVDF Exterior · Weatherproof timber texture for cafes." },
          { id: "royal-navy", badge: "ROYAL NAVY", bg: "linear-gradient(155deg,#1b2f52,#0f1d36)", color: "#fff", name: "Royal Navy Blue", desc: "4mm PVDF Exterior · Crisp dark blue for clinics & retail." },
          { id: "crimson-red", badge: "CRIMSON RED", bg: "linear-gradient(150deg,#9f1d24,#6b0f15)", color: "#fff", name: "Glossy Crimson Red", desc: "4mm PVDF Exterior · High-impact sweets & food shops." },
          { id: "pearl-white", badge: "PEARL WHITE", bg: "linear-gradient(155deg,#f8f7f3,#e7e4dc)", color: "#111", name: "Pure Pearl White", desc: "4mm PVDF Exterior · Clean daylight base for bold letters." },
          { id: "dark-marble", badge: "DARK MARBLE", bg: "linear-gradient(135deg,#25262a,#121316)", color: "#f5b832", name: "Dark Granite Marble", desc: "4mm PVDF Exterior · Stone-textured luxury storefront." }
        ]
      }
    })
  },
  {
    type: "projects-gallery",
    label: "Projects Gallery",
    desc: "Filterable showcase of installed LED & ACP boards across Rajasthan & India",
    defaults: () => ({
      style: defaultSectionStyle("white", { paddingY: 84 }),
      data: {
        eyebrow: "INSTALLED PORTFOLIO",
        heading: "Showrooms & shopfronts crafted by Namho Galaxy",
        showFilters: true,
        items: [
          {
            category: "jewellery",
            image: `${BP}/assets/jewellery-board.jpg`,
            spec: "18 × 5 ft · Matte Black ACP + Gold SS Halo",
            title: "Aura Jewels Flagship",
            description: "40mm brushed gold 304 stainless steel letters with warm 3000K backlit glow.",
            city: "Jodhpur, Rajasthan",
            studioUrl: `${BP}/contact/`
          },
          {
            category: "cafe",
            image: `${BP}/assets/cafe-board.jpg`,
            spec: "14 × 4 ft · Walnut Wood ACP + 3D Acrylic",
            title: "Roast & Co Artisan Cafe",
            description: "CNC-grooved walnut wood-grain ACP fascia with bright 6500K front-lit acrylic letters.",
            city: "Pali & Jaipur",
            studioUrl: `${BP}/contact/`
          },
          {
            category: "retail",
            image: `${BP}/assets/optics-board.jpg`,
            spec: "22 × 4.5 ft · Brushed Silver ACP + Dual LED",
            title: "Verve Optics Showroom",
            description: "Full exterior silver metallic ACP cladding with cool white & emerald 3D letters.",
            city: "Mumbai, Maharashtra",
            studioUrl: `${BP}/contact/`
          }
        ]
      }
    })
  },
  {
    type: "testimonials",
    label: "Client Testimonials",
    desc: "Verified customer reviews from Jodhpur, Pali, Barmer & Mumbai",
    defaults: () => ({
      style: defaultSectionStyle("black", { paddingY: 84 }),
      data: {
        eyebrow: "VERIFIED REVIEWS",
        heading: "What our signage clients say",
        items: [
          {
            quote: "मैंने अपनी company outlet के लिए Namho Galaxy Signage से ACP LED Board बनवाया था। सच कहूँ तो बोर्ड की quality, finishing और brightness लाजवाब है!",
            author: "Company Outlet Owner",
            role: "Basni Phase 1, Jodhpur"
          },
          {
            quote: "The LED board has definitely improved our hotel's visibility and brand presence. Clear, bright, well-packaged door delivery and prompt installation.",
            author: "Hotel Krishna Management",
            role: "Jodhpur, Rajasthan"
          }
        ]
      }
    })
  },
  {
    type: "faq",
    label: "FAQ Accordion",
    desc: "Interactive expandable answers about pricing, warranty & delivery",
    defaults: () => ({
      style: defaultSectionStyle("soft", { paddingY: 80 }),
      data: {
        eyebrow: "QUESTIONS & ANSWERS",
        heading: "Frequently asked questions",
        items: [
          {
            question: "How do I get a custom quote for an ACP LED Sign Board at Namho Galaxy Signage?",
            answer: "Share your shop dimensions, preferred 4mm PVDF ACP finish, 3D Acrylic / Golden / SS 304 letter style, or Flex/UV printing requirements on WhatsApp (+91 76888 17000) for an instant custom factory quote."
          },
          {
            question: "Where are Namho Galaxy Signage workshops located?",
            answer: "Our Head Office & Manufacturing Unit is at E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple, Jodhpur (Raj.) 342005, with branches in Pali (Naju Plaza, Opp. New Bus Stand) and Kurla, Mumbai."
          },
          {
            question: "Are your outdoor LED boards waterproof?",
            answer: "Yes! All outdoor LED signboards use IP67 waterproof SMD LED modules, weatherproof 4mm PVDF ACP sheets, and concealed surge-protected 12V SMPS drivers."
          }
        ]
      }
    })
  },
  {
    type: "contact-block",
    label: "Contact & Quote Form",
    desc: "Real Jodhpur/Pali/Mumbai branch cards, phones + WhatsApp quote form",
    defaults: () => ({
      style: defaultSectionStyle("white", { paddingY: 84 }),
      data: {
        eyebrow: "DIRECT FACTORY CONTACT",
        heading: "Visit our workshop or request a quote",
        subheading: "Call +91 76888 17000 or send your shop dimensions for a same-day custom factory quote."
      }
    })
  },
  {
    type: "cta-band",
    label: "Rich Text / CTA Banner",
    desc: "Flexible promotional or About Us band for any custom page",
    defaults: () => ({
      style: defaultSectionStyle("soft", { paddingY: 76, align: "center" }),
      data: {
        eyebrow: "DESIGN BEFORE YOU ORDER",
        heading: "Signage Is More Than Identification — It Is A Vital Business Asset.",
        body: "Share your shop dimensions, preferred ACP finish, 3D Acrylic or SS 304 letter style, or Flex/UV printing requirements directly with our Jodhpur, Pali & Mumbai fabrication team.",
        primaryLabel: "Explore All 28 Products →",
        primaryHref: `${BP}/products/`,
        secondaryLabel: "Call +91 76888 17000",
        secondaryHref: "tel:+917688817000"
      }
    })
  },
  {
    type: "products-catalog",
    label: "Full Products Catalogue (28+)",
    desc: "Searchable, category-filterable 28+ product catalogue with photos, specs, dispatch & comparison matrix",
    defaults: () => ({
      style: defaultSectionStyle("white", { paddingY: 72 }),
      data: {
        eyebrow: "COMPLETE PRODUCT CATALOGUE",
        heading: "All Signage Products & Services",
        subheading: "Search or filter by category — edit photos, specs, dispatch times, or add new signage products anytime.",
        showSearch: true,
        showFilters: true,
        showSpecTable: true,
        matrixEyebrow: "COMPLETE SIGNAGE MATRIX",
        matrixHeading: "Namho Galaxy Signage Product Specifications",
        items: FULL_PRODUCTS_CATALOG.map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          badge: p.badge,
          delivery: p.delivery,
          description: p.description,
          bestFor: p.bestFor,
          image: p.image.startsWith("http") ? p.image : `${BP}${p.image}`,
          specs: (p.specs || []).map((s) => ({ label: s.label, value: s.value }))
        }))
      }
    })
  }
];

export function createSection(type, overrides = {}) {
  const def = SECTION_TYPES.find((s) => s.type === type) || SECTION_TYPES[SECTION_TYPES.length - 1];
  const base = def.defaults();
  return {
    id: genId(type),
    type: def.type,
    hidden: false,
    style: { ...base.style, ...(overrides.style || {}) },
    data: { ...base.data, ...(overrides.data || {}) }
  };
}

export function createDefaultProductsPage() {
  const year = new Date().getFullYear();
  return {
    id: "products",
    slug: "products",
    title: "Products",
    navVisible: true,
    seoTitle: `Products & Services (${year}) — LED Sign Boards, ACP Elevation, 3D Acrylic, SS Gold, Neon, P10 LED & Printing`,
    seoDescription: `Explore all ${FULL_PRODUCTS_CATALOG.length} verified signage & printing solutions from Namho Galaxy Signage (Est. 2009): ACP LED Boards, Commercial ACP Elevation, 3D Acrylic & SS 304 Gold Letters, Neon Signs, P10 Pixel LED Displays, Flex & UV Printing.`,
    sections: [
      createSection("page-banner", {
        data: {
          eyebrow: `NAMHO GALAXY SIGNAGE · ${year} PRODUCT CATALOGUE`,
          headline: `All Signage Products & Services (${year})`,
          subtitle: `Browse all ${FULL_PRODUCTS_CATALOG.length} verified signage & printing solutions manufactured by Namho Galaxy Signage — from 4mm PVDF ACP LED boards, building elevations, and 3D Acrylic / SS 304 Gold letters to Neon signs, P10 Pixel LED screens, and Flex & UV printing.`
        }
      }),
      createSection("products-catalog"),
      createSection("cta-band", {
        style: defaultSectionStyle("black", { paddingY: 76, align: "center" }),
        data: {
          eyebrow: "DIRECT FACTORY MANUFACTURING · GST 08CPSPS4961P3ZJ",
          heading: "Need Bulk Franchise or Custom Commercial Signage?",
          body: "Share your shop dimensions, logo, or elevation drawings on WhatsApp for a custom factory quote and turnkey pan-India delivery.",
          primaryLabel: "Request Custom Quote →",
          primaryHref: `${BP}/contact/`,
          secondaryLabel: "Call +91 76888 17000",
          secondaryHref: "tel:+917688817000"
        }
      })
    ]
  };
}

export function createDefaultSiteData() {
  return {
    brand: {
      name: "Namho Galaxy Signage",
      monogram: "NG",
      logo: `${BP}/assets/brand/namho-logo.png`,
      tagline: "LED & ACP Boards · Est. 2009",
      ceo: "Shrawan",
      phonePrimary: "+91 76888 17000",
      phoneOffice: "+91 76888 15000",
      whatsappDigits: "917688817000",
      email: "info@namhogalaxysignage.com",
      gst: "08CPSPS4961P3ZJ",
      hours: "Mon–Sat: 9:00 AM – 8:00 PM · Sun: 9:00 AM – 2:00 PM",
      addressJodhpur: "E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple, Jodhpur, Rajasthan 342005",
      addressPali: "Naju Plaza, Opp. New Bus Stand, Pali, Rajasthan 306401",
      addressMumbai: "Bldg No 17/107, Samhita Complex, A K Road, Kurla, Mumbai, Maharashtra 400072",
      accentColor: "#d99b18"
    },
    pages: [
      {
        id: "home",
        slug: "home",
        title: "Home",
        navVisible: true,
        seoTitle: "Namho Galaxy Signage — 3D LED & ACP Signboard Manufacturers | Jodhpur, Pali & Mumbai",
        seoDescription: "Established in 2009, Namho Galaxy Signage manufactures 3D Acrylic LED letters, SS 304 Rose Gold backlit signage, Neon Flex, and 4mm PVDF ACP shop boards. Pan-India delivery & installation.",
        sections: [
          createSection("hero-video"),
          createSection("trust-strip"),
          createSection("anatomy-diagram"),
          createSection("products-grid"),
          createSection("projects-gallery", { data: { showFilters: false } }),
          createSection("testimonials"),
          createSection("cta-band")
        ]
      },
      createDefaultProductsPage(),
      {
        id: "materials",
        slug: "materials",
        title: "Materials",
        navVisible: true,
        seoTitle: "ACP Board & 3D LED Letter Materials & Specs — Namho Galaxy Signage",
        seoDescription: "Compare 4mm PVDF ACP finishes, 3D Acrylic LED letters, Golden Acrylic letters, SS 304 Gold/Rose Gold letters, Neon Flex, P10 LED displays & complete ACP LED boards.",
        sections: [
          createSection("page-banner", {
            data: {
              eyebrow: "MATERIALS & TECHNICAL SPECS",
              headline: "Exterior ACP Finishes & 3D LED Systems",
              subtitle: "Engineered with 4mm PVDF ACP sheets, 3mm virgin cast acrylic, 304-grade stainless steel, and waterproof IP67 LED modules."
            }
          }),
          createSection("lighting-diagram"),
          createSection("acp-finishes"),
          createSection("products-grid", { style: defaultSectionStyle("soft", { paddingY: 80 }) })
        ]
      },
      {
        id: "projects",
        slug: "projects",
        title: "Projects",
        navVisible: true,
        seoTitle: "Installed LED & ACP Signboards Portfolio — Namho Galaxy Signage",
        seoDescription: "View completed 3D Acrylic LED, Gold SS Backlit, and ACP elevation boards installed across Jodhpur, Pali, Barmer, Jaipur & Mumbai.",
        sections: [
          createSection("page-banner", {
            data: {
              eyebrow: "PORTFOLIO GALLERY",
              headline: "Installed LED & ACP Storefronts",
              subtitle: "Filter by business category to explore our installed commercial signboards across India."
            }
          }),
          createSection("projects-gallery"),
          createSection("testimonials")
        ]
      },
      {
        id: "contact",
        slug: "contact",
        title: "Contact",
        navVisible: true,
        seoTitle: "Contact Namho Galaxy Signage — Jodhpur, Pali & Mumbai | +91 76888 17000",
        seoDescription: "Call +91 76888 17000 or visit Namho Galaxy Signage in Basni, Jodhpur, Pali, or Kurla Mumbai for custom 3D LED & ACP shop signboards.",
        sections: [
          createSection("page-banner", {
            data: {
              eyebrow: "FACTORY DIRECT QUOTE",
              headline: "Contact Namho Galaxy Signage",
              subtitle: "Reach our Jodhpur head office, Pali branch, or Mumbai desk for site surveys, 3D mockups, and factory-direct pricing."
            }
          }),
          createSection("contact-block"),
          createSection("faq")
        ]
      }
    ]
  };
}

import { stripDangerousKeys } from "@/lib/security";

export function ensureRequiredPages(siteData) {
  if (!siteData || !Array.isArray(siteData.pages)) return siteData;
  if (!siteData.brand) siteData.brand = createDefaultSiteData().brand;
  if (!siteData.brand.logo) {
    siteData.brand.logo = `${BP}/assets/brand/namho-logo.png`;
  }
  const hasProducts = siteData.pages.some((p) => p && p.slug === "products");
  if (!hasProducts) {
    const homeIdx = siteData.pages.findIndex((p) => p && p.slug === "home");
    const insertAt = homeIdx >= 0 ? homeIdx + 1 : 0;
    siteData.pages.splice(insertAt, 0, createDefaultProductsPage());
  }
  const defaultProductImgs = [
    `${BP}/assets/products/acp-led-showroom.jpg`,
    `${BP}/assets/products/acrylic-3d-letters.jpg`,
    `${BP}/assets/products/ss-gold-halo.jpg`,
    `${BP}/assets/products/neon-sign-lounge.jpg`,
    `${BP}/assets/products/uv-flex-printing.jpg`,
    `${BP}/assets/products/pixel-led-display.jpg`
  ];
  for (const page of siteData.pages) {
    if (!Array.isArray(page.sections)) continue;
    for (const sec of page.sections) {
      if (sec.type === "products-grid" && Array.isArray(sec.data?.items)) {
        sec.data.items.forEach((it, idx) => {
          if (!it.image) {
            it.image = defaultProductImgs[idx % defaultProductImgs.length];
          }
        });
      }
    }
  }
  return siteData;
}

export function loadSavedSiteData() {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw || raw.length > 4_500_000) return null;
    const parsed = stripDangerousKeys(JSON.parse(raw));
    if (parsed && parsed.brand && Array.isArray(parsed.pages) && parsed.pages.length) {
      return ensureRequiredPages(parsed);
    }
  } catch {
    // Ignore invalid storage
  }
  return null;
}

export function getEffectiveSiteData() {
  return loadSavedSiteData() || createDefaultSiteData();
}

export class CMSStore {
  constructor() {
    this.listeners = new Set();
    this.history = [];
    this.future = [];
    this.styleClipboard = null;
    this.data = getEffectiveSiteData();
    this.activePageId = this.data.pages[0]?.id || "home";
    this.selectedSectionId = this.getActivePage()?.sections[0]?.id || null;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify(meta = {}) {
    for (const fn of this.listeners) {
      fn(this.data, this.activePageId, this.selectedSectionId, meta);
    }
  }

  pushHistory() {
    this.history.push(deepClone(this.data));
    if (this.history.length > 50) this.history.shift();
    this.future = [];
  }

  undo() {
    if (!this.history.length) return false;
    this.future.push(deepClone(this.data));
    this.data = this.history.pop();
    if (!this.getActivePage()) this.activePageId = this.data.pages[0]?.id || "home";
    if (!this.getSelectedSection()) this.selectedSectionId = this.getActivePage()?.sections[0]?.id || null;
    this.notify({ source: "history" });
    return true;
  }

  redo() {
    if (!this.future.length) return false;
    this.history.push(deepClone(this.data));
    this.data = this.future.pop();
    if (!this.getActivePage()) this.activePageId = this.data.pages[0]?.id || "home";
    if (!this.getSelectedSection()) this.selectedSectionId = this.getActivePage()?.sections[0]?.id || null;
    this.notify({ source: "history" });
    return true;
  }

  publishToStorage() {
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(this.data));
  }

  resetToFactoryDefault() {
    this.pushHistory();
    this.data = createDefaultSiteData();
    this.activePageId = this.data.pages[0].id;
    this.selectedSectionId = this.data.pages[0].sections[0]?.id || null;
    localStorage.removeItem(CMS_STORAGE_KEY);
    this.notify({ source: "reset" });
  }

  getActivePage() {
    return this.data.pages.find((p) => p.id === this.activePageId) || this.data.pages[0];
  }

  getSelectedSection() {
    const page = this.getActivePage();
    return page?.sections.find((s) => s.id === this.selectedSectionId) || null;
  }

  selectPage(pageId) {
    if (this.activePageId === pageId) return;
    this.activePageId = pageId;
    this.selectedSectionId = this.getActivePage()?.sections[0]?.id || null;
    this.notify({ source: "page-change" });
  }

  selectSection(sectionId) {
    if (this.selectedSectionId === sectionId) return;
    this.selectedSectionId = sectionId;
    this.notify({ source: "selection" });
  }

  // Page Management (Add New Page / Duplicate Page / Update SEO / Delete Page)
  addPage({ title, slug, template = "blank" }) {
    this.pushHistory();
    const cleanSlug =
      (slug || title || "new-page")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || `page-${Date.now().toString(36)}`;
    let uniqueSlug = cleanSlug;
    let i = 2;
    while (this.data.pages.some((p) => p.slug === uniqueSlug)) {
      uniqueSlug = `${cleanSlug}-${i++}`;
    }

    const sections =
      template === "service"
        ? [
            createSection("page-banner", { data: { eyebrow: "NAMHO GALAXY SIGNAGE", headline: title, subtitle: "Custom engineered LED & ACP signage solutions with pan-India delivery." } }),
            createSection("products-grid", { style: defaultSectionStyle("white", { paddingY: 80 }) }),
            createSection("cta-band")
          ]
        : template === "landing"
          ? [createSection("hero-video", { data: { headline: title } }), createSection("trust-strip"), createSection("contact-block")]
          : [createSection("page-banner", { data: { headline: title } }), createSection("cta-band")];

    const page = {
      id: genId("pg"),
      slug: uniqueSlug,
      title: title || "New Page",
      navVisible: true,
      seoTitle: `${title || "New Page"} — ${this.data.brand.name}`,
      seoDescription: `${title} by ${this.data.brand.name}. Call ${this.data.brand.phonePrimary} for custom 3D LED & ACP boards.`,
      sections
    };
    this.data.pages.push(page);
    this.activePageId = page.id;
    this.selectedSectionId = page.sections[0]?.id || null;
    this.notify({ source: "structure" });
    return page;
  }

  duplicatePage(pageId) {
    const src = this.data.pages.find((p) => p.id === pageId);
    if (!src) return null;
    this.pushHistory();
    const copy = deepClone(src);
    copy.id = genId("pg");
    copy.title = `${src.title} Copy`;
    copy.slug = `${src.slug}-copy-${Date.now().toString(36).slice(-3)}`;
    copy.sections.forEach((s) => (s.id = genId(s.type)));
    this.data.pages.push(copy);
    this.activePageId = copy.id;
    this.selectedSectionId = copy.sections[0]?.id || null;
    this.notify({ source: "structure" });
    return copy;
  }

  updatePageMeta(pageId, patch, record = true) {
    const page = this.data.pages.find((p) => p.id === pageId);
    if (!page) return;
    if (record) this.pushHistory();
    Object.assign(page, patch);
    this.notify({ source: "live" });
  }

  deletePage(pageId) {
    if (this.data.pages.length <= 1) return false;
    const idx = this.data.pages.findIndex((p) => p.id === pageId);
    if (idx === -1) return false;
    this.pushHistory();
    this.data.pages.splice(idx, 1);
    if (this.activePageId === pageId) {
      this.activePageId = this.data.pages[0].id;
      this.selectedSectionId = this.data.pages[0].sections[0]?.id || null;
    }
    this.notify({ source: "structure" });
    return true;
  }

  // Section CRUD + Duplication + Reorder + Copy/Paste Style
  addSection(type, insertIdx = null) {
    const page = this.getActivePage();
    if (!page) return null;
    this.pushHistory();
    const sec = createSection(type);
    if (insertIdx === null || insertIdx < 0 || insertIdx > page.sections.length) {
      page.sections.push(sec);
    } else {
      page.sections.splice(insertIdx, 0, sec);
    }
    this.selectedSectionId = sec.id;
    this.notify({ source: "structure" });
    return sec;
  }

  duplicateSection(sectionId) {
    const page = this.getActivePage();
    if (!page) return null;
    const idx = page.sections.findIndex((s) => s.id === sectionId);
    if (idx === -1) return null;
    this.pushHistory();
    const copy = deepClone(page.sections[idx]);
    copy.id = genId(copy.type);
    page.sections.splice(idx + 1, 0, copy);
    this.selectedSectionId = copy.id;
    this.notify({ source: "structure" });
    return copy;
  }

  deleteSection(sectionId) {
    const page = this.getActivePage();
    if (!page) return;
    const idx = page.sections.findIndex((s) => s.id === sectionId);
    if (idx === -1) return;
    this.pushHistory();
    page.sections.splice(idx, 1);
    if (this.selectedSectionId === sectionId) {
      this.selectedSectionId = page.sections[idx]?.id || page.sections[idx - 1]?.id || null;
    }
    this.notify({ source: "structure" });
  }

  moveSection(fromIdx, toIdx) {
    const page = this.getActivePage();
    if (!page || fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || toIdx >= page.sections.length) return;
    this.pushHistory();
    const [moved] = page.sections.splice(fromIdx, 1);
    page.sections.splice(toIdx, 0, moved);
    this.notify({ source: "structure" });
  }

  toggleSectionVisibility(sectionId) {
    const page = this.getActivePage();
    const sec = page?.sections.find((s) => s.id === sectionId);
    if (!sec) return;
    this.pushHistory();
    sec.hidden = !sec.hidden;
    this.notify({ source: "structure" });
  }

  copyStyle(sectionId) {
    const sec = this.getActivePage()?.sections.find((s) => s.id === sectionId);
    if (!sec) return false;
    this.styleClipboard = deepClone(sec.style);
    return true;
  }

  pasteStyle(sectionId) {
    if (!this.styleClipboard) return false;
    const sec = this.getActivePage()?.sections.find((s) => s.id === sectionId);
    if (!sec) return false;
    this.pushHistory();
    sec.style = deepClone(this.styleClipboard);
    this.notify({ source: "structure" });
    return true;
  }

  mutateSectionById(sectionId, mutator, { recordHistory = false, rebuildInspector = false, skipCanvas = false } = {}) {
    const page = this.getActivePage();
    const sec = page?.sections.find((s) => s.id === sectionId);
    if (!sec) return;
    if (recordHistory) this.pushHistory();
    mutator(sec);
    this.notify({
      source: skipCanvas ? "inline-live" : rebuildInspector ? "structure" : "live",
      sectionId: sec.id
    });
  }

  mutateSelected(mutator, { recordHistory = false, rebuildInspector = false, skipCanvas = false } = {}) {
    if (!this.selectedSectionId) return;
    this.mutateSectionById(this.selectedSectionId, mutator, { recordHistory, rebuildInspector, skipCanvas });
  }

  updateBrand(patch, recordHistory = false, rebuildBrand = false) {
    if (recordHistory) this.pushHistory();
    Object.assign(this.data.brand, patch);
    this.notify({ source: "brand", rebuildBrand });
  }

  importJSON(parsed) {
    const clean = stripDangerousKeys(parsed);
    if (!clean || !clean.brand || !Array.isArray(clean.pages) || clean.pages.length === 0 || clean.pages.length > 100) {
      throw new Error("Invalid Namho Galaxy CMS JSON file.");
    }
    if (JSON.stringify(clean).length > 4_500_000) {
      throw new Error("CMS JSON backup exceeds safe 4.5MB size limit.");
    }
    this.pushHistory();
    this.data = ensureRequiredPages(clean);
    this.activePageId = this.data.pages[0]?.id || "home";
    this.selectedSectionId = this.data.pages[0]?.sections[0]?.id || null;
    this.notify({ source: "structure" });
  }
}
