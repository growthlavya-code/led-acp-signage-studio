import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  PRODUCTS_CATALOG,
  SITE_INFO,
  buildWhatsAppUrl,
  getCurrentYear,
  withBasePath,
} from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import LightingDiagram from "@/components/LightingDiagram";
import AnatomyDiagram from "@/components/AnatomyDiagram";
import { DynamicYear } from "@/components/DynamicYear";
import CmsPublishedPageWrapper from "@/components/CmsPublishedPageWrapper";

export async function generateMetadata(): Promise<Metadata> {
  const year = getCurrentYear();
  return {
    title: `Materials & LED Physics (${year}) — ACP, 3D Acrylic, SS 304 Gold & Neon Specs`,
    description: `Compare 4mm PVDF ACP sheets, 3D cast acrylic letters, SS 304 Titanium Gold/Rose Gold backlit signage, and silicone LED neon technical specifications from Namho Galaxy Signage (Est. 2009).`,
  };
}

const MATERIAL_SHOWCASE = [
  {
    id: "acp-pvdf",
    badge: "4MM PVDF ACP SHEET",
    category: "Backing & Elevation",
    title: "Exterior-Grade 4mm PVDF ACP Sheets",
    rate: "Custom Factory Quote",
    image: "/assets/products/acp-building-elevation.jpg",
    desc: "Aludecor, Viva & Eurobond grade 4mm Aluminium Composite Panels in Matte Black, Brushed Silver, Walnut Wood & Marble finishes with CNC V-grooved seamless corners.",
    specs: ["UV-Stabilized PVDF Exterior Coat", "Zero Peeling under 48°C Heat", "Anti-Rust MS Frame Backing"],
    preset: "acrylic-frontlit",
  },
  {
    id: "cast-acrylic",
    badge: "CAST ACRYLIC 3D",
    category: "Channel Letters",
    title: "Virgin Cast Acrylic 3D LED Letters",
    rate: "Custom Factory Quote",
    image: "/assets/products/acrylic-3d-letters.jpg",
    desc: "High-transmittance 3mm–8mm virgin cast acrylic fronts with 20mm–55mm raised side returns delivering razor-sharp, hotspot-free frontlit illumination.",
    specs: ["Anti-Yellowing Cast Acrylic", "Laser-Cut Precision Edges", "Warm, Cool White or RGB LEDs"],
    preset: "acrylic-frontlit",
  },
  {
    id: "ss-304",
    badge: "SS 304 PVD METAL",
    category: "Luxury Backlit",
    title: "SS 304 Titanium Gold & Rose Gold Letters",
    rate: "Custom Factory Quote",
    image: "/assets/products/ss-gold-halo.jpg",
    desc: "Architectural 304-grade stainless steel with mirror or brushed PVD Titanium Gold, Rose Gold, and Silver coatings — completely rust-free even in coastal monsoon.",
    specs: ["Genuine 304 Marine-Grade Steel", "3000K Warm Backlit Halo", "5-Year Corrosion-Free Finish"],
    preset: "ss-gold-halo",
  },
  {
    id: "silicone-neon",
    badge: "12V SILICONE NEON",
    category: "Cafe & Lounge",
    title: "Flexible Silicone LED Neon Flex",
    rate: "Custom Factory Quote",
    image: "/assets/products/neon-sign-lounge.jpg",
    desc: "Shatterproof, cool-touch 12V silicone neon tubing CNC-inlaid into 6mm clear or matte black cast acrylic backing with RF dimmer and animation controller.",
    specs: ["IP67 Waterproof Silicone Sleeve", "10+ Vibrant Neon Colors", "Low-Power 12V Safe Operation"],
    preset: "neon-flex",
  },
  {
    id: "ip67-led-smps",
    badge: "IP67 LED + SMPS",
    category: "Illumination Core",
    title: "Samsung/LG IP67 LEDs & Mean Well SMPS",
    rate: "Standard in Illuminated Boards",
    image: "/assets/products/acp-led-showroom.jpg",
    desc: "Wide-angle 160° optical-lens SMD LED modules sealed to IP67 waterproof standard, powered by rainproof surge-protected 12V Mean Well SMPS units.",
    specs: ["50,000+ Hour Rated Lifespan", "Zero Dark Spots / Uniform Glow", "3-Year LED & Power Warranty"],
    preset: "acrylic-frontlit",
  },
  {
    id: "pixel-led",
    badge: "P08 / P10 PIXEL LED",
    category: "Digital Displays",
    title: "Outdoor Pixel & Scrolling LED Modules",
    rate: "Custom Factory Quote",
    image: "/assets/products/pixel-led-display.jpg",
    desc: "Ultra-bright sunlight-readable P08/P10 outdoor SMD LED cabinets and Wi-Fi programmable running text displays for dynamic offers and commercials.",
    specs: ["Daylight-Visible High Nits", "Mobile App & USB Control", "Weatherproof IP65 Cabinets"],
    preset: "acrylic-frontlit",
  },
];

