"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import { SITE_INFO, buildWhatsAppUrl } from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import SocialLinksBar from "@/components/SocialLinksBar";

import { sanitizeTextInput } from "@/lib/security";
import CmsPublishedPageWrapper from "@/components/CmsPublishedPageWrapper";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [boardType, setBoardType] = useState("ACP LED Sign Board");
  const [size, setSize] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [lastSubmitAt, setLastSubmitAt] = useState(0);
  const [formError, setFormError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Silent honeypot trap for automated spam bots
    if (honeypot.trim().length > 0) return;

    // 10-second submission cooldown against rapid spam abuse
    if (Date.now() - lastSubmitAt < 10_000) {
      setFormError("Please wait a few seconds before sending another quote request.");
      return;
    }

    const cleanName = sanitizeTextInput(name, 100);
    const cleanPhone = sanitizeTextInput(phone, 24);
    const cleanCity = sanitizeTextInput(city, 80);
    const cleanSize = sanitizeTextInput(size, 60);
    const cleanNotes = sanitizeTextInput(notes, 400);

    if (cleanPhone.replace(/\D/g, "").length < 10) {
      setFormError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setLastSubmitAt(Date.now());
    const msg = `Hi Namho Galaxy Signage! Quote Request:
Name/Shop: ${cleanName || "Not specified"}
Phone: ${cleanPhone}
City: ${cleanCity || "Not specified"}
Board Type: ${sanitizeTextInput(boardType, 80)}
Approx Size: ${cleanSize || "Need site measurement"}
Notes: ${cleanNotes || "-"}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <CmsPublishedPageWrapper slug="contact">
      <SiteHeader />
      <main>
        <section className="page-banner">
          <div className="container">
            <p className="eyebrow">CONTACT &amp; BRANCHES</p>
            <h1>Talk Direct to Our Signage Factory</h1>
            <p>
              Jodhpur Head Office, Pali Branch, and Mumbai West India Hub — serving shops, showrooms, hotels, and brands across Rajasthan &amp; India since {SITE_INFO.established}.
            </p>
          </div>
        </section>

        <section className="section section-white">
          <div className="container">
            <div className="contact-grid">
              <div>
                <h2 style={{ fontFamily: "var(--font-display)", marginTop: 0 }}>Our 3 Branches</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {SITE_INFO.branches.map((b) => (
                    <article key={b.id} className="glass-light" style={{ padding: 20 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <MapPin size={16} color="#d99b18" />
                        <strong style={{ fontSize: 16 }}>{b.city} — {b.role}</strong>
                      </div>
                      <p style={{ margin: "0 0 10px", fontSize: 14, color: "var(--ink-secondary)" }}>{b.address}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 13, fontWeight: 600 }}>
                        <a href={`tel:${b.phone.replace(/\s+/g, "")}`} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                          <Phone size={13} /> {b.phone}
                        </a>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--ink-muted)" }}>
                          <Clock size={13} /> {b.hours}
                        </span>
                      </div>
                    </article>
                  ))}

                  <div className="glass-light" style={{ padding: 16, display: "flex", alignItems: "center", gap: 10, fontSize: 13.5 }}>
                    <ShieldCheck size={18} color="#d99b18" />
                    <span>
                      <strong>GST Registered Manufacturer:</strong> {SITE_INFO.gstNumber} · Est. {SITE_INFO.established} · CEO: {SITE_INFO.founder}
                    </span>
                  </div>

                  <div className="glass-light" style={{ padding: 18 }}>
                    <strong style={{ fontSize: 14, display: "block", marginBottom: 4 }}>
                      Follow {SITE_INFO.brandName} on Social Media
                    </strong>
                    <span style={{ fontSize: 12.5, color: "var(--ink-muted)", display: "block" }}>
                      See our latest LED boards, ACP elevations &amp; installation reels
                    </span>
                    <SocialLinksBar variant="light" showLabels />
                  </div>
                </div>
              </div>

              <form className="glass-light" style={{ padding: 28 }} onSubmit={handleSubmit}>
                <h2 style={{ fontFamily: "var(--font-display)", marginTop: 0, marginBottom: 6 }}>Get an Instant WhatsApp Quote</h2>
                <p style={{ marginTop: 0, marginBottom: 20, fontSize: 14, color: "var(--ink-secondary)" }}>
                  Fill your shop details below and we will reply with a custom factory-direct quote and delivery schedule.
                </p>

                {/* Invisible honeypot field for automated spam bots */}
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
                />

                <div style={{ display: "grid", gap: 12 }}>
                  <label style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 700 }}>
                    Your Name / Shop Name
                    <input className="city-finder-input" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Shree Ganesh Jewellers" />
                  </label>
                  <label style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 700 }}>
                    Phone / WhatsApp Number
                    <input className="city-finder-input" type="tel" required maxLength={24} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98XXX XXXXX" />
                  </label>
                  <label style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 700 }}>
                    Your City &amp; State
                    <input className="city-finder-input" required maxLength={80} value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Jodhpur, Pali, Jaipur, Mumbai, Surat..." />
                  </label>
                  <label style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 700 }}>
                    Signboard / Service Type
                    <select className="city-finder-input" value={boardType} onChange={(e) => setBoardType(e.target.value)}>
                      <option>ACP LED Sign Board</option>
                      <option>Commercial Building ACP Elevation &amp; Cladding</option>
                      <option>3D Acrylic LED / Golden Acrylic Letters</option>
                      <option>Stainless Steel 304 Gold / Rose Gold Letters</option>
                      <option>Custom Silicone Neon Sign Board</option>
                      <option>P10 Running / Pixel LED Display Board</option>
                      <option>Glow Sign Board / Digital Sign Board</option>
                      <option>Flex Printing / UV Printing / Shop Front Branding</option>
                      <option>Custom LED Name Plate / Office Reception Logo Board</option>
                    </select>
                  </label>
                  <label style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 700 }}>
                    Approx. Size (Width × Height in ft)
                    <input className="city-finder-input" maxLength={60} value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 12ft × 4ft" />
                  </label>
                  <label style={{ display: "grid", gap: 5, fontSize: 13, fontWeight: 700 }}>
                    Additional Notes
                    <textarea className="city-finder-input" rows={3} maxLength={400} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Any preferred ACP color, logo details, or urgent timeline..." />
                  </label>
                  {formError && (
                    <div role="alert" style={{ fontSize: 13, fontWeight: 700, color: "#dc2626" }}>
                      {formError}
                    </div>
                  )}
                  <button type="submit" className="btn btn-whatsapp" style={{ width: "100%", marginTop: 4 }}>
                    Send Quote Request on WhatsApp ({SITE_INFO.phonePrimary})
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <GoogleReviewsSection showMap darkSurface />
      </main>
      <SiteFooter />
      <WhatsAppFab message="Hi Namho Galaxy Signage, I want to book a site measurement and quote!" />
    </CmsPublishedPageWrapper>
  );
}
