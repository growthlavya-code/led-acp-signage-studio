import React from "react";
import Link from "next/link";
import { SITE_INFO, buildWhatsAppUrl } from "@/data/site";
import { DynamicYear } from "./DynamicYear";

const TOP_FOOTER_CITIES = [
  { slug: "jodhpur", name: "Jodhpur" },
  { slug: "pali", name: "Pali" },
  { slug: "jaipur", name: "Jaipur" },
  { slug: "udaipur", name: "Udaipur" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "delhi", name: "Delhi" },
  { slug: "bengaluru", name: "Bengaluru" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "ahmedabad", name: "Ahmedabad" },
  { slug: "surat", name: "Surat" },
  { slug: "pune", name: "Pune" },
  { slug: "chennai", name: "Chennai" },
  { slug: "kolkata", name: "Kolkata" },
  { slug: "indore", name: "Indore" },
  { slug: "lucknow", name: "Lucknow" },
  { slug: "chandigarh", name: "Chandigarh" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" className="brand" style={{ marginBottom: 12 }}>
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              <span className="brand-text">
                <span className="brand-logo" style={{ color: "#fff" }}>
                  {SITE_INFO.brandName}
                </span>
                <span className="brand-sub" style={{ color: "#9da4b3" }}>
                  {SITE_INFO.tagline}
                </span>
              </span>
            </Link>
            <p style={{ margin: "10px 0 8px", fontSize: 13.5, lineHeight: 1.6 }}>
              Manufacturer &amp; pan-India supplier of 3D LED Sign Boards, 4mm PVDF ACP Elevations, Cast Acrylic Channel Letters, SS 304 Gold Letters &amp; Silicone Neon Signage.
            </p>
            <p style={{ margin: 0, fontSize: 12.5, color: "#9da4b3" }}>
              GSTIN: {SITE_INFO.gstNumber} · Est. {SITE_INFO.established}
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products/">All Products &amp; Rates (22)</Link></li>
              <li><Link href="/studio/">3D Live Signboard Studio</Link></li>
              <li><Link href="/materials/">Materials &amp; LED Physics</Link></li>
              <li><Link href="/projects/">Installed Projects</Link></li>
              <li><Link href="/cities/">All India Cities (176+)</Link></li>
              <li><Link href="/cms/">Visual CMS Editor</Link></li>
              <li><Link href="/contact/">Contact &amp; Quote</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Major Cities Served</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 10px", fontSize: 13 }}>
              {TOP_FOOTER_CITIES.map((c) => (
                <Link key={c.slug} href={`/${c.slug}/`} prefetch={false} style={{ color: "#cfd5e1" }}>
                  {c.name}
                </Link>
              ))}
              <Link href="/cities/" style={{ color: "#f5b832", fontWeight: 700 }}>
                + All India Cities →
              </Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Branches &amp; Direct Line</h4>
            <ul>
              <li>
                <a href={`tel:${SITE_INFO.phonePrimary.replace(/\s+/g, "")}`}>
                  {SITE_INFO.phonePrimary} (Primary / WhatsApp)
                </a>
              </li>
              <li>
                <a href={`tel:${SITE_INFO.phoneSecondary.replace(/\s+/g, "")}`}>
                  {SITE_INFO.phoneSecondary} (Office)
                </a>
              </li>
              <li style={{ fontSize: 12.5, color: "#9da4b3", lineHeight: 1.5 }}>
                <strong style={{ color: "#fff" }}>Jodhpur HQ:</strong> E-408, Rameshwar Nagar, Basni 1st Phase, Jodhpur 342005
              </li>
              <li style={{ fontSize: 12.5, color: "#9da4b3", lineHeight: 1.5 }}>
                <strong style={{ color: "#fff" }}>Pali:</strong> Naju Plaza, Opp. New Bus Stand, Pali 306401
              </li>
              <li style={{ fontSize: 12.5, color: "#9da4b3", lineHeight: 1.5 }}>
                <strong style={{ color: "#fff" }}>Mumbai:</strong> Samhita Complex, A K Road, Kurla, Mumbai 400072
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl("Hi Namho Galaxy Signage, I want a quote for a custom LED & ACP signboard.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#25d366", fontWeight: 700 }}
                >
                  Chat on WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© <DynamicYear /> {SITE_INFO.brandName}. All Rights Reserved.</span>
          <span>Jodhpur · Pali · Mumbai · Pan-India Delivery</span>
        </div>
      </div>
    </footer>
  );
}
