"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Globe,
  ShoppingBag,
  MapPin,
  Sparkles,
  ExternalLink,
  ArrowRight,
  FileCode2,
  Building2,
} from "lucide-react";
import { ALL_INDIA_CITIES, normalizeCitySlug } from "@/data/cities";
import { FULL_PRODUCTS_CATALOG, PRODUCT_CATEGORIES } from "@/data/products";
import { SITE_URL, withBasePath } from "@/data/site";

const CORE_PAGES = [
  {
    href: "/",
    title: "Home — Namho Galaxy Signage",
    desc: "Main landing page with video hero, 33+ client logos marquee, 5-layer LED & ACP anatomy, featured systems, and verified Google reviews.",
    badge: "CORE",
  },
  {
    href: "/products/",
    title: `All ${FULL_PRODUCTS_CATALOG.length} Products & Services`,
    desc: "Complete searchable catalogue covering LED & ACP Boards, 3D Acrylic & Golden Letters, SS 304, Neon, P10 LED Displays, Flex & UV Printing, and LED Name Plates.",
    badge: "CATALOGUE",
  },
  {
    href: "/materials/",
    title: "Materials & LED Lighting Physics",
    desc: "Technical showcase of 4mm PVDF ACP sheets, cast acrylic, SS 304 titanium steel, silicone neon, IP67 LEDs, and interactive lighting physics diagram.",
    badge: "SPECS",
  },
  {
    href: "/projects/",
    title: "Installed Projects Portfolio",
    desc: "Real showroom, jewellery, cafe, clinic, and commercial building signage installations across Jodhpur, Pali, Mumbai & pan-India.",
    badge: "PORTFOLIO",
  },
  {
    href: "/cities/",
    title: "All-India Cities Service Directory",
    desc: "Browse dedicated local signage & printing pages across all 28 Indian states and 8 union territories.",
    badge: "PAN-INDIA",
  },
  {
    href: "/contact/",
    title: "Contact, Branches & Google Reviews",
    desc: "Jodhpur Head Office, Pali Branch, Mumbai Hub, WhatsApp quote form, and live embedded Google Maps business profile.",
    badge: "CONTACT",
  },
];

const TECHNICAL_FEEDS = [
  {
    href: "/sitemap.xml",
    title: "XML Sitemap (/sitemap.xml)",
    desc: "Complete search-engine XML sitemap covering all core, state, and city canonical URLs.",
  },
  {
    href: "/robots.txt",
    title: "Robots Directives (/robots.txt)",
    desc: "Crawler rules for Googlebot, Bingbot, GPTBot, PerplexityBot, and ClaudeBot.",
  },
  {
    href: "/llms.txt",
    title: "AI Summary Index (/llms.txt)",
    desc: "Structured business, service, and capability index for AI answer engines (GEO / AEO).",
  },
  {
    href: "/llms-full.txt",
    title: "Full AI Directory (/llms-full.txt)",
    desc: "Complete All-India city and service dataset for generative search platforms.",
  },
];

