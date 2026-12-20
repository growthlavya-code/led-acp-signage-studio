"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, ArrowRight } from "lucide-react";
import { normalizeCitySlug } from "@/data/cities";

const QUICK_CITIES = [
  { slug: "jodhpur", name: "Jodhpur" },
  { slug: "pali", name: "Pali" },
  { slug: "jaipur", name: "Jaipur" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "delhi", name: "Delhi" },
  { slug: "bengaluru", name: "Bengaluru" },
  { slug: "ahmedabad", name: "Ahmedabad" },
  { slug: "surat", name: "Surat" },
  { slug: "pune", name: "Pune" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "indore", name: "Indore" },
  { slug: "udaipur", name: "Udaipur" },
];

export default function CityQuickFinder({ compact = false }: { compact?: boolean }) {
  const [cityInput, setCityInput] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = normalizeCitySlug(cityInput);
    if (!slug) return;
    router.push(`/${slug}/`);
  };

  return (
    <div className="city-finder-card glass-light">
      <div>
        <p className="eyebrow">
          <MapPin size={13} /> PAN-INDIA CITY LANDING PAGES
        </p>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: compact ? "1.45rem" : "1.8rem", margin: "0 0 8px", letterSpacing: "-0.02em" }}>
          Check LED &amp; ACP Signboard Rates in Any Indian City
        </h3>
        <p style={{ margin: "0 0 16px", color: "var(--ink-secondary)", fontSize: 14.5 }}>
          Type <strong>any city or town in India</strong> (e.g. Jaipur, Bikaner, Surat, Kochi, Ratlam, Sumerpur) to open its dedicated local pricing, delivery timeline, and weather-spec page at <code>/your-city</code>.
        </p>
        <form className="city-finder-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="city-finder-input"
            placeholder="Enter any Indian city (e.g. Udaipur, Surat, Noida...)"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            aria-label="Enter any Indian city name"
          />
          <button type="submit" className="btn btn-black">
            Open City Page <ArrowRight size={15} />
          </button>
        </form>
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-muted)", marginBottom: 10 }}>
          Popular City Pages
        </div>
        <div className="city-pill-grid">
          {QUICK_CITIES.map((c) => (
            <Link key={c.slug} href={`/${c.slug}/`} prefetch={false} className="city-pill">
              <MapPin size={12} /> {c.name}
            </Link>
          ))}
          <Link href="/cities/" className="city-pill" style={{ background: "var(--black)", color: "#fff", borderColor: "var(--black)" }}>
            View All 175+ Cities →
          </Link>
        </div>
      </div>
    </div>
  );
}
