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
  logo: "/assets/brand/namho-logo.png",
  logoBlack: "/assets/brand/namho-logo-black.png",
  logoIcon: "/assets/brand/namho-icon.png",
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
    priceText: "Factory Direct Quote",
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
    priceText: "Factory Direct Quote",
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
    priceText: "Factory Direct Quote",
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
    priceText: "Factory Direct Quote",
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
    priceText: "Factory Direct Quote",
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
    priceText: "Factory Direct Quote",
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

export interface SocialLinkItem {
  id: "facebook" | "instagram" | "youtube" | "pinterest" | "threads";
  name: string;
  handle: string;
  url: string;
  color: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@namhogalaxysignage",
    url: "https://www.instagram.com/namhogalaxysignage/",
    color: "#E4405F",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "namhogalaxywavesignage",
    url: "https://www.facebook.com/namhogalaxywavesignage",
    color: "#1877F2",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@NAMHOGALAXYSIGNAGE",
    url: "https://www.youtube.com/@NAMHOGALAXYSIGNAGE",
    color: "#FF0000",
  },
  {
    id: "threads",
    name: "Threads",
    handle: "@namhogalaxysignage",
    url: "https://www.threads.com/@namhogalaxysignage",
    color: "#ffffff",
  },
  {
    id: "pinterest",
    name: "Pinterest",
    handle: "namhogalaxysignage",
    url: "https://in.pinterest.com/namhogalaxysignage/",
    color: "#E60023",
  },
];

export interface ClientLogoItem {
  slug: string;
  name: string;
  src: string;
}

export const CLIENT_LOGOS: ClientLogoItem[] = [
  { slug: "sbi", name: "State Bank of India (SBI)", src: "/assets/clients/sbi.png" },
  { slug: "hdfc-bank", name: "HDFC Bank", src: "/assets/clients/hdfc-bank.png" },
  { slug: "icici-bank", name: "ICICI Bank", src: "/assets/clients/icici-bank.png" },
  { slug: "pnb", name: "Punjab National Bank (PNB)", src: "/assets/clients/pnb.png" },
  { slug: "idfc-first-bank", name: "IDFC FIRST Bank", src: "/assets/clients/idfc-first-bank.png" },
  { slug: "uco-bank", name: "UCO Bank", src: "/assets/clients/uco-bank.png" },
  { slug: "manappuram-finance", name: "Manappuram Finance", src: "/assets/clients/manappuram-finance.png" },
  { slug: "tata", name: "TATA", src: "/assets/clients/tata.png" },
  { slug: "adani", name: "Adani", src: "/assets/clients/adani.png" },
  { slug: "bharat-petroleum", name: "Bharat Petroleum", src: "/assets/clients/bharat-petroleum.png" },
  { slug: "indianoil", name: "IndianOil", src: "/assets/clients/indianoil.png" },
  { slug: "hp", name: "Hindustan Petroleum (HP)", src: "/assets/clients/hp.png" },
  { slug: "brand-v", name: "VISA", src: "/assets/clients/brand-v.png" },
  { slug: "samsung", name: "Samsung", src: "/assets/clients/samsung.png" },
  { slug: "oneplus", name: "OnePlus", src: "/assets/clients/oneplus.png" },
  { slug: "vivo", name: "Vivo", src: "/assets/clients/vivo.png" },
  { slug: "oppo", name: "Oppo", src: "/assets/clients/oppo.png" },
  { slug: "zomato", name: "Zomato", src: "/assets/clients/zomato.png" },
  { slug: "swiggy", name: "Swiggy", src: "/assets/clients/swiggy.png" },
  { slug: "kfc", name: "KFC", src: "/assets/clients/kfc.png" },
  { slug: "inox", name: "INOX", src: "/assets/clients/inox.png" },
  { slug: "lenskart", name: "Lenskart", src: "/assets/clients/lenskart.png" },
  { slug: "zudio", name: "Zudio", src: "/assets/clients/zudio.png" },
  { slug: "adidas", name: "Adidas", src: "/assets/clients/adidas.png" },
  { slug: "bata", name: "Bata", src: "/assets/clients/bata.png" },
  { slug: "siyarams", name: "Siyaram's", src: "/assets/clients/siyarams.png" },
  { slug: "flying-machine", name: "Flying Machine", src: "/assets/clients/flying-machine.png" },
  { slug: "realme", name: "Realme", src: "/assets/clients/realme.png" },
  { slug: "firstcry", name: "FirstCry", src: "/assets/clients/firstcry.png" },
  { slug: "ceat", name: "CEAT", src: "/assets/clients/ceat.png" },
  { slug: "think-gas", name: "THINK Gas", src: "/assets/clients/think-gas.png" },
  { slug: "asg-eye-hospitals", name: "ASG Eye Hospitals", src: "/assets/clients/asg-eye-hospitals.png" },
  { slug: "shri-ram-hospital", name: "Shri Ram Hospital", src: "/assets/clients/shri-ram-hospital.png" },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
