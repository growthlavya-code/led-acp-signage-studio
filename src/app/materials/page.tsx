import type { Metadata } from "next";
import Link from "next/link";
import { Box, CheckCircle2 } from "lucide-react";
import { PRODUCTS_CATALOG, SITE_INFO, buildWhatsAppUrl, getCurrentYear } from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import LightingDiagram from "@/components/LightingDiagram";
import { DynamicYear } from "@/components/DynamicYear";

export async function generateMetadata(): Promise<Metadata> {
  const year = getCurrentYear();
  return {
    title: `Materials, Specs & Rate Card (${year}) — ACP, 3D Acrylic, SS 304 Gold & Neon`,
    description: `Compare 4mm PVDF ACP sheets, 3D cast acrylic letters, SS 304 Titanium Gold/Rose Gold backlit signage, and silicone LED neon ${year} rates from Namho Galaxy Signage (Est. 2009).`,
  };
}

export default function MaterialsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-banner">
          <div className="container">
            <p className="eyebrow">MATERIALS &amp; TRANSPARENT PRICING</p>
            <h1>Signboard Materials, LED Physics &amp; Factory Rates</h1>
            <p>
              Every Namho Galaxy board is built with verified 4mm exterior PVDF ACP, genuine cast acrylic, rust-free SS 304 steel, and IP67 Samsung/LG LED modules.
            </p>
          </div>
        </section>

        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">INTERACTIVE LIGHTING DIAGRAM</p>
              <h2>Compare Frontlit, Backlit Halo &amp; Neon Glow</h2>
              <p>Switch lighting modes below to see how light projects across your ACP signboard facade.</p>
            </div>
            <LightingDiagram />
          </div>
        </section>

        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">
                <DynamicYear /> FACTORY RATE CARD
              </p>
              <h2>
                Direct Manufacturing Price List (<DynamicYear />)
              </h2>
              <p>
                Want to see all 22 products including Pixel LED, Glow Signs &amp; Safety Signage?{" "}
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
                    <th>Rate (INR)</th>
                    <th>Ideal Businesses</th>
                    <th>Warranty</th>
                    <th>3D Test</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS_CATALOG.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.title}</strong>
                      </td>
                      <td className="pricing-price-cell">{p.priceText}</td>
                      <td>{p.bestFor}</td>
                      <td>{p.warranty}</td>
                      <td>
                        <Link href={`/studio/?preset=${p.studioPreset}`} style={{ color: "#9e6c08", fontWeight: 700 }}>
                          Preview 3D →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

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
                  <h3 style={{ marginTop: 14 }}>{c.title}</h3>
                  <p>{c.desc}</p>
                </article>
              ))}
            </div>

            <div className="hero-actions" style={{ marginTop: 36 }}>
              <Link href="/studio/" className="btn btn-gold">
                <Box size={16} /> Test Materials in 3D Studio
              </Link>
              <a
                href={buildWhatsAppUrl("Hi Namho Galaxy Signage, please share your full ACP & 3D LED material rate card.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Get Custom Rate Quote ({SITE_INFO.phonePrimary})
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab message="Hi Namho Galaxy Signage, please share your ACP & 3D LED material rate card!" />
    </>
  );
}
