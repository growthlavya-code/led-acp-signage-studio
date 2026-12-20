import React from "react";
import { Star, ExternalLink, MapPin, ShieldCheck, Quote } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export interface VerifiedReview {
  author: string;
  role: string;
  rating: number;
  dateLabel: string;
  text: string;
  service: string;
}

export const VERIFIED_GOOGLE_REVIEWS: VerifiedReview[] = [
  {
    author: "Aakash Bhati",
    role: "Verified Google Review · Jodhpur",
    rating: 5,
    dateLabel: "Verified Client",
    service: "ACP Elevation & Cladding",
    text: "Best ACP elevation service in Jodhpur. Clean CNC V-groove finishing, strong structural framing, and timely handover.",
  },
  {
    author: "Ravi Lax",
    role: "Verified Google Review · Jodhpur",
    rating: 5,
    dateLabel: "Verified Client",
    service: "LED Sign Board Manufacturing",
    text: "Best LED board manufacturing in Jodhpur. Their fabrication team and owner behaviour is very good and supportive.",
  },
  {
    author: "Hotel Krishna",
    role: "Verified Google Review · Hospitality",
    rating: 5,
    dateLabel: "Verified Client",
    service: "Hotel LED Signage & Branding",
    text: "Outstanding LED Board for Hotel Signage and Branding by Namho Galaxy Signage. Crisp night illumination and premium finish.",
  },
  {
    author: "Saniya Khan",
    role: "Verified Google Review · Retail Outlet",
    rating: 5,
    dateLabel: "Verified Client",
    service: "ACP LED Sign Board",
    text: "Got an ACP LED Sign Board manufactured for our company outlet from Namho Galaxy Signage — bright uniform glow and waterproof fitting.",
  },
  {
    author: "Kumawat Vishnu",
    role: "Verified Google Review · Showroom",
    rating: 5,
    dateLabel: "Verified Client",
    service: "3D Acrylic & ACP Board",
    text: "Excellent service and in-house signage production unit. Work performance in ACP LED boards and 3D raised letter boards is very good.",
  },
  {
    author: "Arun Solanki",
    role: "Verified Google Review · Commercial",
    rating: 5,
    dateLabel: "Verified Client",
    service: "LED, Neon & Building Elevation",
    text: "Best LED board, custom neon sign board, and commercial building ACP elevation work in Jodhpur and Rajasthan.",
  },
];

const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/search/?api=1&query=Namho+Galaxy+Signage+E-408+Rameshwar+Nagar+Basni+Jodhpur+Rajasthan+342005";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Namho%20Galaxy%20Signage%20E-408%20Rameshwar%20Nagar%20Basni%20Jodhpur%20Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed";

interface GoogleReviewsSectionProps {
  cityName?: string;
  showMap?: boolean;
  darkSurface?: boolean;
}

export default function GoogleReviewsSection({
  cityName,
  showMap = true,
  darkSurface = false,
}: GoogleReviewsSectionProps) {
  const sectionCls = darkSurface ? "section section-black" : "section section-white";
  const cardCls = darkSurface ? "glass-dark" : "glass-light";

  return (
    <section className={sectionCls} aria-label="Google Customer Reviews">
      <div className="container">
        {/* Header Bar with Google Verified Rating Badge */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 20,
            marginBottom: 34,
          }}
        >
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <ShieldCheck size={13} /> VERIFIED GOOGLE BUSINESS REVIEWS
            </p>
            <h2>
              Trusted {SITE_INFO.ratingValue} ★ Rated Signage Manufacturer
              {cityName ? ` Serving ${cityName}` : ""}
            </h2>
            <p>
              Real verified Google reviews from retail showrooms, hotels,
              jewellers, and commercial brands across Rajasthan &amp; India.
            </p>
          </div>

          <div
            className={cardCls}
            style={{
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            {/* Google Multi-Color G Badge */}
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <svg width="28" height="28" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
              </svg>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", lineHeight: 1 }}>
                    {SITE_INFO.ratingValue}
                  </strong>
                  <span style={{ display: "inline-flex", gap: 2, color: "#f5b832" }} aria-label="4.9 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={14} fill="#f5b832" stroke="#f5b832" />
                    ))}
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: darkSurface ? "var(--ink-light-secondary)" : "var(--ink-muted)", marginTop: 2 }}>
                  Google Rating · Namho Galaxy Signage
                </div>
              </div>
            </div>

            <a
              href={GOOGLE_MAPS_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-sm ${darkSurface ? "btn-gold" : "btn-black"}`}
            >
              View on Google Maps <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* 6 Verified Review Cards */}
        <div className="cards-3">
          {VERIFIED_GOOGLE_REVIEWS.map((r) => (
            <article key={r.author} className={`feature-card ${cardCls}`} style={{ gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "inline-flex", gap: 2, color: "#f5b832" }} aria-label="5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={14} fill="#f5b832" stroke="#f5b832" />
                  ))}
                </span>
                <Quote size={16} style={{ opacity: 0.3 }} />
              </div>

              <p style={{ fontSize: 14, lineHeight: 1.62, margin: "4px 0" }}>
                &ldquo;{r.text}&rdquo;
              </p>

              <div
                className="card-foot"
                style={{
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 2,
                  paddingTop: 12,
                }}
              >
                <span style={{ fontSize: 13.5, color: darkSurface ? "#ffffff" : "var(--ink)" }}>
                  {r.author}
                </span>
                <span style={{ fontSize: 11.5, fontWeight: 600, color: darkSurface ? "#9da4b3" : "var(--ink-muted)" }}>
                  {r.service} · {r.role}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Live Embedded Google Maps Business Profile Card */}
        {showMap && (
          <div
            className={cardCls}
            style={{
              marginTop: 28,
              padding: 18,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
              alignItems: "center",
            }}
          >
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid var(--border-light)", minHeight: 240 }}>
              <iframe
                title="Namho Galaxy Signage Google Maps Location & Reviews"
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="245"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div style={{ padding: "4px 6px", display: "flex", flexDirection: "column", gap: 10 }}>
              <p className="eyebrow" style={{ margin: 0 }}>
                <MapPin size={13} /> GOOGLE VERIFIED HEAD OFFICE &amp; FACTORY
              </p>
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.35rem" }}>
                {SITE_INFO.brandName} — Basni, Jodhpur
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: darkSurface ? "var(--ink-light-secondary)" : "var(--ink-secondary)" }}>
                E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple, Jodhpur, Rajasthan 342005 · Branch in Pali (Naju Plaza) &amp; Mumbai Hub (Kurla).
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
                <a
                  href={GOOGLE_MAPS_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-sm"
                >
                  Read &amp; Write Google Review <ExternalLink size={13} />
                </a>
                <a
                  href={`tel:${SITE_INFO.phonePrimary.replace(/\s+/g, "")}`}
                  className={`btn btn-sm ${darkSurface ? "btn-outline-light" : "btn-outline-dark"}`}
                >
                  Call {SITE_INFO.phonePrimary}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
