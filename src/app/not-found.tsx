"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BASE_PATH } from "@/data/site";
import { resolveCityProfile, type ResolvedCityProfile } from "@/data/cities";
import CityLandingView from "@/components/CityLandingView";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CityQuickFinder from "@/components/CityQuickFinder";

/**
 * Zero-404 Dynamic Any-City Fallback:
 * On static hosts (like GitHub Pages), 165+ Indian cities are pre-rendered as static HTML.
 * If a visitor opens ANY unlisted Indian city/town directly via /<city-name> (e.g. /sumerpur, /mount-abu, /falna),
 * GitHub Pages serves 404.html which hydrates this component and renders a full, tailored CityLandingView live!
 */
export default function NotFound() {
  const [dynamicCity, setDynamicCity] = useState<ResolvedCityProfile | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      let path = window.location.pathname || "/";
      if (BASE_PATH && path.startsWith(BASE_PATH)) {
        path = path.slice(BASE_PATH.length) || "/";
      }
      const segments = path.split("/").filter(Boolean);
      if (segments.length === 1) {
        const resolved = resolveCityProfile(segments[0]);
        if (resolved) {
          setDynamicCity(resolved);
        }
      }
    } finally {
      setChecked(true);
    }
  }, []);

  if (dynamicCity) {
    return <CityLandingView city={dynamicCity} isDynamicFallback />;
  }

  if (!checked) {
    return (
      <div style={{ minHeight: "60vh", display: "grid", placeItems: "center", fontFamily: "var(--font-sans)" }}>
        Loading city signboard guide…
      </div>
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="section section-white" style={{ paddingTop: 140, minHeight: "70vh" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <p className="eyebrow">NAMHO GALAXY SIGNAGE · ALL INDIA</p>
            <h1 style={{ fontFamily: "var(--font-display)", margin: "0 0 10px" }}>
              Find Your City&apos;s LED &amp; ACP Signboard Page
            </h1>
            <p style={{ color: "var(--ink-secondary)", maxWidth: "56ch", margin: "0 auto 20px" }}>
              Type any city or town in India below to view local pricing, delivery timelines, and preview your shop name in 3D.
            </p>
            <div className="hero-actions">
              <Link href="/" className="btn btn-black">Back to Homepage</Link>
              <Link href="/studio/" className="btn btn-gold">Open 3D Studio</Link>
              <Link href="/cities/" className="btn btn-outline-dark">Browse All 165+ Cities</Link>
            </div>
          </div>
          <CityQuickFinder />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
