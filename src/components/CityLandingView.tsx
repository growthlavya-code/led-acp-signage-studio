"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  Truck,
  Sparkles,
  Box,
  CheckCircle2,
  Phone,
  Building2,
  CloudSun,
  ChevronRight,
} from "lucide-react";
import type { ResolvedCityProfile } from "@/data/cities";
import { PRODUCTS_CATALOG, SITE_INFO, buildWhatsAppUrl } from "@/data/site";
import { buildCityJsonLd } from "@/lib/seo-schema";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import WhatsAppFab from "./WhatsAppFab";
import AnatomyDiagram from "./AnatomyDiagram";
import CityQuickFinder from "./CityQuickFinder";
import { DynamicYear } from "./DynamicYear";

interface CityLandingViewProps {
  city: ResolvedCityProfile;
  isDynamicFallback?: boolean;
}

export default function CityLandingView({
  city,
  isDynamicFallback = false,
}: CityLandingViewProps) {
  const loc =
    city.state === "India" ? city.name : `${city.name}, ${city.state}`;
  const jsonLd = buildCityJsonLd(city);
  const waMsg = `Hi Namho Galaxy Signage, I need a custom LED & ACP signboard in ${loc}. Please share your best price and site visit details.`;

  // For dynamic client-side fallback (e.g. unlisted towns on static hosting), update document title & meta dynamically
  useEffect(() => {
    if (!isDynamicFallback) return;
    const yr = new Date().getFullYear();
    document.title = `LED & ACP Sign Board Maker in ${city.name} (${yr}) | 3D Acrylic & Neon Boards — ${SITE_INFO.brandName}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", city.quickAnswer);
    }
  }, [city, isDynamicFallback]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader />

      <main>
        {/* DARK HERO BANNER */}
        <section className="page-banner">
          <div className="container">
            <nav className="breadcrumb-bar" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} />
              <Link href="/cities/">All India</Link>
              {city.state !== "India" && (
                <>
                  <ChevronRight size={13} />
                  <span>{city.state}</span>
                </>
              )}
              <ChevronRight size={13} />
              <span style={{ color: "var(--gold-bright)" }}>{city.name}</span>
            </nav>

            <p className="eyebrow">
              <MapPin size={13} /> LED &amp; ACP SIGNBOARD MANUFACTURER IN{" "}
              {city.name.toUpperCase()}
            </p>
            <h1 className="city-hero-h1">
              LED &amp; ACP Sign Board Maker in {city.name}
            </h1>
            <p style={{ maxWidth: "66ch" }}>
              Factory-direct 4mm PVDF ACP elevations, 3D LED Acrylic channel
              letters, SS 304 Gold/Rose Gold backlit signage, and silicone neon
              boards delivered across <strong>{loc}</strong> by{" "}
              <strong>{SITE_INFO.brandName}</strong> (Est. {SITE_INFO.established}).
            </p>

            <div className="hero-actions" style={{ justifyContent: "flex-start", marginTop: 22 }}>
              <Link
                href={`/studio/?city=${encodeURIComponent(city.name)}`}
                className="btn btn-gold"
              >
                <Box size={16} /> Preview Your {city.name} Shop in 3D
              </Link>
              <a
                href={buildWhatsAppUrl(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp for {city.name} Rate Card
              </a>
              <a
                href={`tel:${city.nearestHub.phone.replace(/\s+/g, "")}`}
                className="btn btn-outline-light"
              >
                <Phone size={15} /> {city.nearestHub.phone}
              </a>
            </div>

            <div className="city-hero-meta">
              <span className="city-meta-pill">
                <ShieldCheck size={14} color="#f5b832" /> Est. 2009 · GST{" "}
                {SITE_INFO.gstNumber}
              </span>
              <span className="city-meta-pill">
                <Truck size={14} color="#f5b832" /> {city.nearestHub.dispatchDays}
              </span>
              <span className="city-meta-pill">
                <Sparkles size={14} color="#f5b832" /> Starts ₹550/sq.ft · 3–5 Yr
                Warranty
              </span>
            </div>
          </div>
        </section>

        {/* WHITE SECTION: AEO QUICK ANSWER + GEO HUB FACTS */}
        <section className="section section-white" style={{ paddingBottom: 48 }}>
          <div className="container">
            <article className="aeo-quick-answer glass-light">
              <div className="aeo-badge-row">
                <span className="aeo-tag">
                  <Sparkles size={12} /> Quick Answer · {city.name} Signage Guide
                </span>
                <span style={{ fontSize: 12, color: "var(--ink-muted)", fontWeight: 600 }}>
                  Updated <DynamicYear /> · Verified Factory Rates
                </span>
              </div>
              <p>{city.quickAnswer}</p>
            </article>

            <div className="trust-grid" style={{ marginTop: 28 }}>
              <div className="trust-card glass-light">
                <span className="icon-box-badge" aria-hidden="true">
                  <Truck size={20} />
                </span>
                <div>
                  <div className="trust-num" style={{ fontSize: "1.25rem" }}>
                    {city.nearestHub.city} Hub
                  </div>
                  <div className="trust-label">{city.nearestHub.name}</div>
                </div>
              </div>
              <div className="trust-card glass-light">
                <span className="icon-box-badge" aria-hidden="true">
                  <ShieldCheck size={20} />
                </span>
                <div>
                  <div className="trust-num" style={{ fontSize: "1.25rem" }}>
                    IP67 Waterproof
                  </div>
                  <div className="trust-label">Samsung / LG 12V LEDs</div>
                </div>
              </div>
              <div className="trust-card glass-light">
                <span className="icon-box-badge" aria-hidden="true">
                  <Building2 size={20} />
                </span>
                <div>
                  <div className="trust-num" style={{ fontSize: "1.25rem" }}>
                    5,000+ Boards
                  </div>
                  <div className="trust-label">Delivered Across India</div>
                </div>
              </div>
              <div className="trust-card glass-light">
                <span className="icon-box-badge" aria-hidden="true">
                  <CheckCircle2 size={20} />
                </span>
                <div>
                  <div className="trust-num" style={{ fontSize: "1.25rem" }}>
                    3–5 Years
                  </div>
                  <div className="trust-label">Written Material Warranty</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SOFT GLASS SECTION: STRUCTURED PRICING TABLE FOR AEO + AI OVERVIEWS */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">TRANSPARENT RATE CARD</p>
              <h2>
                LED &amp; ACP Sign Board Price List in {city.name} (<DynamicYear />)
              </h2>
              <p>
                Direct factory pricing from Namho Galaxy Signage with zero
                middleman markup. Compare board types, browse our{" "}
                <Link href="/products/" style={{ color: "#9e6c08", fontWeight: 700 }}>
                  full 22-product catalogue
                </Link>
                , or preview your shop name in 3D before ordering.
              </p>
            </div>

            <div className="pricing-table-wrap glass-light">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Signboard Type</th>
                    <th>Rate in {city.name}</th>
                    <th>Best Suited For</th>
                    <th>Warranty</th>
                    <th>Live Preview</th>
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
                        <Link
                          href={`/studio/?city=${encodeURIComponent(city.name)}&preset=${p.studioPreset}`}
                          style={{
                            color: "#9e6c08",
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                          }}
                        >
                          Try in 3D →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* BLACK GLASS SECTION: CLIMATE ENGINEERING & LOCAL COMMERCIAL MARKETS */}
        <section className="section section-black">
          <div className="container">
            <div className="cards-2">
              <article className="feature-card glass-dark">
                <span className="icon-box-badge" aria-hidden="true">
                  <CloudSun size={22} />
                </span>
                <h3 style={{ marginTop: 14 }}>{city.climateSpec.headline}</h3>
                <p>{city.climateSpec.recommendation}</p>
                <div className="card-foot">
                  <span>Engineered for {city.state}</span>
                  <Link href="/materials/">View Material Specs →</Link>
                </div>
              </article>

              <article className="feature-card glass-dark">
                <span className="icon-box-badge" aria-hidden="true">
                  <MapPin size={22} />
                </span>
                <h3 style={{ marginTop: 14 }}>
                  Commercial Areas Covered in {city.name}
                </h3>
                <p>
                  Our installation and dispatch network covers retail showrooms,
                  jewellers, clinics, hotels, malls, and industrial units across{" "}
                  {loc}:
                </p>
                <div className="city-pill-grid" style={{ marginTop: 12 }}>
                  {city.popularMarkets.map((mkt) => (
                    <span key={mkt} className="city-pill">
                      {mkt}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* WHITE SECTION: INTERACTIVE 5-LAYER ANATOMY DIAGRAM */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">ENGINEERING BREAKDOWN</p>
              <h2>Inside Every {city.name} LED &amp; ACP Signboard</h2>
              <p>
                Tap or hover each layer to inspect the structural frame, 4mm
                PVDF ACP sheet, IP67 LED modules, 3D letters, and waterproof
                12V SMPS.
              </p>
            </div>
            <AnatomyDiagram cityName={city.name} />
          </div>
        </section>

        {/* SOFT GLASS SECTION: 4-STEP ORDERING PROCESS (MATCHES HowTo SCHEMA) */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">4-STEP TURNKEY PROCESS</p>
              <h2>How to Order Your Signboard in {city.name}</h2>
            </div>
            <div className="steps-4">
              <article className="step-card glass-light">
                <span className="step-num">01</span>
                <h3>3D Live Shop Preview</h3>
                <p>
                  Enter your {city.name} shop name &amp; upload your logo in our
                  3D Studio to lock colors and materials live.
                </p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">02</span>
                <h3>Instant Quote &amp; Sizing</h3>
                <p>
                  Share facade width × height on WhatsApp ({SITE_INFO.phonePrimary})
                  for exact factory pricing with GST invoice.
                </p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">03</span>
                <h3>CNC &amp; Laser Fabrication</h3>
                <p>
                  Precision CNC-routed 4mm ACP, laser-cut acrylic/SS 304 letters,
                  and 24-hour IP67 LED burn-in quality test.
                </p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">04</span>
                <h3>Delivery &amp; Installation</h3>
                <p>
                  {city.nearestHub.dispatchDays} from {city.nearestHub.name} with
                  3–5 years written warranty.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* WHITE SECTION: AEO CITY-SPECIFIC FAQs */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>LED &amp; ACP Signboard FAQs for {city.name}</h2>
            </div>
            <div className="faq-list">
              {city.faqs.map((faq, idx) => (
                <details
                  key={faq.q}
                  className="faq-item glass-light"
                  open={idx === 0}
                >
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BLACK SECTION: INTERNAL LINKING MESH TO NEARBY & ALL-INDIA CITIES */}
        <section className="section section-black">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">PAN-INDIA SERVICE NETWORK</p>
              <h2>Nearby &amp; Major Cities Served Across India</h2>
              <p>
                Explore dedicated LED &amp; ACP signboard pages for nearby
                cities or jump straight to any Indian city.
              </p>
            </div>

            <div className="city-pill-grid" style={{ marginBottom: 32 }}>
              {city.nearbyCities.map((nc) => (
                <Link key={nc.slug} href={`/${nc.slug}/`} prefetch={false} className="city-pill">
                  <MapPin size={12} /> LED Sign Board in {nc.name}
                </Link>
              ))}
              <Link
                href="/cities/"
                prefetch={false}
                className="city-pill"
                style={{
                  background: "var(--gold-bright)",
                  color: "#0a0c10",
                  borderColor: "var(--gold-bright)",
                  fontWeight: 700,
                }}
              >
                Explore All 175+ Indian Cities →
              </Link>
            </div>

            <CityQuickFinder compact />
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFab
        message={waMsg}
        label={`WhatsApp (${city.name})`}
      />
    </>
  );
}
