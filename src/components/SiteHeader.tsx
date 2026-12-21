"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ShoppingBag,
  Layers,
  Grid2x2,
  MapPin,
  Phone,
  Menu,
  X,
  FileText,
} from "lucide-react";
import { SITE_INFO, withBasePath } from "@/data/site";
import { CMS_UPDATED_EVENT, fetchPublishedCmsData } from "@/lib/cms-live";
import { safeMediaUrl } from "@/lib/security";

interface CustomNavPage {
  slug: string;
  navLabel: string;
}

const BUILTIN_SLUGS = new Set(["home", "products", "materials", "projects", "contact"]);

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [brandName, setBrandName] = useState(SITE_INFO.brandName);
  const [brandLogo, setBrandLogo] = useState(withBasePath(SITE_INFO.logo));
  const [customPages, setCustomPages] = useState<CustomNavPage[]>([]);

  useEffect(() => {
    let active = true;
    const sync = async (force = false) => {
      const data = await fetchPublishedCmsData(force);
      if (!active) return;
      if (!data) {
        setBrandName(SITE_INFO.brandName);
        setBrandLogo(withBasePath(SITE_INFO.logo));
        setCustomPages([]);
        return;
      }
      if (data.brand?.name) setBrandName(data.brand.name);
      if (data.brand?.logo) {
        const cleanLogo = safeMediaUrl(data.brand.logo, withBasePath(SITE_INFO.logo));
        setBrandLogo(cleanLogo);
      }
      if (Array.isArray(data.pages)) {
        const extras = data.pages
          .filter((p) => p.navVisible && !BUILTIN_SLUGS.has(p.slug))
          .map((p) => ({
            slug: p.slug,
            navLabel: p.title || p.slug,
          }));
        setCustomPages(extras);
      }
    };
    sync(false);
    const onUpdated = () => sync(true);
    window.addEventListener(CMS_UPDATED_EVENT, onUpdated);
    window.addEventListener("storage", onUpdated);
    return () => {
      active = false;
      window.removeEventListener(CMS_UPDATED_EVENT, onUpdated);
      window.removeEventListener("storage", onUpdated);
    };
  }, [pathname]);

  const isActive = (href: string) => {
    const clean = pathname.replace(/\/$/, "") || "/";
    const target = href.replace(/\/$/, "") || "/";
    return clean === target;
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-logo" aria-label={`${brandName} Home`}>
          <span className="brand-logo-pill">
            <img
              src={brandLogo}
              alt={`${brandName} — Est. ${SITE_INFO.established}`}
              className="brand-logo-img"
            />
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
          <Link href="/contact/" className="btn btn-black btn-sm">
            <Phone size={13} /> Get Quote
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
          <ShoppingBag size={15} /> All Products &amp; Services (28)
        </Link>
        <Link href="/materials/" onClick={() => setDrawerOpen(false)} className={isActive("/materials") ? "is-active" : ""}>
          <Layers size={15} /> Materials &amp; LED Physics
        </Link>
        <Link href="/projects/" onClick={() => setDrawerOpen(false)} className={isActive("/projects") ? "is-active" : ""}>
          <Grid2x2 size={15} /> Installed Projects
        </Link>
        <Link href="/contact/" onClick={() => setDrawerOpen(false)} className={isActive("/contact") ? "is-active" : ""}>
          <Phone size={15} /> Contact &amp; Branches
        </Link>
        <Link href="/cities/" onClick={() => setDrawerOpen(false)} className={isActive("/cities") ? "is-active" : ""}>
          <MapPin size={15} /> Pan-India Service Areas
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
