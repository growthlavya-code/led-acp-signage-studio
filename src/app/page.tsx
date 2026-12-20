"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Box,
  Play,
  Pause,
  ShieldCheck,
  Award,
  Layers,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PRODUCTS_CATALOG, SITE_INFO, buildWhatsAppUrl, withBasePath } from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import AnatomyDiagram from "@/components/AnatomyDiagram";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import { DynamicExperience, DynamicYear } from "@/components/DynamicYear";

const HOME_FAQS = [
  {
    q: "How do I get a custom quote for an LED & ACP signboard, ACP elevation, or 3D acrylic letter?",
    a: "At Namho Galaxy Signage (Est. 2009 · 4.9★ Google Rated), every 4mm PVDF ACP LED Sign Board, Commercial Building ACP Elevation, 3D Acrylic & Golden Acrylic Letter, Stainless Steel 304 Letter, Neon Sign Board, P10 Running LED Display Board, Glow Sign Board, Flex Printing, and UV Printing project is custom-quoted based on dimensions, material grade, and site requirements. Share your size or 3D Studio mockup on WhatsApp (+91 76888 17000) for an instant factory-direct quote.",
  },
  {
    q: "Can I see my shop name and logo in 3D before ordering?",
    a: "Yes! Use our free 3D Live Signboard Studio — type your shop name, upload your PNG/SVG logo, choose ACP textures, 3D Acrylic, Golden Mirror, SS 304 Gold, or Neon, toggle Day/Night glow, and send the exact specs on WhatsApp.",
  },
  {
    q: "Do you offer Flex Printing, UV Printing, LED Name Plates & Office Reception Logo Boards too?",
    a: "Yes! Alongside LED & ACP signboards and commercial building ACP cladding, we provide in-house Flex Printing, 1440 DPI UV Printing, Digital Printing, Custom LED Name Plates, Acrylic Logo Boards for Office Receptions, Flange Lollipop Signs, and Outdoor Unipole Advertising.",
  },
  {
    q: "Do you deliver and install across Jodhpur, Pali, Rajasthan & all of India?",
    a: "Yes! We operate from Jodhpur Head Office, Pali Branch, and Mumbai Hub and deliver custom-fabricated signboards across Rajasthan and all Indian states with insured crating and installation support backed by a 3–5 year warranty.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shopName, setShopName] = useState("");
  const [videoPlaying, setVideoPlaying] = useState(true);

  const handleLaunchStudio = (e: React.FormEvent) => {
    e.preventDefault();
    const q = shopName.trim() ? `?shop=${encodeURIComponent(shopName.trim())}` : "";
    router.push(`/studio/${q}`);
  };

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <>
      <SiteHeader />

      <main>
        {/* FULL-BLEED VIDEO HERO WITH CENTERED MINIMAL TEXT & GLASS QUICK-LAUNCH */}
        <section className="hero">
          <div className="hero-video-wrap" aria-hidden="true">
            <video
              ref={videoRef}
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              poster={withBasePath("/assets/jewellery-board.jpg")}
            >
              <source src={withBasePath("/assets/hero-bg.mp4")} type="video/mp4" />
            </video>
            <div className="hero-video-scrim" />
          </div>

          <div className="container">
            <div className="hero-center">
              <p className="hero-kicker">
                <Sparkles size={13} color="#f5b832" /> NAMHO GALAXY SIGNAGE · EST. 2009
              </p>
              <h1>3D LED &amp; ACP Signboards.</h1>
              <p className="hero-sub">
                Preview your shop name &amp; logo live in 3D before we build it.
              </p>

              <form className="hero-glass-bar" onSubmit={handleLaunchStudio}>
                <input
                  type="text"
                  className="hero-glass-input"
                  placeholder="Type your shop name (e.g. ROYAL JEWELLERS)"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  aria-label="Shop name for 3D signboard preview"
                />
                <button type="submit" className="btn btn-gold">
                  <Box size={16} /> Preview in 3D
                </button>
              </form>

              <div className="hero-actions">
                <Link href="/products/" className="btn btn-outline-light">
                  Explore 28 Products <ArrowRight size={15} />
                </Link>
                <Link href="/projects/" className="btn btn-outline-light">
                  Installed Projects
                </Link>
                <a
                  href={buildWhatsAppUrl("Hi Namho Galaxy Signage, I want a quote for a custom LED & ACP signboard!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  WhatsApp Quote
                </a>
              </div>
            </div>
          </div>

          <button type="button" className="video-toggle-btn" onClick={toggleVideo}>
            {videoPlaying ? <Pause size={13} /> : <Play size={13} />}
            {videoPlaying ? "Pause Reel" : "Play Reel"}
          </button>
        </section>

        {/* CRISP WHITE TRUST STRIP */}
        <section className="trust-strip">
          <div className="container trust-grid">
            <div className="trust-card glass-light">
              <span className="icon-box-badge" aria-hidden="true">
                <Award size={20} />
              </span>
              <div>
                <div className="trust-num"><DynamicExperience since={SITE_INFO.established} /></div>
                <div className="trust-label">Serving Since {SITE_INFO.established}</div>
              </div>
            </div>
            <div className="trust-card glass-light">
              <span className="icon-box-badge" aria-hidden="true">
                <Layers size={20} />
              </span>
              <div>
                <div className="trust-num">{SITE_INFO.boardsDelivered}</div>
                <div className="trust-label">Custom Boards Installed</div>
              </div>
            </div>
            <div className="trust-card glass-light">
              <span className="icon-box-badge" aria-hidden="true">
                <ShieldCheck size={20} />
              </span>
              <div>
                <div className="trust-num">IP67 LEDs</div>
                <div className="trust-label">Waterproof · Samsung / LG</div>
              </div>
            </div>
            <div className="trust-card glass-light">
              <span className="icon-box-badge" aria-hidden="true">
                <Sparkles size={20} />
              </span>
              <div>
                <div className="trust-num">4.9 ★ Google</div>
                <div className="trust-label">3–5 Yr Written Warranty</div>
              </div>
            </div>
          </div>
        </section>

        {/* SOFT GLASS SECTION: INTERACTIVE 5-LAYER ANATOMY DIAGRAM */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">SIGNBOARD ENGINEERING</p>
              <h2>Inside a Namho Galaxy LED &amp; ACP Board</h2>
              <p>
                Hover or click any layer to explore how we build weatherproof commercial signboards, ACP elevations, 3D acrylic letters, and LED displays that stay crisp for years.
              </p>
            </div>
            <AnatomyDiagram />
          </div>
        </section>

        {/* JET BLACK GLASS SECTION: SIGNATURE PRODUCT CATALOGUE */}
        <section className="section section-black">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow"><DynamicYear /> FACTORY CATALOGUE</p>
              <h2>Signature LED, ACP Elevation, 3D Letter &amp; Printing Systems</h2>
              <p>
                Factory-direct custom manufacturing from our Jodhpur, Pali &amp; Mumbai fabrication units — covering 3D Acrylic &amp; Golden Letters, Stainless Steel Letters, Neon &amp; Glow Boards, P10 Running LED Displays, Flex &amp; UV Printing, LED Name Plates, and Commercial ACP Cladding.
              </p>
            </div>

            <div className="cards-3">
              {PRODUCTS_CATALOG.map((item) => (
                <article key={item.id} className="feature-card glass-dark">
                  <div className="product-photo-wrap">
                    <img
                      src={withBasePath(item.image)}
                      alt={`${item.title} — Namho Galaxy Signage`}
                      loading="lazy"
                    />
                    <span className="product-photo-badge">{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="card-foot">
                    <span>{item.warranty}</span>
                    <Link href={`/studio/?preset=${item.studioPreset}`}>
                      Preview 3D →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div
              className="glass-dark"
              style={{
                marginTop: 28,
                padding: "18px 20px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--gold-bright)",
                  marginRight: 6,
                }}
              >
                Also In-House:
              </span>
              {[
                "3D Acrylic & Golden Letters",
                "Stainless Steel 304 Letters",
                "Commercial ACP Elevation & Cladding",
                "P10 Running & Digital LED Displays",
                "Neon & Glow Sign Boards",
                "Flex Printing & 1440 DPI UV Printing",
                "Digital Printing & Shop Front Design",
                "LED Name Plates & Office Reception Logos",
                "Outdoor Advertising & Signage Fabrication",
              ].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    padding: "5px 11px",
                    borderRadius: 999,
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    color: "#e6e9f2",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="hero-actions" style={{ marginTop: 32 }}>
              <Link href="/products/" className="btn btn-gold">
                View All 28 Products &amp; Services (<DynamicYear />) <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* WHITE SECTION: 4-STEP PROCESS */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">HOW IT WORKS</p>
              <h2>From Live 3D Mockup to Installed Facade</h2>
            </div>
            <div className="steps-4">
              <article className="step-card glass-light">
                <span className="step-num">01</span>
                <h3>Design in 3D Studio</h3>
                <p>Type your shop name, upload logo, test ACP &amp; 3D letter finishes in Day &amp; Night modes.</p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">02</span>
                <h3>Instant Quote</h3>
                <p>Send specs directly on WhatsApp ({SITE_INFO.phonePrimary}) for a custom factory-direct quote.</p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">03</span>
                <h3>CNC, Laser &amp; UV Build</h3>
                <p>Precision V-grooved 4mm PVDF ACP, cast acrylic / SS 304 letters, UV/Flex printing &amp; 24-hr IP67 LED test.</p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">04</span>
                <h3>Pan-India Delivery</h3>
                <p>Direct installation in Jodhpur, Pali, Rajasthan &amp; Mumbai; foam-crated dispatch across all Indian states.</p>
              </article>
            </div>
          </div>
        </section>

        {/* BLACK GLASS SECTION: VERIFIED GOOGLE REVIEWS & LIVE GOOGLE MAPS EMBED */}
        <GoogleReviewsSection showMap darkSurface />

        {/* SOFT GLASS SECTION: FAQS */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">QUICK ANSWERS</p>
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className="faq-list">
              {HOME_FAQS.map((f, i) => (
                <details key={f.q} className="faq-item glass-light" open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BLACK CTA BANNER */}
        <section className="section section-black">
          <div className="container">
            <div className="cta-band glass-dark">
              <p className="eyebrow">READY TO LIGHT UP YOUR SHOP?</p>
              <h2>See Your Shop Name in 3D LED Right Now</h2>
              <p>
                Zero sign-up required. Customize colors, ACP sheet texture, 3D extrusion depth, and logo placement in 60 seconds.
              </p>
              <div className="hero-actions">
                <Link href="/studio/" className="btn btn-gold">
                  <Box size={16} /> Open 3D Signboard Studio
                </Link>
                <a
                  href={buildWhatsAppUrl("Hi Namho Galaxy Signage, please share a quote for my shop signboard.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  WhatsApp {SITE_INFO.phonePrimary}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
