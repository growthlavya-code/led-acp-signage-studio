"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { renderSectionMarkup } from "@/lib/engines/cms-renderer";
import { fetchPublishedCmsData } from "@/lib/cms-live";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import { sanitizeCmsHtml, sanitizeTextInput } from "@/lib/security";

export default function DynamicCmsPage() {
  const [html, setHtml] = useState<string | null>(null);
  const [notFoundSlug, setNotFoundSlug] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const params = new URLSearchParams(window.location.search);
      const slug = sanitizeTextInput(params.get("p") || "home", 80)
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "");

      const data = await fetchPublishedCmsData(true);
      if (!active) return;

      const page = data?.pages?.find((p) => p.slug === slug);
      if (!page) {
        setNotFoundSlug(slug || "unknown");
        return;
      }

      const brand = data?.brand || {};
      document.title =
        page.seoTitle || `${page.title} — ${brand.name || "Namho Galaxy Signage"}`;

      const bodySections = (page.sections || [])
        .filter((s) => !s.hidden)
        .map((s) => renderSectionMarkup(s, brand, { editable: false }))
        .join("\n");

      setHtml(sanitizeCmsHtml(bodySections));
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  if (notFoundSlug) {
    return (
      <>
        <SiteHeader />
        <main className="section section-white" style={{ paddingTop: 140, minHeight: "60vh" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h1>Page &ldquo;{notFoundSlug}&rdquo; Not Found</h1>
            <p style={{ color: "var(--ink-secondary)" }}>
              The requested page could not be found. Explore our products or verified All-India city pages below.
            </p>
            <div className="hero-actions" style={{ marginTop: 20 }}>
              <Link href="/products/" className="btn btn-black">Explore 28 Products</Link>
              <Link href="/cities/" className="btn btn-outline-dark">All India Cities</Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  if (!html) {
    return (
      <>
        <SiteHeader />
        <main style={{ padding: "140px 24px", textAlign: "center", fontFamily: "var(--font-sans)", minHeight: "60vh" }}>
          Loading page…
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
