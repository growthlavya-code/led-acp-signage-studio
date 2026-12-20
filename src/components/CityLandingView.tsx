"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  Clock,
  Wrench,
  Ruler,
  Layers,
} from "lucide-react";
import type { ResolvedCityProfile } from "@/data/cities";
import { SITE_INFO, buildWhatsAppUrl, withBasePath } from "@/data/site";
import {
  FULL_PRODUCTS_CATALOG,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/products";
import { buildCityJsonLd } from "@/lib/seo-schema";
import { buildCityKeywords } from "@/lib/seo-keywords";
import { safeJsonLd } from "@/lib/security";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import WhatsAppFab from "./WhatsAppFab";
import AnatomyDiagram from "./AnatomyDiagram";
import GoogleReviewsSection from "./GoogleReviewsSection";
import { DynamicYear } from "./DynamicYear";

interface CityLandingViewProps {
  city: ResolvedCityProfile;
  isDynamicFallback?: boolean;
}

export default function CityLandingView({
  city,
  isDynamicFallback = false,
}: CityLandingViewProps) {
  const [selectedCat, setSelectedCat] = useState<"All" | ProductCategory>("All");

  const loc =
    city.state === "India" || city.state === city.name
      ? city.name
      : `${city.name}, ${city.state}`;
  const stateLabel = city.state === "India" ? "India" : city.state;
  const kw = useMemo(() => buildCityKeywords(city.name, stateLabel), [city.name, stateLabel]);
  const jsonLd = buildCityJsonLd(city);
  const waMsg = `Hi Namho Galaxy Signage, I need a custom LED & ACP signboard in ${loc}. Please share your best price and site visit details.`;

  const filteredProducts = useMemo(() => {
    if (selectedCat === "All") return FULL_PRODUCTS_CATALOG;
    return FULL_PRODUCTS_CATALOG.filter((p) => p.category === selectedCat);
  }, [selectedCat]);

  // For dynamic client-side fallback (e.g. unlisted towns on static hosting), update document title & meta dynamically
  useEffect(() => {
    if (!isDynamicFallback) return;
    const yr = new Date().getFullYear();
    document.title = `Best LED Sign Board Manufacturer in ${city.name} (${yr}) | ACP Elevation, 3D Acrylic, Neon, Flex & UV Printing — ${SITE_INFO.brandName}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", city.quickAnswer);
    }
  }, [city, isDynamicFallback]);

  const cityServices = [
    {
      icon: Layers,
      title: `ACP Elevation & ACP Cladding in ${city.name}`,
      desc: `Best ACP elevation for shop fronts & commercial building ACP cladding across ${city.name} and ${stateLabel} with 4mm exterior PVDF sheets.`,
    },
    {
      icon: Box,
      title: `3D Acrylic, Golden & Stainless Steel Letters`,
      desc: `3D letter manufacturer in ${city.name}: 3D acrylic letters with LED light, golden acrylic letters for showrooms & stainless steel 304 LED letter boards.`,
    },
    {
      icon: Sparkles,
      title: `P10 Running & Outdoor Digital LED Displays`,
      desc: `LED display board supplier in ${stateLabel}: P10 running LED display boards, outdoor digital LED video screens & indoor SMD displays.`,
    },
    {
      icon: Ruler,
      title: `Flex Printing, UV Printing & Digital Printing`,
      desc: `In-house flex printing, 1440 DPI UV flatbed printing on acrylic/ACP/glass, digital printing & complete shop branding solutions in ${city.name}.`,
    },
    {
      icon: Wrench,
      title: `Shop Front Design, LED Name Plates & Reception Logos`,
      desc: `Custom LED name plates, acrylic logo boards for office receptions, neon & glow sign boards with turnkey design and installation in ${city.name}.`,
    },
    {
      icon: Truck,
      title: `Outdoor Advertising, Signage Fabrication & Agency`,
      desc: `Full-service signage fabrication & advertising company in ${stateLabel}: unipole hoardings, double-sided flange signs, safety signs & LED display vans.`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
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
              {city.state !== city.name && (
                <>
                  <ChevronRight size={13} />
                  <Link
                    href={`/${city.state.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/`}
                    prefetch={false}
                  >
                    {city.state}
                  </Link>
                </>
              )}
              {city.district && city.district !== city.name && (
                <>
                  <ChevronRight size={13} />
                  <span>{city.district} District</span>
                </>
              )}
              <ChevronRight size={13} />
              <span style={{ color: "var(--gold-bright)" }}>
                {city.name}
                {city.kind === "tehsil" ? " (Tehsil)" : ""}
              </span>
            </nav>

            <p className="eyebrow">
              <MapPin size={13} /> BEST LED SIGN BOARD MANUFACTURER IN{" "}
              {city.name.toUpperCase()}
              {city.kind === "tehsil" ? " TEHSIL" : ""}
              {stateLabel !== city.name ? `, ${stateLabel.toUpperCase()}` : ", INDIA"}
            </p>
            <h1 className="city-hero-h1">
              LED Board Manufacturer &amp; Sign Board Maker in {city.name}
              {city.kind === "tehsil" ? " Tehsil" : ""}
            </h1>
            <p style={{ maxWidth: "70ch" }}>
              Factory-direct waterproof outdoor LED sign boards, commercial
              building ACP elevation &amp; ACP cladding, 3D Acrylic &amp; Golden
              Acrylic letters, Stainless Steel 304 letters, Neon &amp; Glow sign
              boards, P10 Running &amp; Digital LED displays, Flex Printing, UV
              Printing, Digital Printing, LED Name Plates, Office Reception Logo
              Boards &amp; Shop Front Design in <strong>{loc}</strong> by{" "}
              <strong>{SITE_INFO.brandName}</strong> (Est. {SITE_INFO.established} · 4.9★ Google Rated).
            </p>

            <div className="hero-actions" style={{ justifyContent: "flex-start", marginTop: 22 }}>
              <a
                href={buildWhatsAppUrl(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp for {city.name} Quote
              </a>
              <a
                href={`tel:${city.nearestHub.phone.replace(/\s+/g, "")}`}
                className="btn btn-gold"
              >
                <Phone size={15} /> {city.nearestHub.phone}
              </a>
              <Link href="/products/" className="btn btn-outline-light">
                All 28 Products
              </Link>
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
                <Sparkles size={14} color="#f5b832" /> All{" "}
                {FULL_PRODUCTS_CATALOG.length} Products &amp; Services · 3–5 Yr
                Warranty
              </span>
            </div>
          </div>
        </section>

        {/* WHITE SECTION: GEO HUB FACTS & TRUST METRICS */}
        <section className="section section-white" style={{ paddingBottom: 48 }}>
          <div className="container">
            <div className="trust-grid">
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
                    {FULL_PRODUCTS_CATALOG.length} Products
                  </div>
                  <div className="trust-label">Complete Signage Range</div>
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

        {/* SOFT GLASS SECTION: COMPLETE 6 CORE SIGNAGE SERVICES IN THIS CITY */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">END-TO-END SIGNAGE SERVICES</p>
              <h2>Complete Signage &amp; Branding Services in {city.name}</h2>
              <p>
                From single shop boards to multi-story ACP building elevations,
                Pixel LED screens, Flex &amp; UV printing, and citywide outdoor
                advertising campaigns in {loc}.
              </p>
            </div>

            <div className="cards-3">
              {cityServices.map((svc) => {
                const Icon = svc.icon;
                return (
                  <article key={svc.title} className="feature-card glass-light">
                    <span className="icon-box-badge" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHITE SECTION: ALL 28 VERIFIED PRODUCTS AVAILABLE IN THIS CITY */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">
                ALL {FULL_PRODUCTS_CATALOG.length} SIGNAGE PRODUCTS IN{" "}
                {city.name.toUpperCase()}
              </p>
              <h2>
                LED, ACP, Acrylic, SS Gold, Neon, P10 LED &amp; Printing in{" "}
                {city.name}
              </h2>
              <p>
                Filter by category below to inspect photos, technical specs, and
                dispatch timelines for every signage product delivered to {loc}.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 26 }}>
              <button
                type="button"
                className={`btn btn-sm ${selectedCat === "All" ? "btn-black" : "btn-outline-dark"}`}
                onClick={() => setSelectedCat("All")}
              >
                All ({FULL_PRODUCTS_CATALOG.length})
              </button>
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${selectedCat === cat ? "btn-black" : "btn-outline-dark"}`}
                  onClick={() => setSelectedCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="cards-3">
              {filteredProducts.map((item) => {
                const itemWa = `Hi Namho Galaxy Signage, I need "${item.name}" in ${loc}. Please share your best custom quote.`;
                return (
                  <article key={item.id} className="feature-card glass-light">
                    <div className="product-photo-wrap">
                      <img
                        src={withBasePath(item.image)}
                        alt={`${item.name} in ${city.name} — ${SITE_INFO.brandName}`}
                        loading="lazy"
                      />
                      <span className="product-photo-badge">{item.badge}</span>
                      <span className="product-photo-cat">{item.category}</span>
                    </div>

                    <h3>{item.name}</h3>
                    <p>{item.description}</p>

                    <ul
                      style={{
                        listStyle: "none",
                        margin: "2px 0 6px",
                        padding: "10px 12px",
                        borderRadius: 10,
                        background: "rgba(17, 19, 24, 0.035)",
                        display: "grid",
                        gap: 5,
                        fontSize: 12.5,
                      }}
                    >
                      {item.specs.map((s) => (
                        <li key={s.label} style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                          <CheckCircle2 size={13} color="#d99b18" style={{ marginTop: 2, flexShrink: 0 }} />
                          <span>
                            <strong>{s.label}:</strong> {s.value}
                          </span>
                        </li>
                      ))}
                      <li style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--ink-muted)" }}>
                        <Clock size={13} />
                        <span>
                          <strong>Dispatch:</strong> {item.delivery}
                        </span>
                      </li>
                    </ul>

                    <div
                      style={{
                        marginTop: "auto",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                        paddingTop: 10,
                        borderTop: "1px solid var(--border-light)",
                      }}
                    >
                      <a
                        href={buildWhatsAppUrl(itemWa)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                        style={{ flex: "1 1 auto" }}
                      >
                        Get {city.name} Quote
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SOFT GLASS SECTION: COMPLETE 28-PRODUCT SPECIFICATIONS TABLE (AEO + AI OVERVIEWS) */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">COMPLETE SIGNAGE SPECIFICATIONS</p>
              <h2>
                All Signage &amp; Printing Services in {city.name} (<DynamicYear />)
              </h2>
              <p>
                Direct factory fabrication across all {FULL_PRODUCTS_CATALOG.length}{" "}
                signage, ACP elevation, and printing solutions delivered across{" "}
                {loc} and {stateLabel}.
              </p>
            </div>

            <div className="pricing-table-wrap glass-light">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Product / Service in {city.name}</th>
                    <th>Category</th>
                    <th>Quotation</th>
                    <th>Dispatch</th>
                    <th>Best Suited For</th>
                  </tr>
                </thead>
                <tbody>
                  {FULL_PRODUCTS_CATALOG.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.name}</strong>
                      </td>
                      <td>{p.category}</td>
                      <td className="pricing-price-cell">Custom Quote</td>
                      <td style={{ whiteSpace: "nowrap" }}>{p.delivery}</td>
                      <td>{p.bestFor}</td>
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
                  jewellers, clinics, hotels, malls, factories, and industrial
                  units across {loc}:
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
                <h3>Share Shop Specs &amp; Logo</h3>
                <p>
                  Send your {city.name} shop name, logo, facade photo, and preferred
                  ACP or 3D letter style on WhatsApp.
                </p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">02</span>
                <h3>Design Mockup &amp; Quote</h3>
                <p>
                  Share facade width × height on WhatsApp ({SITE_INFO.phonePrimary})
                  for a custom layout mockup and factory quote with GST invoice.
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

        {/* BLACK GLASS SECTION: VERIFIED GOOGLE REVIEWS & LIVE GOOGLE MAPS EMBED */}
        <GoogleReviewsSection cityName={city.name} showMap darkSurface />

        {/* WHITE SECTION: AEO CITY-SPECIFIC FAQs */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>LED &amp; ACP Signboard FAQs for {city.name}</h2>
            </div>
            <div className="faq-list">
              <details className="faq-item glass-light">
                <summary>
                  Complete {city.name} LED &amp; ACP Signage Guide — Quick
                  Overview (Updated <DynamicYear />)
                </summary>
                <p>{city.quickAnswer}</p>
              </details>
              {city.faqs.map((faq) => (
                <details key={faq.q} className="faq-item glass-light">
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* SOFT GLASS SECTION: COMPLETE LOCALIZED SERVICES & CAPABILITIES INDEX (SEO / AEO / GEO) */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">
                <Sparkles size={13} /> {city.name.toUpperCase()} &amp; {stateLabel.toUpperCase()} SIGNAGE CAPABILITIES
              </p>
              <h2>
                Specialized Signage, ACP Elevation &amp; Printing in {city.name}
              </h2>
              <p>
                Every custom signage, 3D letter, P10 LED display, flex &amp; UV
                printing, and commercial branding solution manufactured and
                installed across {loc} and {stateLabel}.
              </p>
            </div>

            <div className="cards-2" style={{ alignItems: "start" }}>
              <article className="feature-card glass-light">
                <h3>Core Services in {city.name}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                  {kw.coreLocal.map((item) => (
                    <span
                      key={item}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "6px 12px",
                        borderRadius: 999,
                        fontSize: 12.5,
                        fontWeight: 600,
                        background: "rgba(17, 19, 24, 0.05)",
                        border: "1px solid var(--border-light)",
                        color: "var(--ink)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>

              <article className="feature-card glass-light">
                <h3>{stateLabel} Commercial &amp; Custom Solutions</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                  {[...kw.stateLevel, ...kw.longTail.slice(0, 14)].map((item) => (
                    <span
                      key={item}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "6px 12px",
                        borderRadius: 999,
                        fontSize: 12.5,
                        fontWeight: 600,
                        background: "rgba(217, 155, 24, 0.08)",
                        border: "1px solid rgba(217, 155, 24, 0.28)",
                        color: "var(--ink)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* BLACK SECTION: LIVE GOOGLE MAP FOR THIS LOCATION + VERIFIED TOWNS & TEHSILS */}
        <section className="section section-black">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">
                <MapPin size={13} /> GOOGLE MAPS LOCATION &amp; VERIFIED {stateLabel.toUpperCase()} TOWNS / TEHSILS
              </p>
              <h2>
                Service Coverage Map for {city.name}
                {city.district && city.district !== city.name ? ` (${city.district} District)` : ""} &amp; Nearby Tehsils
              </h2>
              <p>
                Explore verified towns, tehsils, and commercial hubs we serve across{" "}
                <strong>{stateLabel}</strong> and India — with direct factory dispatch and turnkey installation.
              </p>
            </div>

            <div className="cards-2" style={{ alignItems: "stretch", marginBottom: 28 }}>
              <div
                className="glass-dark"
                style={{
                  padding: 12,
                  borderRadius: 18,
                  overflow: "hidden",
                  minHeight: 300,
                }}
              >
                <iframe
                  title={`Google Map of ${city.name}, ${stateLabel}, India`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(city.googleMapQuery)}&t=&z=${city.kind === "state" ? 7 : 12}&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: 12, display: "block" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="glass-dark" style={{ padding: 24, borderRadius: 18 }}>
                <h3 style={{ marginTop: 0, marginBottom: 10 }}>
                  Verified Towns &amp; Tehsils in {stateLabel}
                </h3>
                <p style={{ fontSize: 13.5, color: "var(--ink-light-secondary)", marginTop: 0, marginBottom: 14 }}>
                  Direct LED sign board, ACP elevation, 3D acrylic letter, and Flex/UV printing delivery across verified{" "}
                  {stateLabel} cities, towns &amp; tehsils:
                </p>
                <div className="city-pill-grid" style={{ gap: 8 }}>
                  {city.stateTownsAndTehsils.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/${t.slug}/`}
                      prefetch={false}
                      className="city-pill"
                      style={{ fontSize: 12.5, padding: "6px 11px" }}
                    >
                      <MapPin size={11} /> {t.name}
                      {t.kind === "tehsil" ? " (Tehsil)" : ""}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="city-pill-grid">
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
                Explore All 6,900+ Verified Cities, Towns &amp; Tehsils →
              </Link>
            </div>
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
