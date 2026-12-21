"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { withBasePath, buildWhatsAppUrl } from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import CmsPublishedPageWrapper from "@/components/CmsPublishedPageWrapper";

const PROJECTS = [
  {
    id: "jewellery",
    cat: "gold",
    tag: "SS 304 GOLD + ACP",
    city: "Jodhpur, Rajasthan",
    title: "Royal Jewellery Showroom — 28ft Matte Black ACP & Titanium Gold Halo",
    desc: "4mm Matte Black PVDF ACP facade with 304 Titanium Gold stainless steel letters and 3000K warm architectural backlighting.",
    img: "/assets/jewellery-board.jpg",
  },
  {
    id: "cafe",
    cat: "acrylic",
    tag: "3D ACRYLIC + WOOD ACP",
    city: "Jaipur / Pali",
    title: "Artisan Cafe & Bistro — Walnut Wood ACP + 3D Warm-White Letters",
    desc: "Textured walnut wood-grain ACP backing paired with 35mm raised cast acrylic channel letters for crisp night visibility.",
    img: "/assets/cafe-board.jpg",
  },
  {
    id: "optics",
    cat: "neon",
    tag: "LED NEON + BRUSHED ACP",
    city: "Mumbai, Maharashtra",
    title: "Modern Optical & Clinic — Brushed Slate ACP with Cyan 3D + Neon Accent",
    desc: "Weatherproof coastal-grade ACP fascia engineered for Mumbai monsoon with high-CRI illuminated logo emblem and neon trim.",
    img: "/assets/optics-board.jpg",
  },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <CmsPublishedPageWrapper slug="projects">
      <SiteHeader />
      <main>
        <section className="page-banner">
          <div className="container">
            <p className="eyebrow">INSTALLED PORTFOLIO</p>
            <h1>Real LED &amp; ACP Signboard Installations</h1>
            <p>
              Explore showroom, jewellery, cafe, clinic, and retail signage crafted by Namho Galaxy Signage across Rajasthan, Maharashtra, and pan-India.
            </p>
          </div>
        </section>

        <section className="section section-white">
          <div className="container">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
              {[
                { id: "all", label: "All Projects" },
                { id: "gold", label: "SS 304 Gold & Showroom" },
                { id: "acrylic", label: "3D LED Acrylic" },
                { id: "neon", label: "Neon & Clinics" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`btn btn-sm ${filter === f.id ? "btn-black" : "btn-outline-dark"}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="cards-3">
              {visible.map((p) => (
                <article key={p.id} className="project-card glass-light">
                  <div className="project-img-wrap">
                    <img
                      src={withBasePath(p.img)}
                      alt={p.title}
                      loading="lazy"
                      style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <div className="project-body" style={{ padding: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, fontWeight: 800, color: "#9e6c08", marginBottom: 6 }}>
                      <span>{p.tag}</span>
                      <span style={{ color: "var(--ink-muted)" }}>{p.city}</span>
                    </div>
                    <h3 style={{ margin: "0 0 8px", fontSize: "1.1rem" }}>{p.title}</h3>
                    <p style={{ margin: "0 0 14px", fontSize: 14, color: "var(--ink-secondary)" }}>{p.desc}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <a
                        href={buildWhatsAppUrl(`Hi Namho Galaxy Signage, I saw "${p.title}" and want a similar custom signboard quote.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#9e6c08", fontWeight: 700, fontSize: 13.5 }}
                      >
                        Request Similar Quote →
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="cta-band glass-dark" style={{ marginTop: 48, background: "var(--black)", color: "#fff" }}>
              <h2>Want a Board Like These for Your Shop?</h2>
              <p>Browse all 28 signage &amp; printing systems or request photos of completed projects in your city on WhatsApp.</p>
              <div className="hero-actions">
                <Link href="/products/" className="btn btn-gold">
                  Explore All 28 Products <ArrowRight size={15} />
                </Link>
                <a
                  href={buildWhatsAppUrl("Hi Namho Galaxy Signage, I saw your installed boards and want a similar signboard!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  Request Similar Quote
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab message="Hi Namho Galaxy Signage, I saw your installed boards and want a similar signboard!" />
    </CmsPublishedPageWrapper>
  );
}
