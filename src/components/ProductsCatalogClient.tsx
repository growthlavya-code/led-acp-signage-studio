"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Box,
  CheckCircle2,
  Clock,
  Sparkles,
  Phone,
  ArrowRight,
} from "lucide-react";
import {
  FULL_PRODUCTS_CATALOG,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/products";
import { SITE_INFO, buildWhatsAppUrl } from "@/data/site";
import { DynamicYear } from "./DynamicYear";
import CityQuickFinder from "./CityQuickFinder";

export default function ProductsCatalogClient() {
  const [selectedCat, setSelectedCat] = useState<"All" | ProductCategory>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FULL_PRODUCTS_CATALOG.filter((p) => {
      const catOk = selectedCat === "All" || p.category === selectedCat;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q) ||
        p.priceText.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCat, search]);

  return (
    <>
      {/* WHITE SECTION: FILTERABLE PRODUCT CATALOGUE */}
      <section className="section section-white">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div style={{ position: "relative", flex: "1 1 280px", maxWidth: 420 }}>
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--ink-muted)",
                }}
              />
              <input
                type="text"
                className="city-finder-input"
                style={{ width: "100%", paddingLeft: 40 }}
                placeholder={`Search ${FULL_PRODUCTS_CATALOG.length} signage products, materials or rates...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search Namho Galaxy Signage products"
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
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
          </div>

          <div className="cards-3">
            {filtered.map((item) => {
              const waMsg = `Hi Namho Galaxy Signage, I want the best price & samples for "${item.name}" (${item.priceText}).`;
              return (
                <article
                  key={item.id}
                  className="feature-card glass-light"
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <div
                    className="swatch-bar"
                    style={{
                      background: item.swatchBg,
                      color: item.swatchColor,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>{item.badge}</span>
                    <span style={{ opacity: 0.9, fontSize: 11 }}>{item.category}</span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: 8,
                      marginBottom: 6,
                    }}
                  >
                    <h3 style={{ margin: 0 }}>{item.name}</h3>
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.15rem",
                      fontWeight: 800,
                      color: "#9e6c08",
                      marginBottom: 8,
                    }}
                  >
                    {item.priceText}
                  </div>

                  <p style={{ margin: "0 0 12px", fontSize: 13.8, lineHeight: 1.55 }}>
                    {item.description}
                  </p>

                  <ul
                    style={{
                      listStyle: "none",
                      margin: "0 0 14px",
                      padding: "10px 12px",
                      borderRadius: 10,
                      background: "rgba(17, 19, 24, 0.035)",
                      display: "grid",
                      gap: 6,
                      fontSize: 12.5,
                    }}
                  >
                    {item.specs.map((s) => (
                      <li
                        key={s.label}
                        style={{ display: "flex", alignItems: "flex-start", gap: 6 }}
                      >
                        <CheckCircle2
                          size={13}
                          color="#d99b18"
                          style={{ marginTop: 2, flexShrink: 0 }}
                        />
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
                      href={buildWhatsAppUrl(waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm"
                      style={{ flex: "1 1 auto" }}
                    >
                      Get Best Price
                    </a>
                    {item.studioPreset && (
                      <Link
                        href={`/studio/?preset=${item.studioPreset}`}
                        className="btn btn-outline-dark btn-sm"
                      >
                        <Box size={13} /> 3D Preview
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="glass-light" style={{ padding: 32, textAlign: "center" }}>
              <p style={{ margin: "0 0 12px" }}>
                No product matched &ldquo;{search}&rdquo;. We also manufacture 100% custom signage designs!
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hi Namho Galaxy Signage, I am looking for a custom signboard: ${search}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Ask Factory on WhatsApp ({SITE_INFO.phonePrimary})
              </a>
            </div>
          )}
        </div>
      </section>

      {/* SOFT GLASS SECTION: MASTER AEO COMPARISON TABLE (DYNAMIC YEAR) */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <Sparkles size={13} /> <DynamicYear /> COMPLETE PRICE LIST
            </p>
            <h2>
              Namho Galaxy Signage Master Rate Card (<DynamicYear />)
            </h2>
            <p>
              Transparent factory pricing across all {FULL_PRODUCTS_CATALOG.length}{" "}
              LED, ACP, Acrylic, SS 304, Neon, Pixel LED, and outdoor signage categories.
            </p>
          </div>

          <div className="pricing-table-wrap glass-light">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Product / Signage Type</th>
                  <th>Category</th>
                  <th>Factory Rate (INR)</th>
                  <th>Dispatch Time</th>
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
                    <td className="pricing-price-cell">{p.priceText}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{p.delivery}</td>
                    <td>{p.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BLACK GLASS SECTION: PAN-INDIA CITY FINDER & DIRECT FACTORY CTA */}
      <section className="section section-black">
        <div className="container">
          <div className="cta-band glass-dark" style={{ marginBottom: 36 }}>
            <p className="eyebrow">DIRECT FACTORY MANUFACTURING · GST {SITE_INFO.gstNumber}</p>
            <h2>Need Bulk Franchise or Custom Commercial Signage?</h2>
            <p>
              Share your shop dimensions, logo, or elevation drawings on WhatsApp for custom wholesale pricing and turnkey pan-India delivery.
            </p>
            <div className="hero-actions">
              <Link href="/studio/" className="btn btn-gold">
                <Box size={16} /> Preview Your Shop in 3D
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hi Namho Galaxy Signage, I checked your full product catalogue and need a custom quote."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp {SITE_INFO.phonePrimary}
              </a>
              <a
                href={`tel:${SITE_INFO.phonePrimary.replace(/\s+/g, "")}`}
                className="btn btn-outline-light"
              >
                <Phone size={15} /> Call Factory <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <CityQuickFinder compact />
        </div>
      </section>
    </>
  );
}
