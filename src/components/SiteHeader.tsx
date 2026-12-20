"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box,
  Home,
  ShoppingBag,
  Layers,
  Grid2x2,
  MapPin,
  Phone,
  Sliders,
  Menu,
  X,
  FileText,
} from "lucide-react";
import { SITE_INFO } from "@/data/site";

interface CustomNavPage {
  slug: string;
  navLabel: string;
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [brandName, setBrandName] = useState(SITE_INFO.brandName);
  const [tagline, setTagline] = useState(SITE_INFO.tagline);
  const [customPages, setCustomPages] = useState<CustomNavPage[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("namho_galaxy_cms_v1");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed?.brand?.name) setBrandName(parsed.brand.name);
      if (parsed?.brand?.tagline) setTagline(parsed.brand.tagline);
      if (Array.isArray(parsed?.pages)) {
        const extras = parsed.pages
          .filter((p: { isCustom?: boolean; showInNav?: boolean }) => p.isCustom && p.showInNav)
          .map((p: { slug: string; navLabel?: string; title?: string }) => ({
            slug: p.slug,
            navLabel: p.navLabel || p.title || p.slug,
          }));
        setCustomPages(extras);
      }
    } catch {
      // ignore localStorage read errors
    }
  }, [pathname]);

  const isActive = (href: string) => {
    const clean = pathname.replace(/\/$/, "") || "/";
    const target = href.replace(/\/$/, "") || "/";
    return clean === target;
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label={`${brandName} Home`}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-logo">{brandName}</span>
            <span className="brand-sub">{tagline}</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/" className={isActive("/") ? "is-active" : ""}>
            <Home size={14} /> Home
          </Link>
          <Link href="/products/" className={isActive("/products") ? "is-active" : ""}>
            <ShoppingBag size={14} /> Products
          </Link>
          <Link href="/materials/" className={isActive("/materials") ? "is-active" : ""}>
            <Layers size={14} /> Materials
          </Link>
          <Link href="/projects/" className={isActive("/projects") ? "is-active" : ""}>
            <Grid2x2 size={14} /> Projects
          </Link>
          <Link href="/cities/" className={isActive("/cities") ? "is-active" : ""}>
            <MapPin size={14} /> All India
          </Link>
          <Link href="/contact/" className={isActive("/contact") ? "is-active" : ""}>
            <Phone size={14} /> Contact
          </Link>
          {customPages.map((cp) => (
            <Link key={cp.slug} href={`/page/?p=${encodeURIComponent(cp.slug)}`}>
              <FileText size={14} /> {cp.navLabel}
            </Link>
          ))}
        </nav>

        <div className="nav-cta-group">
          <Link href="/cms/" className="btn btn-outline-dark btn-sm" title="Open Shopify + Elementor Visual CMS">
            <Sliders size={14} /> Edit CMS
          </Link>
          <Link href="/studio/" id="nav-open-studio" className="btn btn-black btn-sm">
            <Box size={14} /> 3D Studio
          </Link>
          <button
            type="button"
            className="nav-menu-btn"
            aria-label="Toggle Menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="mobile-nav-drawer" hidden={!drawerOpen}>
        <Link href="/" onClick={() => setDrawerOpen(false)} className={isActive("/") ? "is-active" : ""}>
          <Home size={15} /> Home
        </Link>
        <Link href="/products/" onClick={() => setDrawerOpen(false)} className={isActive("/products") ? "is-active" : ""}>
          <ShoppingBag size={15} /> All Products &amp; Rates (22)
        </Link>
        <Link href="/materials/" onClick={() => setDrawerOpen(false)} className={isActive("/materials") ? "is-active" : ""}>
          <Layers size={15} /> Materials &amp; LED Physics
        </Link>
        <Link href="/projects/" onClick={() => setDrawerOpen(false)} className={isActive("/projects") ? "is-active" : ""}>
          <Grid2x2 size={15} /> Installed Projects
        </Link>
        <Link href="/cities/" onClick={() => setDrawerOpen(false)} className={isActive("/cities") ? "is-active" : ""}>
          <MapPin size={15} /> All India Cities (176+)
        </Link>
        <Link href="/contact/" onClick={() => setDrawerOpen(false)} className={isActive("/contact") ? "is-active" : ""}>
          <Phone size={15} /> Contact &amp; Branches
        </Link>
        <Link href="/studio/" onClick={() => setDrawerOpen(false)} className={isActive("/studio") ? "is-active" : ""}>
          <Box size={15} /> 3D Live Signboard Studio
        </Link>
        <Link href="/cms/" onClick={() => setDrawerOpen(false)} className={isActive("/cms") ? "is-active" : ""}>
          <Sliders size={15} /> Visual CMS Editor
        </Link>
        {customPages.map((cp) => (
          <Link key={cp.slug} href={`/page/?p=${encodeURIComponent(cp.slug)}`} onClick={() => setDrawerOpen(false)}>
            <FileText size={15} /> {cp.navLabel}
          </Link>
        ))}
      </div>
    </header>
  );
}
