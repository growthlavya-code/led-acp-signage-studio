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
  Sliders,
} from "lucide-react";
import { PRODUCTS_CATALOG, SITE_INFO, buildWhatsAppUrl, withBasePath } from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import AnatomyDiagram from "@/components/AnatomyDiagram";
import CityQuickFinder from "@/components/CityQuickFinder";
import { DynamicExperience, DynamicYear } from "@/components/DynamicYear";

const HOME_FAQS = [
  {
    q: "What is the starting rate of an LED & ACP signboard?",
    a: "At Namho Galaxy Signage (Est. 2009), 4mm PVDF ACP LED Sign Boards start at ₹550–₹600/sq.ft, 3D LED Acrylic Channel Letters at ₹85–₹90/sq.in, SS 304 Gold/Rose Gold Letters at ₹135/sq.in, and Silicone Neon Boards at ₹550/sq.ft.",
  },
  {
    q: "Can I see my shop name and logo in 3D before ordering?",
    a: "Yes! Use our free 3D Live Signboard Studio — type your shop name, upload your PNG/SVG logo, choose ACP textures, 3D Acrylic, SS Gold, or Neon, toggle Day/Night glow, and send the exact specs to WhatsApp.",
  },
  {
    q: "Do you deliver and install across India?",
    a: "Yes! We operate from Jodhpur Head Office, Pali Branch, and Mumbai Hub and deliver custom-fabricated signboards across 176+ Indian cities with insured crating and installation support.",
  },
  {
    q: "Are your outdoor LED boards waterproof?",
    a: "Every outdoor board uses IP67 waterproof Samsung/LG 12V LED modules, 4mm exterior-grade PVDF ACP sheets, anti-rust epoxy-primed frames, and waterproof Mean Well SMPS backed by a 3–5 year warranty.",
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
        {/* HERO WITH LOOPING VIDEO & GLASSMORPHISM QUICK-LAUNCH */}
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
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
            <div className="hero-scrim" />
          </div>

          <div className="hero-content">
            <div className="hero-pill">
              <Sparkles size={13} color="#f5b832" /> EST. 2009 · JODHPUR · PALI · MUMBAI · ALL INDIA
            </div>
            <h1>
              3D LED &amp; ACP Signboards.
              <br />
              <span>Preview Live Before You Order.</span>
            </h1>
            <p className="hero-sub">
              Type your shop name, test ACP &amp; 3D letter materials in real time, and get factory-direct pricing anywhere in India.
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
                All 22 Products &amp; Rates <ArrowRight size={15} />
              </Link>
              <Link href="/cities/" className="btn btn-outline-light">
                All India City Rates
              </Link>
              <Link href="/cms/" className="btn btn-outline-light">
                <Sliders size={15} /> Edit Site in Visual CMS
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
                <div className="trust-label">Waterproof · 3–5 Yr Warranty</div>
              </div>
            </div>
            <div className="trust-card glass-light">
              <span className="icon-box-badge" aria-hidden="true">
                <Sparkles size={20} />
              </span>
              <div>
                <div className="trust-num">176+ Cities</div>
                <div className="trust-label">Pan-India Delivery Network</div>
              </div>
            </div>
          </div>
        </section>

        {/* SOFT GLASS SECTION: ALL-INDIA CITY QUICK FINDER */}
        <section className="section section-soft">
          <div className="container">
            <CityQuickFinder />
          </div>
        </section>

        {/* WHITE SECTION: INTERACTIVE 5-LAYER ANATOMY DIAGRAM */}
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">SIGNBOARD ENGINEERING</p>
              <h2>Inside a Namho Galaxy LED &amp; ACP Board</h2>
              <p>
                Hover or click any layer to explore how we build weatherproof commercial signboards that stay crisp for years.
              </p>
            </div>
            <AnatomyDiagram />
          </div>
        </section>

        {/* JET BLACK GLASS SECTION: REAL PRODUCT CATALOGUE & RATES */}
        <section className="section section-black">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow"><DynamicYear /> FACTORY CATALOGUE &amp; RATES</p>
              <h2>Signature LED &amp; ACP Signboard Systems</h2>
              <p>
                Real transparent pricing direct from our CNC &amp; laser fabrication unit — preview any style live in 3D or view all 22 products.
              </p>
            </div>

            <div className="cards-3">
              {PRODUCTS_CATALOG.map((item) => (
                <article key={item.id} className="feature-card glass-dark">
                  <div
                    className="swatch-bar"
                    style={{ background: item.swatchBg, color: item.swatchColor }}
                  >
                    {item.badge}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="card-foot">
                    <span>{item.priceText}</span>
                    <Link href={`/studio/?preset=${item.studioPreset}`}>
                      Preview 3D →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="hero-actions" style={{ marginTop: 32 }}>
              <Link href="/products/" className="btn btn-gold">
                View All 22 Products &amp; <DynamicYear /> Rate Card <ArrowRight size={15} />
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
                <p>Send specs directly on WhatsApp ({SITE_INFO.phonePrimary}) for transparent sq.ft pricing.</p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">03</span>
                <h3>CNC &amp; Laser Build</h3>
                <p>Precision V-grooved 4mm PVDF ACP, cast acrylic / SS 304 letters &amp; 24-hr IP67 LED test.</p>
              </article>
              <article className="step-card glass-light">
                <span className="step-num">04</span>
                <h3>Pan-India Delivery</h3>
                <p>Direct installation in Jodhpur, Pali &amp; Mumbai; foam-crated dispatch across all Indian states.</p>
              </article>
            </div>
          </div>
        </section>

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
