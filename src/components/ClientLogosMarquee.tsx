"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { CLIENT_LOGOS, withBasePath } from "@/data/site";

export default function ClientLogosMarquee() {
  const row1 = CLIENT_LOGOS.slice(0, 17);
  const row2 = CLIENT_LOGOS.slice(17);

  return (
    <section
      className="section section-white client-marquee-section"
      aria-label="Our Esteemed Clients and Brands"
    >
      <div className="container">
        <div className="section-head" style={{ textAlign: "center", marginInline: "auto", marginBottom: 30 }}>
          <p className="eyebrow" style={{ justifyContent: "center" }}>
            <Sparkles size={13} /> TRUSTED BY INDIA&apos;S LEADING BRANDS
          </p>
          <h2>Trusted by 33+ Banks, Corporates &amp; Retail Chains</h2>
          <p style={{ marginInline: "auto" }}>
            Proud signage, ACP elevation &amp; branding partner for national banks, retail showrooms, hospitals, fuel stations, and franchise networks across India.
          </p>
        </div>
      </div>

      {/* Row 1: Smooth Leftward Infinite Auto-Slide */}
      <div className="logo-marquee-viewport">
        <div className="logo-marquee-track logo-marquee-left">
          {[...row1, ...row1].map((client, idx) => (
            <div key={`r1-${client.slug}-${idx}`} className="client-logo-card" title={client.name}>
              <img
                src={withBasePath(client.src)}
                alt={`${client.name} — Client of Namho Galaxy Signage`}
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Smooth Rightward Infinite Auto-Slide */}
      <div className="logo-marquee-viewport" style={{ marginTop: 14 }}>
        <div className="logo-marquee-track logo-marquee-right">
          {[...row2, ...row2].map((client, idx) => (
            <div key={`r2-${client.slug}-${idx}`} className="client-logo-card" title={client.name}>
              <img
                src={withBasePath(client.src)}
                alt={`${client.name} — Client of Namho Galaxy Signage`}
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
