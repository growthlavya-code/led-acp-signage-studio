"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Search } from "lucide-react";
import { ALL_INDIA_CITIES, getStatesSummary } from "@/data/cities";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import CityQuickFinder from "@/components/CityQuickFinder";

export default function CitiesDirectoryPage() {
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");

  const states = useMemo(() => getStatesSummary(), []);

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return states
      .map(({ state, cities }) => ({
        state,
        cities: cities.filter((c) => {
          const regionOk = selectedRegion === "All" || c.region === selectedRegion;
          const queryOk =
            !q ||
            c.name.toLowerCase().includes(q) ||
            c.state.toLowerCase().includes(q) ||
            c.slug.includes(q);
          return regionOk && queryOk;
        }),
      }))
      .filter((g) => g.cities.length > 0);
  }, [states, query, selectedRegion]);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-banner">
          <div className="container">
            <p className="eyebrow">PAN-INDIA COVERAGE · 28 STATES &amp; 8 UTs</p>
            <h1>All India City-Wise LED &amp; ACP Signboard Pages</h1>
            <p>
              Every city below has a dedicated SEO, AEO &amp; GEO optimized landing page with local rate cards, dispatch timelines, and weather-engineered signage specs. Don&apos;t see your town? Type any Indian town below to open its instant page at <code>/your-city</code>!
            </p>
          </div>
        </section>

        <section className="section section-soft" style={{ paddingBottom: 40 }}>
          <div className="container">
            <CityQuickFinder />
          </div>
        </section>

        <section className="section section-white" style={{ paddingTop: 40 }}>
          <div className="container">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div style={{ position: "relative", flex: "1 1 280px", maxWidth: 420 }}>
                <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--ink-muted)" }} />
                <input
                  type="text"
                  className="city-finder-input"
                  style={{ width: "100%", paddingLeft: 40 }}
                  placeholder={`Filter ${ALL_INDIA_CITIES.length}+ cities or states...`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["All", "West", "North", "South", "Central", "East", "Northeast"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`btn btn-sm ${selectedRegion === r ? "btn-black" : "btn-outline-dark"}`}
                    onClick={() => setSelectedRegion(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {filteredStates.map(({ state, cities }) => (
              <div key={state} className="state-group-card glass-light">
                <h3>
                  <span>{state}</span>
                  <span className="state-count-badge">{cities.length} {cities.length === 1 ? "City" : "Cities"}</span>
                </h3>
                <div className="city-pill-grid">
                  {cities.map((c) => (
                    <Link key={c.slug} href={`/${c.slug}/`} prefetch={false} className="city-pill">
                      <MapPin size={12} color="#d99b18" /> {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {filteredStates.length === 0 && (
              <div className="glass-light" style={{ padding: 28, textAlign: "center" }}>
                <p style={{ margin: "0 0 12px" }}>
                  No pre-listed match for <strong>&ldquo;{query}&rdquo;</strong> — good news! You can still open a dedicated page for it right now:
                </p>
                <Link
                  href={`/${query.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")}/`}
                  className="btn btn-gold"
                >
                  Open /{query.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")} Landing Page →
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab message="Hi Namho Galaxy Signage, I want an LED & ACP signboard delivered to my city in India!" />
    </>
  );
}
