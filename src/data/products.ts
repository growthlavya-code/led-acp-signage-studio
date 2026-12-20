export type ProductCategory =
  | "LED & ACP Boards"
  | "3D & SS Letters"
  | "Neon & Hospitality"
  | "Pixel & Running LED"
  | "Printing, Branding & Name Plates"
  | "Glow & Flange Signs"
  | "Safety & Outdoor Media";

export interface NamhoProduct {
  id: string;
  name: string;
  category: ProductCategory;
  badge: string;
  priceText: string;
  priceNumeric: number;
  unit: string;
  delivery: string;
  description: string;
  specs: { label: string; value: string }[];
  bestFor: string;
  image: string;
  swatchBg: string;
  swatchColor: string;
  studioPreset?: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "LED & ACP Boards",
  "3D & SS Letters",
  "Neon & Hospitality",
  "Pixel & Running LED",
  "Printing, Branding & Name Plates",
  "Glow & Flange Signs",
  "Safety & Outdoor Media",
];

/**
 * Verified full product & service catalogue of Namho Galaxy Signage (Est. 2009)
 * Sourced from official IndiaMART store (267043904), Justdial catalogues, Aajjo & company brochure.
 */
export const FULL_PRODUCTS_CATALOG: NamhoProduct[] = [
  // === 1. LED & ACP SIGN BOARDS ===
  {
    id: "acp-led-board",
    name: "ACP LED Sign Board",
    category: "LED & ACP Boards",
    badge: "BESTSELLER",
    priceText: "₹550 – ₹600 / sq.ft",
    priceNumeric: 550,
    unit: "sq.ft",
    delivery: "3–5 Working Days",
    description:
      "Weather-resistant 4mm PVDF Aluminium Composite Panel fascia with CNC-routed 3D acrylic letters and high-lumen IP67 Samsung/LG LED modules.",
    specs: [
      { label: "Material", value: "4mm Exterior PVDF ACP + Cast Acrylic" },
      { label: "Protection", value: "IP67 Waterproof LED + 12V SMPS" },
      { label: "Usage", value: "Indoor & Outdoor Commercial Facade" },
    ],
    bestFor: "Retail Showrooms, Banks, Clinics, Jewellery & Shopping Complexes",
    image: "/assets/products/acp-led-showroom.jpg",
    swatchBg: "linear-gradient(135deg, #141619, #2b303a)",
    swatchColor: "#f5b832",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "led-sign-board-manufacturing",
    name: "Custom LED Sign Board Manufacturing",
    category: "LED & ACP Boards",
    badge: "CUSTOM BUILD",
    priceText: "₹600 / sq.ft",
    priceNumeric: 600,
    unit: "sq.ft",
    delivery: "3–5 Working Days",
    description:
      "End-to-end customized LED sign boards tailored to your brand colors, size, and facade architecture using premium acrylic, ACP, and stainless steel.",
    specs: [
      { label: "Board Type", value: "Indoor / Outdoor · Custom Shapes" },
      { label: "Display Type", value: "Static / Illuminated Brand Identity" },
      { label: "Mounting", value: "Wall, Frame, Pole & Hanging Support" },
    ],
    bestFor: "Shops, Showrooms, Offices, Hospitals & Franchise Chains",
    image: "/assets/cafe-board.jpg",
    swatchBg: "linear-gradient(135deg, #0b132b, #1c2541)",
    swatchColor: "#ffffff",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "acrylic-led-sign-board",
    name: "Acrylic LED Sign Board",
    category: "LED & ACP Boards",
    badge: "GLOSSY ACRYLIC",
    priceText: "₹600 / sq.ft",
    priceNumeric: 600,
    unit: "sq.ft",
    delivery: "3–5 Working Days",
    description:
      "High-gloss 3mm cast acrylic illuminated sign board with uniform spotless LED diffusion, anti-yellowing face, and clean rectangular or custom cut profiles.",
    specs: [
      { label: "Acrylic Thickness", value: "3mm Cast Acrylic Front Face" },
      { label: "Shape", value: "Rectangle / Custom Die-Cut" },
      { label: "Finish", value: "High Gloss · Zero Hotspot Glow" },
    ],
    bestFor: "Boutiques, Pharmacies, Clinics, Salons & Brand Outlets",
    image: "/assets/optics-board.jpg",
    swatchBg: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    swatchColor: "#93c5fd",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "outdoor-led-signage-ip67",
    name: "Outdoor LED Signage (IP67 Heavy Duty)",
    category: "LED & ACP Boards",
    badge: "IP67 WEATHERPROOF",
    priceText: "₹600 / sq.ft",
    priceNumeric: 600,
    unit: "sq.ft",
    delivery: "3–5 Working Days",
    description:
      "Heavy-duty outdoor commercial signage built to survive extreme heat, dust storms, and monsoon rain with flexible rooftop, pole, wall, and frame mounting.",
    specs: [
      { label: "IP Rating", value: "IP67 Fully Sealed Waterproof" },
      { label: "Mounting", value: "Wall, Pole, Frame, Rooftop & Hanging" },
      { label: "Warranty", value: "3–5 Years Material & LED" },
    ],
    bestFor: "Highways, Petrol Pumps, Hospitals, Schools & Commercial Towers",
    image: "/assets/products/acp-led-showroom.jpg",
    swatchBg: "linear-gradient(135deg, #111827, #374151)",
    swatchColor: "#fbbf24",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "jewellery-shop-led-board",
    name: "Jewellery Shop & Hotel Luxury LED Board",
    category: "LED & ACP Boards",
    badge: "LUXURY SHOWROOM",
    priceText: "₹600 / sq.ft",
    priceNumeric: 600,
    unit: "sq.ft",
    delivery: "4–6 Working Days",
    description:
      "Signature architectural gold & matte-black facade boards crafted specifically for jewellery showrooms, heritage hotels, and premium banquets.",
    specs: [
      { label: "Finish", value: "Matte Black ACP + Gold Mirror Inlay" },
      { label: "Lighting", value: "3000K Warm Halo + Frontlit Crystal" },
      { label: "Structure", value: "Anti-Rust MS Frame + Turnkey Fitting" },
    ],
    bestFor: "Jewellery Showrooms, Luxury Hotels, Resorts & Banquets",
    image: "/assets/jewellery-board.jpg",
    swatchBg: "linear-gradient(135deg, #1b150c, #5c3f14)",
    swatchColor: "#ffd97d",
    studioPreset: "ss-gold-halo",
  },
  {
    id: "acp-elevations-cladding",
    name: "Commercial Building ACP Elevation & ACP Cladding",
    category: "LED & ACP Boards",
    badge: "TURNKEY ELEVATION",
    priceText: "From ₹550 / sq.ft",
    priceNumeric: 550,
    unit: "sq.ft",
    delivery: "5–10 Working Days",
    description:
      "Complete showroom exterior and multi-story building ACP elevation cladding with structural aluminum sub-framing, V-grooved folds, and integrated LED branding.",
    specs: [
      { label: "Sheet Grade", value: "4mm PVDF Exterior ACP (Aludecor/Viva)" },
      { label: "Finishes", value: "Matte Black, Wood Grain, Marble, Metallic" },
      { label: "Service", value: "3D Elevation Design + Turnkey Execution" },
    ],
    bestFor: "Commercial Complexes, Car Showrooms, Hospitals & Corporate Buildings",
    image: "/assets/products/acp-building-elevation.jpg",
    swatchBg: "linear-gradient(135deg, #27272a, #52525b)",
    swatchColor: "#f8fafc",
    studioPreset: "ss-gold-halo",
  },

  // === 2. 3D ACRYLIC & STAINLESS STEEL LETTERS ===
  {
    id: "led-acrylic-letter",
    name: "LED Acrylic Letter (Frontlit & Backlit)",
    category: "3D & SS Letters",
    badge: "MOST POPULAR",
    priceText: "₹85 / sq.in",
    priceNumeric: 85,
    unit: "sq.in",
    delivery: "2–4 Working Days",
    description:
      "Precision laser-cut acrylic letters powered by bright SMD LED modules with frontlit or backlit halo options in Warm White, Cool White, or RGB Multi-Color.",
    specs: [
      { label: "Lighting", value: "SMD LED Module (Frontlit & Backlit)" },
      { label: "LED Colors", value: "Warm White, Cool White, RGB Multi-Color" },
      { label: "Letter Height", value: "Custom Sizes (4 in – 48 in+)" },
    ],
    bestFor: "Shops, Offices, Reception Walls, Malls & Glass Facades",
    image: "/assets/products/acrylic-3d-letters.jpg",
    swatchBg: "linear-gradient(135deg, #172554, #2563eb)",
    swatchColor: "#ffffff",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "acrylic-3d-letter",
    name: "Acrylic 3D Raised Channel Letter",
    category: "3D & SS Letters",
    badge: "3D EXTRUDED",
    priceText: "₹90 / sq.in",
    priceNumeric: 90,
    unit: "sq.in",
    delivery: "2–4 Working Days",
    description:
      "Deep-extruded 20mm–55mm 3D raised cast acrylic letters with crisp side returns and seamless glowing fronts for bold day-and-night brand presence.",
    specs: [
      { label: "3D Depth", value: "20mm – 55mm Raised Channel Returns" },
      { label: "Material", value: "100% Virgin Cast Acrylic (Anti-Fade)" },
      { label: "Finish", value: "Mirror Glossy / Matte Frosted" },
    ],
    bestFor: "Cafes, Retail Chains, Clinics, Gyms & Coaching Institutes",
    image: "/assets/products/acrylic-3d-letters.jpg",
    swatchBg: "linear-gradient(135deg, #064e3b, #059669)",
    swatchColor: "#ecfdf5",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "led-letter-sign",
    name: "LED Letter Sign (Complete Board Package)",
    category: "3D & SS Letters",
    badge: "ALL-IN-ONE",
    priceText: "₹600 / sq.ft",
    priceNumeric: 600,
    unit: "sq.ft",
    delivery: "3–5 Working Days",
    description:
      "Complete 3D Acrylic LED Letter Sign mounted onto a ready-to-install backing panel with theme-matched brand color illumination and concealed wiring.",
    specs: [
      { label: "Letter Type", value: "3D Acrylic LED Letters (Glossy)" },
      { label: "Color Theme", value: "Custom Brand-Matched Lighting" },
      { label: "Delivery", value: "Ready-to-Mount Pre-Wired Assembly" },
    ],
    bestFor: "Retail Outlets, Brand Franchise Stores & Commercial Plazas",
    image: "/assets/cafe-board.jpg",
    swatchBg: "linear-gradient(135deg, #1e1b4b, #4338ca)",
    swatchColor: "#e0e7ff",
    studioPreset: "acrylic-frontlit",
  },
  {
    id: "ss-channel-sign-letter",
    name: "SS 304 Channel Sign Letter (Gold / Rose Gold / Silver)",
    category: "3D & SS Letters",
    badge: "PREMIUM METAL",
    priceText: "₹135 / sq.in",
    priceNumeric: 135,
    unit: "sq.in",
    delivery: "3–5 Working Days",
    description:
      "Architectural 304-grade Stainless Steel channel letters with PVD Titanium Gold, Rose Gold, or Mirror Silver finish and warm rear halo backlighting.",
    specs: [
      { label: "Metal Grade", value: "Rust-Free 304 Stainless Steel" },
      { label: "Finishes", value: "Titanium Gold, Rose Gold, Mirror/Brushed" },
      { label: "Warranty", value: "5 Years Corrosion-Free Finish" },
    ],
    bestFor: "Jewellers, 5-Star Hotels, Corporate HQs, Villas & Hospitals",
    image: "/assets/products/ss-gold-halo.jpg",
    swatchBg: "linear-gradient(135deg, #9a6b12, #f5b832)",
    swatchColor: "#0a0c10",
    studioPreset: "ss-gold-halo",
  },
  {
    id: "flat-acrylic-letter",
    name: "CNC Laser-Cut Acrylic Letter (Non-Lit / Reception)",
    category: "3D & SS Letters",
    badge: "INTERIOR BRANDING",
    priceText: "₹310 / sq.ft",
    priceNumeric: 310,
    unit: "sq.ft",
    delivery: "1–3 Working Days",
    description:
      "Precision laser-cut solid cast acrylic letters for office reception walls, cabin nameplates, directional wayfinding, and indoor brand logos.",
    specs: [
      { label: "Thickness", value: "3mm / 5mm / 8mm Cast Acrylic" },
      { label: "Mounting", value: "3M VHB Tape or SS Stud Standoffs" },
      { label: "Finish", value: "Mirror Gold, Gloss Black, White, Custom" },
    ],
    bestFor: "Corporate Receptions, Clinics, Studios & Interior Branding",
    image: "/assets/optics-board.jpg",
    swatchBg: "linear-gradient(135deg, #334155, #64748b)",
    swatchColor: "#ffffff",
    studioPreset: "acrylic-frontlit",
  },

  // === 3. NEON & HOSPITALITY LIGHTING ===
  {
    id: "neon-light-sign-board",
    name: "Neon Light Sign Board (Silicone LED Neon)",
    category: "Neon & Hospitality",
    badge: "TRENDING",
    priceText: "₹550 / sq.ft",
    priceNumeric: 550,
    unit: "sq.ft",
    delivery: "2–4 Working Days",
    description:
      "Shatterproof, cool-touch 12V silicone LED neon flex CNC-grooved onto transparent or matte black cast acrylic backing with dimmer & remote.",
    specs: [
      { label: "Tube Type", value: "Flexible Waterproof 12V Silicone Neon" },
      { label: "Backing", value: "6mm Clear or Matte Black Cast Acrylic" },
      { label: "Extras", value: "RF Dimmer, Flash Modes & Power Adapter" },
    ],
    bestFor: "Cafes, Salons, Gyms, Lounges, Boutiques & Photo Walls",
    image: "/assets/products/neon-sign-lounge.jpg",
    swatchBg: "linear-gradient(135deg, #4a044e, #db2777)",
    swatchColor: "#fce7f3",
    studioPreset: "neon-flex",
  },
  {
    id: "restaurant-bar-show-lighting",
    name: "Restaurant & Bar Show Lighting LED Signage",
    category: "Neon & Hospitality",
    badge: "HOSPITALITY",
    priceText: "From ₹550 / sq.ft",
    priceNumeric: 550,
    unit: "sq.ft",
    delivery: "4–6 Working Days",
    description:
      "Custom mood-lit LED & neon facade and interior bar signage combining warm backlit letters, neon accents, and programmable ambience lighting.",
    specs: [
      { label: "Style", value: "Theme-Based Neon + 3D Halo Combo" },
      { label: "Control", value: "Dimmable Warm / RGB Scene Lighting" },
      { label: "Application", value: "Outdoor Entrance + Indoor Bar Backdrop" },
    ],
    bestFor: "Restaurants, Rooftop Lounges, Bars, Cafes & Resorts",
    image: "/assets/products/neon-sign-lounge.jpg",
    swatchBg: "linear-gradient(135deg, #450a0a, #b91c1c)",
    swatchColor: "#fef2f2",
    studioPreset: "neon-flex",
  },

  // === 4. PIXEL & RUNNING LED DISPLAYS ===
  {
    id: "running-display-board",
    name: "P10 Running LED Display Board (Scrolling Digital Display)",
    category: "Pixel & Running LED",
    badge: "PROGRAMMABLE",
    priceText: "₹1,500 / sq.ft",
    priceNumeric: 1500,
    unit: "sq.ft",
    delivery: "3–5 Working Days",
    description:
      "High-brightness programmable P10/P6 scrolling text LED display board with Wi-Fi / USB mobile app update for live offers, gold rates, and notices.",
    specs: [
      { label: "Control", value: "Wi-Fi Mobile App (English & Hindi Text)" },
      { label: "Colors", value: "Red, White, Amber, Tri-Color or Full RGB" },
      { label: "Usage", value: "Outdoor Sunlight-Visible Scrolling Display" },
    ],
    bestFor: "Hospitals, Coaching Institutes, Jewellery Rates & Medical Stores",
    image: "/assets/products/pixel-led-display.jpg",
    swatchBg: "linear-gradient(135deg, #06283d, #1363df)",
    swatchColor: "#7dd3fc",
  },
  {
    id: "pixel-led-outdoor-panel",
    name: "Pixel LED Outdoor Advertising Panel (P08 / Outdoor Screen)",
    category: "Pixel & Running LED",
    badge: "OUTDOOR VIDEO WALL",
    priceText: "₹3,670 – ₹6,200 / Panel",
    priceNumeric: 3670,
    unit: "panel",
    delivery: "4–7 Working Days",
    description:
      "Weatherproof full-color outdoor P08 / Pixel LED advertising screen panels delivering vivid video commercials and crisp daylight readability.",
    specs: [
      { label: "Pitch", value: "P08 / Outdoor High-Brightness SMD" },
      { label: "Protection", value: "IP65/IP67 Weatherproof Cabinet" },
      { label: "Content", value: "Video, Animation, Images & Live Feeds" },
    ],
    bestFor: "Malls, Highways, Car Dealerships, Showrooms & Event Stages",
    image: "/assets/products/pixel-led-display.jpg",
    swatchBg: "linear-gradient(135deg, #0f172a, #0284c7)",
    swatchColor: "#e0f2fe",
  },
  {
    id: "pixel-led-indoor-smd-panel",
    name: "Pixel LED Indoor SMD Display Advertising Panel",
    category: "Pixel & Running LED",
    badge: "HD INDOOR SCREEN",
    priceText: "₹5,080 – ₹5,900 / Panel",
    priceNumeric: 5080,
    unit: "panel",
    delivery: "4–7 Working Days",
    description:
      "Ultra-sharp indoor SMD Pixel LED video display panels for retail window displays, banquet stages, showrooms, and corporate auditoriums.",
    specs: [
      { label: "Technology", value: "Fine-Pitch Full-Color Indoor SMD LED" },
      { label: "Refresh", value: "High-Refresh Flicker-Free Video Playback" },
      { label: "Installation", value: "Slim Wall-Mount or Hanging Frame" },
    ],
    bestFor: "Retail Showrooms, Auditoriums, Banquets, Malls & Airports",
    image: "/assets/products/pixel-led-display.jpg",
    swatchBg: "linear-gradient(135deg, #1e1b4b, #7c3aed)",
    swatchColor: "#ede9fe",
  },

  // === 5. GLOW, DIGITAL & FLANGE SIGNS ===
  {
    id: "glow-sign-board",
    name: "Glow Sign Board (Backlit Box Signage)",
    category: "Glow & Flange Signs",
    badge: "VALUE FAVORITE",
    priceText: "₹190 / sq.ft",
    priceNumeric: 190,
    unit: "sq.ft",
    delivery: "2–3 Working Days",
    description:
      "Cost-effective heavy-gauge backlit glow sign board with star flex / translucent vinyl graphics, rust-proof MS frame, and bright internal LED strip tubes.",
    specs: [
      { label: "Face Media", value: "Star Backlit Flex / Translucent Vinyl" },
      { label: "Frame", value: "GI Sheet Box + MS Square Pipe Frame" },
      { label: "Lighting", value: "Energy-Saving Internal LED Bars" },
    ],
    bestFor: "Retail Shops, Dealers, Pharmacies, Distributors & Local Markets",
    image: "/assets/products/outdoor-unipole-glow.jpg",
    swatchBg: "linear-gradient(135deg, #78350f, #d97706)",
    swatchColor: "#fef3c7",
  },
  {
    id: "digital-sign-board",
    name: "Digital Sign Board (High-Res UV / Eco-Solvent)",
    category: "Glow & Flange Signs",
    badge: "FAST TURNAROUND",
    priceText: "₹165 / sq.ft",
    priceNumeric: 165,
    unit: "sq.ft",
    delivery: "1–3 Working Days",
    description:
      "Crisp photo-quality digital print commercial signboards mounted on rigid ACP, sunboard, or MS frames with protective UV lamination.",
    specs: [
      { label: "Printing", value: "High-DPI Weatherproof UV / Eco-Solvent" },
      { label: "Backing", value: "ACP Sheet / Sunboard / MS Frame" },
      { label: "Lamination", value: "Matte or Gloss Anti-Scratch Shield" },
    ],
    bestFor: "Retail Branding, Dealer Boards, Menu Boards & Promotional Displays",
    image: "/assets/optics-board.jpg",
    swatchBg: "linear-gradient(135deg, #14532d, #16a34a)",
    swatchColor: "#dcfce7",
  },
  {
    id: "sample-board-flange",
    name: "Double-Sided Flange / Lollipop Projection Sign",
    category: "Glow & Flange Signs",
    badge: "2-SIDE VISIBILITY",
    priceText: "₹3,500 / Piece",
    priceNumeric: 3500,
    unit: "piece",
    delivery: "2–4 Working Days",
    description:
      "Wall-projected double-sided LED lollipop / flange sign board that catches pedestrian & traffic attention from both directions of the street.",
    specs: [
      { label: "Display", value: "Double-Sided Illuminated Acrylic" },
      { label: "Shape", value: "Round, Square or Custom Logo Shape" },
      { label: "Bracket", value: "Heavy-Duty Powder-Coated Wall Flange" },
    ],
    bestFor: "Cafes, Pharmacies, ATMs, Salons, Clinics & High-Street Shops",
    image: "/assets/products/flange-lollipop-sign.jpg",
    swatchBg: "linear-gradient(135deg, #1e293b, #475569)",
    swatchColor: "#f8fafc",
  },

  // === 6. SAFETY & OUTDOOR MEDIA ===
  {
    id: "fire-safety-signage",
    name: "Fire Extinguisher & Health/Safety Compliance Signs",
    category: "Safety & Outdoor Media",
    badge: "INDUSTRIAL SAFETY",
    priceText: "₹150 / Piece",
    priceNumeric: 150,
    unit: "piece",
    delivery: "1–2 Working Days",
    description:
      "Reflective, glow-in-the-dark (photoluminescent), and UV-printed fire exit, extinguisher, accessibility, and workplace safety signage for statutory compliance.",
    specs: [
      { label: "Material", value: "3mm Acrylic / ACP / Auto-Glow Vinyl" },
      { label: "Compliance", value: "Fire Safety, Emergency Exit & ISO Signs" },
      { label: "Bulk Orders", value: "Custom Factory & Hospital Signage Kits" },
    ],
    bestFor: "Factories, Hospitals, Hotels, Schools, Malls & Warehouses",
    image: "/assets/products/flange-lollipop-sign.jpg",
    swatchBg: "linear-gradient(135deg, #7f1d1d, #dc2626)",
    swatchColor: "#ffffff",
  },
  {
    id: "unipole-hoarding-advertising",
    name: "Unipole & Outdoor Hoarding Advertising",
    category: "Safety & Outdoor Media",
    badge: "OUTDOOR MEDIA",
    priceText: "₹20 / sq.ft",
    priceNumeric: 20,
    unit: "sq.ft",
    delivery: "2–4 Working Days",
    description:
      "Large-format outdoor unipole flex printing, installation, and highway hoarding branding across Jodhpur, Pali, Rajasthan, and regional routes.",
    specs: [
      { label: "Format", value: "Highway Unipoles, Gantries & Hoardings" },
      { label: "Media", value: "Heavy-GSM Frontlit / Backlit Star Flex" },
      { label: "Service", value: "Design, Large-Format Print & Mounting" },
    ],
    bestFor: "Real Estate, Jewellery Launches, Education & Political/Brand Campaigns",
    image: "/assets/products/outdoor-unipole-glow.jpg",
    swatchBg: "linear-gradient(135deg, #0c4a6e, #0284c7)",
    swatchColor: "#f0f9ff",
  },
  {
    id: "led-mobile-advertising-van",
    name: "LED Mobile Advertising Display Van",
    category: "Safety & Outdoor Media",
    badge: "ROADSHOW CAMPAIGN",
    priceText: "₹15,000 / Unit",
    priceNumeric: 15000,
    unit: "unit",
    delivery: "Scheduled Booking",
    description:
      "High-impact mobile LED video display van & balloon outdoor campaign branding to broadcast audio-visual ads across high-footfall city markets.",
    specs: [
      { label: "Screen", value: "High-Brightness Outdoor LED Video Screen" },
      { label: "Audio", value: "Built-In PA Sound & Announcement System" },
      { label: "Use Case", value: "Store Openings, Exhibitions & City Roadshows" },
    ],
    bestFor: "Grand Openings, Real Estate Launches, Events & Brand Activations",
    image: "/assets/products/pixel-led-display.jpg",
    swatchBg: "linear-gradient(135deg, #1f2937, #111827)",
    swatchColor: "#f5b832",
  },

  // === 7. PRINTING, BRANDING, NAME PLATES & RECEPTION SIGNAGE ===
  {
    id: "flex-printing-service",
    name: "Flex Printing (Star, Backlit & Frontlit Banners)",
    category: "Printing, Branding & Name Plates",
    badge: "FLEX PRINTING",
    priceText: "₹18 – ₹45 / sq.ft",
    priceNumeric: 18,
    unit: "sq.ft",
    delivery: "Same Day – 2 Days",
    description:
      "High-resolution Star Flex, Normal Flex, and Backlit Flex printing with crisp weather-resistant solvent inks for shop banners, hoardings, and events.",
    specs: [
      { label: "Media Options", value: "Normal, Heavy Star & Backlit Flex" },
      { label: "Finish", value: "Eyelets, Pasting, MS Frame or Hoarding Fit" },
      { label: "Turnaround", value: "Same-Day Express Bulk Printing" },
    ],
    bestFor: "Retail Offers, Coaching Institutes, Events, Real Estate & Dealers",
    image: "/assets/products/uv-flex-printing.jpg",
    swatchBg: "linear-gradient(135deg, #1e3a8a, #2563eb)",
    swatchColor: "#ffffff",
  },
  {
    id: "uv-flatbed-printing",
    name: "UV Printing (Acrylic, ACP, Glass & Sunboard)",
    category: "Printing, Branding & Name Plates",
    badge: "HD UV PRINT",
    priceText: "₹95 – ₹180 / sq.ft",
    priceNumeric: 95,
    unit: "sq.ft",
    delivery: "1–3 Working Days",
    description:
      "Direct industrial UV flatbed & roll-to-roll printing onto cast acrylic, ACP sheets, glass, wood, and sunboard with scratch-proof, sun-fade-resistant curing.",
    specs: [
      { label: "Substrates", value: "Acrylic, 4mm ACP, Sunboard, Glass & Vinyl" },
      { label: "Durability", value: "UV-Cured Scratch & Weather Resistant" },
      { label: "Resolution", value: "1440 DPI Photographic Color Accuracy" },
    ],
    bestFor: "Showroom Graphics, Branded Acrylic Panels, Menu Boards & Interiors",
    image: "/assets/products/uv-flex-printing.jpg",
    swatchBg: "linear-gradient(135deg, #312e81, #6366f1)",
    swatchColor: "#ffffff",
  },
  {
    id: "digital-printing-shop-branding",
    name: "Digital Printing, Shop Front Design & Commercial Branding",
    category: "Printing, Branding & Name Plates",
    badge: "BRANDING AGENCY",
    priceText: "From ₹65 / sq.ft",
    priceNumeric: 65,
    unit: "sq.ft",
    delivery: "1–3 Working Days",
    description:
      "Complete shop front design, vinyl glass branding, one-way vision films, standees, in-shop branding, and commercial advertising agency execution.",
    specs: [
      { label: "Solutions", value: "Vinyl, One-Way Vision, Frosted Glass & Standees" },
      { label: "Design", value: "Complete Shop Front Concept & Layout" },
      { label: "Rollout", value: "Multi-Outlet & Franchise Branding Support" },
    ],
    bestFor: "Retail Chains, Clinics, Banks, Franchise Stores & Corporate Offices",
    image: "/assets/products/acp-led-showroom.jpg",
    swatchBg: "linear-gradient(135deg, #065f46, #10b981)",
    swatchColor: "#ffffff",
  },
  {
    id: "led-name-plate",
    name: "Custom LED Name Plate (Home, Villa, Doctor & Office)",
    category: "Printing, Branding & Name Plates",
    badge: "LED NAME PLATE",
    priceText: "₹1,800 – ₹4,500 / Piece",
    priceNumeric: 1800,
    unit: "piece",
    delivery: "2–4 Working Days",
    description:
      "Illuminated waterproof LED name plates crafted in matte acrylic, golden mirror acrylic, and SS 304 steel with warm backlit glow for homes, villas, and clinics.",
    specs: [
      { label: "Materials", value: "Cast Acrylic, Mirror Gold & SS 304 Steel" },
      { label: "Power", value: "Waterproof 12V Warm-White LED Backlight" },
      { label: "Languages", value: "English, हिंदी (Devanagari) & Custom Symbols" },
    ],
    bestFor: "Bungalows, Flats, Doctor Clinics, Advocate Chambers & Corporate Cabins",
    image: "/assets/products/led-nameplate-reception.jpg",
    swatchBg: "linear-gradient(135deg, #1c1917, #78350f)",
    swatchColor: "#fde68a",
    studioPreset: "ss-gold-halo",
  },
  {
    id: "golden-acrylic-letter-showroom",
    name: "Golden Acrylic Letter for Showroom & Reception",
    category: "3D & SS Letters",
    badge: "MIRROR GOLD",
    priceText: "₹95 / sq.in",
    priceNumeric: 95,
    unit: "sq.in",
    delivery: "2–4 Working Days",
    description:
      "High-shine gold mirror cast acrylic 3D letters with optional warm LED halo lighting — affordable luxury gold look for showrooms, boutiques, and salons.",
    specs: [
      { label: "Face Finish", value: "Mirror Gold / Rose Gold Cast Acrylic" },
      { label: "Lighting", value: "Optional Warm-White 3000K Backlit Halo" },
      { label: "Usage", value: "Showroom Facades, Jewellers & Interiors" },
    ],
    bestFor: "Jewellery Boutiques, Saree Showrooms, Salons & Wedding Studios",
    image: "/assets/products/ss-gold-halo.jpg",
    swatchBg: "linear-gradient(135deg, #92400e, #f59e0b)",
    swatchColor: "#111318",
    studioPreset: "ss-gold-halo",
  },
  {
    id: "office-reception-logo-board",
    name: "Custom Acrylic Logo Board for Office Reception",
    category: "Printing, Branding & Name Plates",
    badge: "RECEPTION LOGO",
    priceText: "₹3,500 – ₹12,000 / Set",
    priceNumeric: 3500,
    unit: "set",
    delivery: "2–4 Working Days",
    description:
      "Laser-cut 3D backlit or non-lit custom company logo signage mounted with concealed wiring or SS studs for executive office receptions and conference walls.",
    specs: [
      { label: "Customization", value: "Exact Brand Vector Logo & Font Cut" },
      { label: "Options", value: "3D Backlit Halo, Mirror Gold or Frosted Acrylic" },
      { label: "Mounting", value: "Flush Concealed Wall Fit or SS Standoffs" },
    ],
    bestFor: "Corporate Offices, IT Companies, Hospitals, Coaching & Real Estate HQs",
    image: "/assets/products/led-nameplate-reception.jpg",
    swatchBg: "linear-gradient(135deg, #0f172a, #334155)",
    swatchColor: "#f5b832",
    studioPreset: "ss-gold-halo",
  },
];
