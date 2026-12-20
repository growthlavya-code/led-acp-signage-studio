"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Search, AlertCircle } from "lucide-react";
import { ALL_INDIA_CITIES, STATES_COUNT, getStatesSummary } from "@/data/cities";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";

const INITIAL_PER_STATE = 24;

export default function CitiesDirectoryPage() {
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedKind, setSelectedKind] = useState<"all" | "state" | "city" | "tehsil" | "town">("all");
  const [expandedStates, setExpandedStates] = useState<Record<string, boolean>>({});

  const states = useMemo(() => getStatesSummary(), []);

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return states
      .map(({ state, stateSlug, cities }) => ({
        state,
        stateSlug,
        cities: cities.filter((c) => {
          const regionOk = selectedRegion === "All" || c.region === selectedRegion;
          const kindOk = selectedKind === "all" || c.kind === selectedKind;
          const queryOk =
            !q ||
            c.name.toLowerCase().includes(q) ||
            c.state.toLowerCase().includes(q) ||
            (c.district && c.district.toLowerCase().includes(q)) ||
            c.slug.includes(q);
          return regionOk && kindOk && queryOk;
        }),
      }))
      .filter((g) => g.cities.length > 0);
  }, [states, query, selectedRegion, selectedKind]);

  const totalMatches = useMemo(
    () => filteredStates.reduce((acc, g) => acc + g.cities.length, 0),
    [filteredStates]
  );

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-banner">
          <div className="container">
            <p className="eyebrow">
              VERIFIED PAN-INDIA COVERAGE · {STATES_COUNT} STATES &amp; UTs · {ALL_INDIA_CITIES.length.toLocaleString("en-IN")} LOCATIONS
            </p>
            <h1>All-India Verified States, Cities, Towns &amp; Tehsils</h1>
            <p>
              Search and open official service pages for every verified Indian State, Union Territory, City, Town, and Tehsil — with live Google Maps coverage, weather-engineered signage specs, and direct factory delivery.
            </p>
          </div>
        </section>

        <section className="section section-white" style={{ paddingTop: 48 }}>
          <div className="container">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ position: "relative", flex: "1 1 280px", maxWidth: 440 }}>
                <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--ink-muted)" }} />
                <input
                  type="text"
                  className="city-finder-input"
                  style={{ width: "100%", paddingLeft: 40 }}
                  placeholder={`Search ${ALL_INDIA_CITIES.length.toLocaleString("en-IN")} verified cities, towns, tehsils or states...`}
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

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {(
                  [
                    ["all", "All Types"],
                    ["state", "States & UTs (36)"],
                    ["city", "Major Cities"],
                    ["tehsil", "Tehsils"],
                    ["town", "Towns"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={`btn btn-sm ${selectedKind === val ? "btn-gold" : "btn-outline-dark"}`}
                    onClick={() => setSelectedKind(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-muted)" }}>
                Showing {totalMatches.toLocaleString("en-IN")} verified location{totalMatches === 1 ? "" : "s"}
              </span>
            </div>

            {filteredStates.map(({ state, stateSlug, cities }) => {
              const isSearching = query.trim().length > 0;
              const isExpanded = isSearching || Boolean(expandedStates[state]);
              const visible = isExpanded ? cities : cities.slice(0, INITIAL_PER_STATE);
              const remaining = cities.length - visible.length;

              return (
                <div key={state} className="state-group-card glass-light">
                  <h3>
                    <Link href={`/${stateSlug}/`} prefetch={false} style={{ color: "inherit" }}>
                      {state}
                    </Link>
                    <span className="state-count-badge">
                      {cities.length.toLocaleString("en-IN")} {cities.length === 1 ? "Location" : "Locations"}
                    </span>
                  </h3>
                  <div className="city-pill-grid">
                    {visible.map((c) => (
                      <Link key={c.slug} href={`/${c.slug}/`} prefetch={false} className="city-pill">
                        <MapPin size={12} color="#d99b18" /> {c.name}
                        {c.kind === "tehsil" ? " · Tehsil" : c.kind === "state" ? " · State" : ""}
                      </Link>
                    ))}
                  </div>
                  {remaining > 0 && (
                    <div style={{ marginTop: 14 }}>
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={() =>
                          setExpandedStates((prev) => ({ ...prev, [state]: true }))
                        }
                      >
                        + Show all {cities.length.toLocaleString("en-IN")} cities, towns &amp; tehsils in {state}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredStates.length === 0 && (
              <div className="glass-light" style={{ padding: 32, textAlign: "center" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#dc2626", fontWeight: 800, marginBottom: 8 }}>
                  <AlertCircle size={18} /> Location Not Found (404 Protected)
                </div>
                <p style={{ margin: "0 auto 14px", maxWidth: "56ch", color: "var(--ink-secondary)" }}>
                  No verified Indian state, city, town, or tehsil matches <strong>&ldquo;{query}&rdquo;</strong>. Please check the spelling — non-existent or misspelled location URLs return HTTP 404.
                </p>
                <button
                  type="button"
                  className="btn btn-black btn-sm"
                  onClick={() => {
                    setQuery("");
                    setSelectedRegion("All");
                    setSelectedKind("all");
                  }}
                >
                  Reset Search Filters
                </button>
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