export default function SitemapClient() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [customCity, setCustomCity] = useState("");

  const statePages = useMemo(
    () =>
      ALL_INDIA_CITIES.filter((c) => c.name === c.state).sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    []
  );

  const cityPages = useMemo(
    () => ALL_INDIA_CITIES.filter((c) => c.name !== c.state),
    []
  );

  const q = query.trim().toLowerCase();

  const filteredCore = useMemo(
    () =>
      CORE_PAGES.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.href.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredProductsByCategory = useMemo(() => {
    return PRODUCT_CATEGORIES.map((cat) => ({
      category: cat,
      items: FULL_PRODUCTS_CATALOG.filter(
        (item) =>
          item.category === cat &&
          (!q ||
            item.name.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q))
      ),
    })).filter((g) => g.items.length > 0);
  }, [q]);

  const filteredStatePages = useMemo(
    () =>
      statePages.filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.slug.toLowerCase().includes(q)
      ),
    [statePages, q]
  );

  const citiesByState = useMemo(() => {
    const map = new Map<string, typeof cityPages>();
    for (const c of cityPages) {
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.state.toLowerCase().includes(q) &&
        !c.slug.toLowerCase().includes(q)
      ) {
        continue;
      }
      const list = map.get(c.state) || [];
      list.push(c);
      map.set(c.state, list);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => {
        if (a === "Rajasthan") return -1;
        if (b === "Rajasthan") return 1;
        if (a === "Maharashtra") return -1;
        if (b === "Maharashtra") return 1;
        return a.localeCompare(b);
      })
      .map(([state, list]) => ({
        state,
        cities: list.sort((a, b) => a.name.localeCompare(b.name)),
      }));
  }, [cityPages, q]);

  const previewSlug = normalizeCitySlug(customCity);

  const handleOpenDynamicCity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewSlug) return;
    router.push(`/${previewSlug}/`);
  };

  return (
    <>
      {/* WHITE SECTION: SEARCH + DYNAMIC ANY-CITY PAGE GENERATOR */}
      <section className="section section-white" style={{ paddingBottom: 48 }}>
        <div className="container">
          <div className="cards-2" style={{ alignItems: "stretch" }}>
            <div className="glass-light" style={{ padding: 22 }}>
              <label
                htmlFor="sitemap-search"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 10,
                }}
              >
                <Search size={15} color="#d99b18" /> Search Entire Sitemap ({CORE_PAGES.length + 1 + ALL_INDIA_CITIES.length} Pages &amp; {FULL_PRODUCTS_CATALOG.length} Products)
              </label>
              <input
                id="sitemap-search"
                type="text"
                className="city-finder-input"
                style={{ width: "100%" }}
                placeholder="Type any page, product, state, or city (e.g. Pali, Flex Printing, Gujarat)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <form
              className="glass-light"
              style={{ padding: 22 }}
              onSubmit={handleOpenDynamicCity}
            >
              <label
                htmlFor="dynamic-city-input"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 10,
                }}
              >
                <Sparkles size={15} color="#d99b18" /> Test Any-City Dynamic Landing Page (All India)
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <input
                  id="dynamic-city-input"
                  type="text"
                  className="city-finder-input"
                  style={{ flex: "1 1 190px" }}
                  placeholder="Enter any Indian town/city (e.g. Pushkar, Desuri)..."
                  value={customCity}
                  onChange={(e) => setCustomCity(e.target.value)}
                />
                <button type="submit" className="btn btn-black btn-sm" disabled={!previewSlug}>
                  Open Page <ArrowRight size={13} />
                </button>
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 8 }}>
                Dynamic URL:{" "}
                <code style={{ fontWeight: 700, color: "#9e6c08" }}>
                  {SITE_URL}/{previewSlug || "<your-city>"}/
                </code>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SOFT SECTION: 1. CORE STATIC PAGES & XML/AI FEEDS */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <Globe size={13} /> CORE WEBSITE PAGES
            </p>
            <h2>Primary Pages &amp; Search Engine Feeds</h2>
          </div>

          {filteredCore.length > 0 && (
            <div className="cards-3" style={{ marginBottom: 28 }}>
              {filteredCore.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="feature-card glass-light"
                  style={{ textDecoration: "none" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: "#9e6c08",
                      }}
                    >
                      {page.badge}
                    </span>
                    <code style={{ fontSize: 12, color: "var(--ink-muted)" }}>{page.href}</code>
                  </div>
                  <h3>{page.title}</h3>
                  <p>{page.desc}</p>
                  <div className="card-foot">
                    <span style={{ color: "#9e6c08" }}>Visit Page →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="cards-2">
            {TECHNICAL_FEEDS.map((feed) => (
              <a
                key={feed.href}
                href={withBasePath(feed.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="trust-card glass-light"
                style={{ textDecoration: "none", justifyContent: "space-between" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span className="icon-box-badge" aria-hidden="true">
                    <FileCode2 size={18} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15, color: "var(--ink)" }}>
                      {feed.title}
                    </div>
                    <div className="trust-label">{feed.desc}</div>
                  </div>
                </div>
                <ExternalLink size={15} color="#9e6c08" style={{ flexShrink: 0 }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* WHITE SECTION: 2. ALL 28 PRODUCTS & SERVICES DIRECTORY */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <ShoppingBag size={13} /> PRODUCTS &amp; SERVICES INDEX ({FULL_PRODUCTS_CATALOG.length})
            </p>
            <h2>All 28 Signage, ACP Elevation &amp; Printing Products</h2>
            <p>
              Click any product below to jump directly to its specifications, photo, and quote section.
            </p>
          </div>

          <div className="cards-2" style={{ alignItems: "start" }}>
            {filteredProductsByCategory.map((group) => (
              <article key={group.category} className="feature-card glass-light">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ margin: 0 }}>{group.category}</h3>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#9e6c08" }}>
                    {group.items.length} items
                  </span>
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    margin: "8px 0 0",
                    padding: 0,
                    display: "grid",
                    gap: 8,
                  }}
                >
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/products/#${item.id}`}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 10,
                          padding: "8px 11px",
                          borderRadius: 9,
                          background: "rgba(17, 19, 24, 0.035)",
                          fontSize: 13.5,
                          fontWeight: 600,
                          color: "var(--ink)",
                        }}
                      >
                        <span>{item.name}</span>
                        <ArrowRight size={13} color="#d99b18" style={{ flexShrink: 0 }} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLACK SECTION: 3. DEDICATED STATE-WIDE SEO PAGES */}
      <section className="section section-black">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <Building2 size={13} /> STATE-WIDE DYNAMIC LANDING PAGES ({filteredStatePages.length})
            </p>
            <h2>Dedicated State-Level Signage Manufacturer Pages</h2>
            <p>
              State-wide SEO, AEO &amp; GEO landing pages optimized for regional search queries across India.
            </p>
          </div>

          <div className="city-pill-grid">
            {filteredStatePages.map((st) => (
              <Link
                key={st.slug}
                href={`/${st.slug}/`}
                prefetch={false}
                className="city-pill"
              >
                <MapPin size={12} color="#f5b832" /> Signage Manufacturer in {st.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SOFT SECTION: 4. ALL 192+ CITY LANDING PAGES GROUPED BY STATE */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <MapPin size={13} /> ALL-INDIA CITY LANDING PAGES ({cityPages.length} PRE-RENDERED + UNLIMITED DYNAMIC)
            </p>
            <h2>City-Wise LED Board &amp; ACP Elevation Pages by State</h2>
            <p>
              Every city page below includes localized 50+ SEO/AEO/GEO keywords, all 28 products &amp; services, climate specs, Google reviews, and instant WhatsApp quote links.
            </p>
          </div>

          <div className="cards-2" style={{ alignItems: "start" }}>
            {citiesByState.map((group) => (
              <article key={group.state} className="feature-card glass-light">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid var(--border-light)",
                    paddingBottom: 10,
                  }}
                >
                  <h3 style={{ margin: 0 }}>{group.state}</h3>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#9e6c08" }}>
                    {group.cities.length} {group.cities.length === 1 ? "City" : "Cities"}
                  </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 10 }}>
                  {group.cities.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/${c.slug}/`}
                      prefetch={false}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "5px 11px",
                        borderRadius: 999,
                        fontSize: 12.5,
                        fontWeight: 600,
                        background:
                          c.tier === "hub"
                            ? "rgba(217, 155, 24, 0.16)"
                            : "rgba(17, 19, 24, 0.045)",
                        border:
                          c.tier === "hub"
                            ? "1px solid rgba(217, 155, 24, 0.45)"
                            : "1px solid var(--border-light)",
                        color: "var(--ink)",
                      }}
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