export default function MaterialsPage() {
  return (
    <CmsPublishedPageWrapper slug="materials">
      <SiteHeader />
      <main>
        <section className="page-banner">
          <div className="container">
            <p className="eyebrow">MATERIALS &amp; TECHNICAL SPECIFICATIONS</p>
            <h1>Signboard Materials, LED Physics &amp; Factory Quality</h1>
            <p>
              Inspect the real materials behind every Namho Galaxy board — 4mm exterior PVDF ACP, virgin cast acrylic, rust-free SS 304 steel, and IP67 Samsung/LG LED modules.
            </p>
          </div>
        </section>

        {/* WHITE SECTION: VISUAL MATERIAL SHOWCASE WITH PHOTOS */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">VERIFIED RAW MATERIALS</p>
              <h2>Premium Materials We Fabricate With</h2>
              <p>
                Every sheet, letter return, and LED module is sourced from certified commercial-grade brands built to endure Indian heat, dust, and monsoon rain.
              </p>
            </div>

            <div className="cards-3">
              {MATERIAL_SHOWCASE.map((m) => (
                <article key={m.id} className="feature-card glass-light">
                  <div className="product-photo-wrap">
                    <img
                      src={withBasePath(m.image)}
                      alt={`${m.title} — Namho Galaxy Signage`}
                      loading="lazy"
                    />
                    <span className="product-photo-badge">{m.badge}</span>
                    <span className="product-photo-cat">{m.category}</span>
                  </div>

                  <h3>{m.title}</h3>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#9e6c08", fontSize: 15 }}>
                    {m.rate}
                  </div>
                  <p>{m.desc}</p>

                  <ul
                    style={{
                      listStyle: "none",
                      margin: "4px 0 6px",
                      padding: "10px 12px",
                      borderRadius: 10,
                      background: "rgba(17, 19, 24, 0.035)",
                      display: "grid",
                      gap: 5,
                      fontSize: 12.5,
                    }}
                  >
                    {m.specs.map((s) => (
                      <li key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <CheckCircle2 size={13} color="#d99b18" style={{ flexShrink: 0 }} />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="card-foot">
                    <Link href="/products/" style={{ color: "#9e6c08" }}>
                      View Products →
                    </Link>
                    <a
                      href={buildWhatsAppUrl(`Hi Namho Galaxy Signage, please share sample photos & custom quote for ${m.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#1da851" }}
                    >
                      WhatsApp Sample
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SOFT SECTION: INTERACTIVE LIGHTING PHYSICS + REAL PHOTO PREVIEW */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">INTERACTIVE LIGHTING DIAGRAM</p>
              <h2>Compare Frontlit, Backlit Halo &amp; Neon Glow</h2>
              <p>Switch lighting modes below to compare optical projection physics alongside the real finished look.</p>
            </div>
            <LightingDiagram />
          </div>
        </section>

        {/* WHITE SECTION: 5-LAYER ANATOMY DIAGRAM */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">5-LAYER BUILD ANATOMY</p>
              <h2>How Every Layer Fits Together</h2>
              <p>Click or hover any numbered layer to inspect frame anchoring, ACP folding, IP67 LEDs, 3D letters, and 12V SMPS wiring.</p>
            </div>
            <AnatomyDiagram />
          </div>
        </section>

        {/* SOFT SECTION: DYNAMIC YEAR COMPARISON TABLE */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">
                <DynamicYear /> SIGNAGE SPECIFICATIONS
              </p>
              <h2>
                Complete Signage System Comparison (<DynamicYear />)
              </h2>
              <p>
                Want to see all 28 products including P10 Running LED, Glow Signs, Flex &amp; UV Printing, LED Name Plates &amp; Safety Signage?{" "}
                <Link href="/products/" style={{ color: "#9e6c08", fontWeight: 700 }}>
                  Explore Full Products Catalogue →
                </Link>
              </p>
            </div>

            <div className="pricing-table-wrap glass-light">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Signboard System</th>
                    <th>Quotation</th>
                    <th>Ideal Businesses</th>
                    <th>Warranty</th>
                    <th>Enquiry</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS_CATALOG.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.title}</strong>
                      </td>
                      <td className="pricing-price-cell">Custom Quote</td>
                      <td>{p.bestFor}</td>
                      <td>{p.warranty}</td>
                      <td>
                        <a
                          href={buildWhatsAppUrl(`Hi Namho Galaxy Signage, I want a custom quote for ${p.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#9e6c08", fontWeight: 700 }}
                        >
                          Get Quote →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* BLACK SECTION: QUALITY CHECKLIST & CTA */}
        <section className="section section-black">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">QUALITY CHECKLIST</p>
              <h2>Why Namho Galaxy Boards Last 5+ Years Outdoors</h2>
            </div>
            <div className="cards-3">
              {[
                {
                  title: "4mm PVDF Exterior ACP",
                  desc: "Aludecor / Viva / Eurobond grade PVDF coating prevents chalking and fading under 48°C Rajasthan sun and coastal rain.",
                },
                {
                  title: "IP67 Waterproof LED + SMPS",
                  desc: "160° optical-lens Samsung/LG modules powered by surge-protected waterproof 12V Mean Well power supplies.",
                },
                {
                  title: "Precision CNC & Laser Cuts",
                  desc: "Zero hand-cut jagged edges — V-grooved ACP folds and mirror-finished SS 304 / cast acrylic channel returns.",
                },
              ].map((c) => (
                <article key={c.title} className="feature-card glass-dark">
                  <span className="icon-box-badge" aria-hidden="true">
                    <CheckCircle2 size={20} />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </article>
              ))}
            </div>

            <div className="hero-actions" style={{ marginTop: 36 }}>
              <Link href="/products/" className="btn btn-gold">
                View All 28 Products <ArrowRight size={15} />
              </Link>
              <a
                href={buildWhatsAppUrl("Hi Namho Galaxy Signage, please share your full ACP & 3D LED material specifications & custom quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Request Custom Quote ({SITE_INFO.phonePrimary})
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab message="Hi Namho Galaxy Signage, please share your ACP & 3D LED material specs & custom quote!" />
    </CmsPublishedPageWrapper>
  );
}
