export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (BASE_PATH
    ? `https://growthlavya-code.github.io${BASE_PATH}`
    : "https://namhogalaxysignage.com");

export function withBasePath(path: string): string {
  if (!path) return BASE_PATH || "/";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("tel:") || path.startsWith("mailto:")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}

export function getExperienceYears(since = 2009): string {
  return `${Math.max(1, getCurrentYear() - since)}+ Years`;
}

export const SITE_INFO = {
  brandName: "Namho Galaxy Signage",
  brandShort: "Namho Galaxy",
  tagline: "Signage · Est. 2009",
  legalName: "Namho Galaxy Signage",
  founder: "Shrawan",
  established: 2009,
  gstNumber: "08CPSPS4961P3ZJ",
  phonePrimary: "+91 76888 17000",
  phoneSecondary: "+91 76888 15000",
  whatsappNumber: "917688817000",
  email: "info@namhogalaxysignage.com",
  domain: "https://namhogalaxysignage.com",
  get experienceYears() {
    return getExperienceYears(2009);
  },
  boardsDelivered: "5,000+",
  warrantyText: "3–5 Years",
  ratingValue: "4.9",
  reviewCount: "380",
  branches: [
    {
      id: "jodhpur",
      city: "Jodhpur",
      state: "Rajasthan",
      role: "Head Office & CNC Manufacturing Unit",
      address:
        "E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple, Jodhpur, Rajasthan 342005",
      phone: "+91 76888 17000",
      hours: "Mon – Sat: 9:30 AM – 8:00 PM",
      lat: 26.2389,
      lng: 73.0243,
    },
    {
      id: "pali",
      city: "Pali",
      state: "Rajasthan",
      role: "Pali Regional Branch",
      address: "Naju Plaza, Opp. New Bus Stand, Pali, Rajasthan 306401",
      phone: "+91 76888 15000",
      hours: "Mon – Sat: 10:00 AM – 7:30 PM",
      lat: 25.7711,
      lng: 73.3234,
    },
    {
      id: "mumbai",
      city: "Mumbai",
      state: "Maharashtra",
      role: "Mumbai West India Hub",
      address:
        "Bldg No 17/107, Samhita Complex, A K Road, Kurla, Mumbai, Maharashtra 400072",
      phone: "+91 76888 17000",
      hours: "Mon – Sat: 10:00 AM – 7:30 PM",
      lat: 19.076,
      lng: 72.8777,
    },
  ],
};

export interface ProductCatalogItem {
  id: string;
  badge: string;
  title: string;
  priceText: string;
  priceNumeric: number;
  unit: string;
  bestFor: string;
  warranty: string;
  description: string;
  image: string;
  swatchBg: string;
  swatchColor: string;
  studioPreset: string;
}

export const PRODUCTS_CATALOG: ProductCatalogItem[] = [
  {
    id: "acp-led-board",
    badge: "ACP LED SIGN BOARD",
    title: "ACP LED Frontlit Sign Board",
    priceText: "₹550 – ₹600 / sq.ft",
    priceNumeric: 550,
    unit: "sq.ft",
    bestFor: "Retail Showrooms, Banks, Clinics & Shopping Complexes",
    warranty: "5 Years ACP · 3 Years LED",
    description:
      "4mm PVDF exterior-grade ACP cladding on anti-rust MS frame with CNC-routed 3D acrylic letters and IP67 waterproof Samsung/LG LED modules.",
    image: "/assets/products/acp-led-showroom.jpg",
    swatchBg: "linear-gradient(135deg, #141619, #2b303a)",
    swatchColor: "#f5b832",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "3d-acrylic-letters",
    badge: "3D ACRYLIC LETTERS",
    title: "3D LED Acrylic Channel Letters",
    priceText: "₹85 – ₹90 / sq.in",
    priceNumeric: 85,
    unit: "sq.in",
    bestFor: "Cafes, Clinics, Pharmacies, Boutiques & Corporate Offices",
    warranty: "3 Years LED & Cast Acrylic",
    description:
      "Laser-cut cast acrylic front face with 20mm–55mm raised side returns, spotless diffuser glow, and 12V Mean Well waterproof SMPS.",
    image: "/assets/products/acrylic-3d-letters.jpg",
    swatchBg: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    swatchColor: "#ffffff",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "ss-304-gold",
    badge: "SS 304 TITANIUM GOLD",
    title: "SS 304 Rose Gold & Gold Backlit Letters",
    priceText: "₹135 / sq.in",
    priceNumeric: 135,
    unit: "sq.in",
    bestFor: "Jewellery Showrooms, Luxury Hotels, Villas & Hospitals",
    warranty: "5 Years Rust-Free SS 304",
    description:
      "PVD-coated Titanium Gold, Rose Gold, or Mirror Silver 304 Stainless Steel letters with architectural warm-white 3000K halo backlighting.",
    image: "/assets/products/ss-gold-halo.jpg",
    swatchBg: "linear-gradient(135deg, #9a6b12, #f5b832)",
    swatchColor: "#0a0c10",
    studioPreset: "ss-gold-halo",
  },
  {
    id: "neon-led-board",
    badge: "LED NEON FLEX",
    title: "Custom Silicone LED Neon Sign Board",
    priceText: "₹550 / sq.ft",
    priceNumeric: 550,
    unit: "sq.ft",
    bestFor: "Cafes, Salons, Gyms, Restaurants & Instagram Photo Walls",
    warranty: "2 Years Silicone Neon",
    description:
      "Shatterproof 12V silicone LED neon flex CNC-grooved onto clear or matte black cast acrylic backing with dimmer & remote controller.",
    image: "/assets/products/neon-sign-lounge.jpg",
    swatchBg: "linear-gradient(135deg, #240b36, #c31432)",
    swatchColor: "#ffe4f2",
    studioPreset: "neon-flex",
  },
  {
    id: "jewellery-hotel-signage",
    badge: "SHOWROOM & HOTEL",
    title: "Jewellery & Hotel Facade LED Signage",
    priceText: "₹600 / sq.ft",
    priceNumeric: 600,
    unit: "sq.ft",
    bestFor: "Jewellers, Heritage Hotels, Banquets & Multi-Story Facades",
    warranty: "5 Years Structural Warranty",
    description:
      "Full architectural ACP elevation with gold mirror inlay, crystal-lit 3D emblems, weatherproof wiring, and turnkey pan-India installation.",
    image: "/assets/jewellery-board.jpg",
    swatchBg: "linear-gradient(135deg, #1b150c, #5c3f14)",
    swatchColor: "#ffd97d",
    studioPreset: "ss-gold-halo",
  },
  {
    id: "running-pixel-led",
    badge: "DIGITAL PIXEL LED",
    title: "Running & Programmable Pixel LED Display",
    priceText: "₹1,500 / sq.ft",
    priceNumeric: 1500,
    unit: "sq.ft",
    bestFor: "Hospitals, Petrol Pumps, Coaching Institutes & Highway Retail",
    warranty: "2 Years Controller & Modules",
    description:
      "High-brightness outdoor P10 / P6 scrolling & full-color LED display boards with Wi-Fi mobile app control for live offers and notices.",
    image: "/assets/products/pixel-led-display.jpg",
    swatchBg: "linear-gradient(135deg, #06283d, #1363df)",
    swatchColor: "#7dd3fc",
    studioPreset: "acrylic-frontlit",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
