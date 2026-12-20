"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CMSStore } from "@/lib/engines/cms-data";
import {
  renderHeaderHTML,
  renderSectionMarkup,
  renderFooterHTML,
} from "@/lib/engines/cms-renderer";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";

import { sanitizeCmsHtml, sanitizeTextInput } from "@/lib/security";

export default function DynamicCmsPage() {
  const [html, setHtml] = useState<string | null>(null);
  const [notFoundSlug, setNotFoundSlug] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = sanitizeTextInput(params.get("p") || "home", 80)
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "");
    const store = new CMSStore();
    const page = store.data.pages.find((p: { slug: string }) => p.slug === slug);
    if (!page) {
      setNotFoundSlug(slug || "unknown");
      return;
    }
    const brand = store.data.brand || {};
    document.title = page.metaTitle || `${page.title} — ${brand.name || "Namho Galaxy Signage"}`;
    const bodySections = (page.sections || [])
      .filter((s: { hidden?: boolean }) => !s.hidden)
      .map((s: unknown) => renderSectionMarkup(s, brand, { editable: false }))
      .join("\n");
    const full = [
      renderHeaderHTML(store.data, page.slug),
      `<main>${bodySections}</main>`,
      renderFooterHTML(store.data),
    ].join("\n");
    setHtml(sanitizeCmsHtml(full));
  }, []);

  if (notFoundSlug) {
    return (
      <>
        <SiteHeader />
        <main className="section section-white" style={{ paddingTop: 140, minHeight: "60vh" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h1>Page &ldquo;{notFoundSlug}&rdquo; Not Found</h1>
            <p style={{ color: "var(--ink-secondary)" }}>
              The requested page could not be found. Explore our products or All-India city pages below.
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
      <div style={{ padding: 60, textAlign: "center", fontFamily: "var(--font-sans)" }}>
        Loading page…
      </div>
    );
  }

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <WhatsAppFab />
    </>
  );
}
