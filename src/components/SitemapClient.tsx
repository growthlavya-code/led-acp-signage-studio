"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Globe,
  ShoppingBag,
  MapPin,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  FileCode2,
  Building2,
  AlertCircle,
} from "lucide-react";
import { ALL_INDIA_CITIES, STATES_COUNT } from "@/data/cities";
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
    title: "All-India Verified Cities, Towns & Tehsils Directory",
    desc: `Browse dedicated local signage & printing pages across all ${STATES_COUNT} Indian states & union territories (${ALL_INDIA_CITIES.length.toLocaleString("en-IN")} verified locations).`,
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
    desc: "Complete search-engine XML sitemap covering all verified core, state, city, town & tehsil canonical URLs.",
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
    desc: "Complete All-India state, city & service dataset for generative search platforms.",
  },
];

const INITIAL_SHOW_PER_STATE = 20;

export default function SitemapClient() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [lookupInput, setLookupInput] = useState("");
  const [expandedStates, setExpandedStates] = useState<Record<string, boolean>>({});

  const statePages = useMemo(
    () =>
      ALL_INDIA_CITIES.filter((c) => c.kind === "state").sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    []
  );

  const cityTownTehsilPages = useMemo(
    () => ALL_INDIA_CITIES.filter((c) => c.kind !== "state"),
    []
  );

  const lookupSlug = lookupInput
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const verifiedLookupMatch = useMemo(() => {
    if (!lookupSlug) return null;
    const exact = ALL_INDIA_CITIES.find(
      (c) => c.slug === lookupSlug || c.name.toLowerCase() === lookupInput.trim().toLowerCase()
    );
    return exact || null;
  }, [lookupSlug, lookupInput]);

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

  const locationsByState = useMemo(() => {
    const map = new Map<string, typeof cityTownTehsilPages>();
    for (const c of cityTownTehsilPages) {
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.state.toLowerCase().includes(q) &&
        !(c.district && c.district.toLowerCase().includes(q)) &&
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
        items: list,
      }));
  }, [cityTownTehsilPages, q]);

  const handleOpenVerifiedLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifiedLookupMatch) return;
    router.push(`/${verifiedLookupMatch.slug}/`);
  };

  return (
    <>
      {/* WHITE SECTION: SEARCH + STRICT VERIFIED LOCATION VERIFIER */}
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
                <Search size={15} color="#d99b18" /> Search Entire Sitemap ({(CORE_PAGES.length + 1 + ALL_INDIA_CITIES.length).toLocaleString("en-IN")} Verified Pages &amp; {FULL_PRODUCTS_CATALOG.length} Products)
              </label>
              <input
                id="sitemap-search"
                type="text"
                className="city-finder-input"
                style={{ width: "100%" }}
                placeholder="Type any page, product, state, city, town, or tehsil (e.g. Osian, Sojat, Pali, Gujarat)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <form
              className="glass-light"
              style={{ padding: 22 }}
              onSubmit={handleOpenVerifiedLocation}
            >
              <label
                htmlFor="verified-city-input"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 10,
                }}
              >
                <ShieldCheck size={15} color="#d99b18" /> Verified State / City / Town / Tehsil URL Checker
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <input
                  id="verified-city-input"
                  type="text"
                  className="city-finder-input"
                  style={{ flex: "1 1 190px" }}
                  placeholder="Enter exact Indian city/town/tehsil (e.g. Osian, Balesar, Sumerpur)..."
                  value={lookupInput}
                  onChange={(e) => setLookupInput(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn btn-black btn-sm"
                  disabled={!verifiedLookupMatch}
                >
                  Open Verified Page <ArrowRight size={13} />
                </button>
              </div>
              <div style={{ fontSize: 12, marginTop: 8 }}>
                {!lookupInput.trim() ? (
                  <span style={{ color: "var(--ink-muted)" }}>
                    Only verified Indian states, cities, towns &amp; tehsils resolve — wrong spellings return HTTP 404.
                  </span>
                ) : verifiedLookupMatch ? (
                  <span style={{ color: "#15803d", fontWeight: 700 }}>
                    ✓ Verified {verifiedLookupMatch.kind.toUpperCase()} ({verifiedLookupMatch.name}, {verifiedLookupMatch.state}) →{" "}
                    <code>
                      {SITE_URL}/{verifiedLookupMatch.slug}/
                    </code>
                  </span>
                ) : (
                  <span style={{ color: "#dc2626", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <AlertCircle size={13} /> Not found in verified India list — /{lookupSlug || "..."}/ will return HTTP 404.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SOFT SECTION: 1. PRIMARY PAGES + TECHNICAL SEO/AEO FEEDS */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <Globe size={13} /> PRIMARY WEBSITE PAGES &amp; TECHNICAL FEEDS
            </p>
            <h2>Core Pages &amp; Search Engine Index Files</h2>
          </div>

          <div className="cards-3">
            {filteredCore.map((page) => (
              <article key={page.href} className="feature-card glass-light">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: "#9e6c08",
                      background: "rgba(217, 155, 24, 0.14)",
                      padding: "4px 10px",
                      borderRadius: 999,
                    }}
                  >
                    {page.badge}
                  </span>
                  <code style={{ fontSize: 12, color: "var(--ink-muted)" }}>{page.href}</code>
                </div>
                <h3 style={{ marginTop: 10 }}>{page.title}</h3>
                <p>{page.desc}</p>
                <div className="card-foot" style={{ marginTop: "auto" }}>
                  <Link href={page.href} style={{ color: "#9e6c08", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}>
                    Open Page <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <FileCode2 size={18} color="#d99b18" /> Machine-Readable XML, Robots &amp; AI Search Feeds
            </h3>
            <div className="steps-4">
              {TECHNICAL_FEEDS.map((feed) => (
                <a
                  key={feed.href}
                  href={withBasePath(feed.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="feature-card glass-light"
                  style={{ display: "flex", flexDirection: "column", gap: 6 }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 14 }}>{feed.title}</strong>
                    <ExternalLink size={14} color="#d99b18" />
                  </div>
                  <p style={{ margin: 0, fontSize: 13 }}>{feed.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHITE SECTION: 2. ALL 28 PRODUCTS & SERVICES (DEEP-LINKED) */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <ShoppingBag size={13} /> COMPLETE PRODUCTS &amp; SERVICES INDEX ({FULL_PRODUCTS_CATALOG.length})
            </p>
            <h2>All 28 Signage, ACP Elevation &amp; Printing Solutions</h2>
            <p>
              Click any product or service below to jump directly to its specifications and WhatsApp quote card.
            </p>
          </div>

          <div className="cards-2" style={{ alignItems: "start" }}>
            {filteredProductsByCategory.map((group) => (
              <article key={group.category} className="feature-card glass-light">
                <h3
                  style={{
                    marginTop: 0,
                    marginBottom: 12,
                    paddingBottom: 10,
                    borderBottom: "1px solid var(--border-light)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{group.category}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#9e6c08" }}>
                    {group.items.length} {group.items.length === 1 ? "Item" : "Items"}
                  </span>
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 9 }}>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/products/#${item.id}`}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 10,
                          fontSize: 13.5,
                          fontWeight: 600,
                          color: "var(--ink)",
                        }}
                      >
                        <span>{item.name}</span>
                        <span style={{ fontSize: 11.5, color: "#9e6c08", flexShrink: 0 }}>
                          View →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLACK SECTION: 3. ALL 36 VERIFIED STATE & UT PAGES */}
      <section className="section section-black">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <Building2 size={13} /> VERIFIED STATE &amp; UT LANDING PAGES ({filteredStatePages.length})
            </p>
            <h2>All 36 Official Indian States &amp; Union Territories</h2>
            <p>
              Verified state-wide SEO, AEO &amp; GEO landing pages with live Google Maps coverage and local town/tehsil directories.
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

      {/* SOFT SECTION: 4. ALL 6,880+ VERIFIED CITIES, TOWNS & TEHSILS BY STATE */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              <MapPin size={13} /> VERIFIED CITIES, TOWNS &amp; TEHSILS ({cityTownTehsilPages.length.toLocaleString("en-IN")} OFFICIAL LOCATIONS)
            </p>
            <h2>City, Town &amp; Tehsil-Wise Pages Grouped by State</h2>
            <p>
              Every verified Indian city, town, and tehsil below has its own localized SEO page with live Google Map, 50+ keywords, all 28 products &amp; services, and instant WhatsApp quote links. Invalid or misspelled URLs strictly return HTTP 404.
            </p>
          </div>

          <div className="cards-2" style={{ alignItems: "start" }}>
            {locationsByState.map((group) => {
              const isExpanded = Boolean(q) || Boolean(expandedStates[group.state]);
              const visible = isExpanded
                ? group.items
                : group.items.slice(0, INITIAL_SHOW_PER_STATE);
              const remaining = group.items.length - visible.length;

              return (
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
                      {group.items.length.toLocaleString("en-IN")} Cities / Towns / Tehsils
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 10 }}>
                    {visible.map((c) => (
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
                              : c.kind === "tehsil"
                                ? "rgba(17, 19, 24, 0.08)"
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
                  {remaining > 0 && (
                    <div style={{ marginTop: 12 }}>
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={() =>
                          setExpandedStates((prev) => ({ ...prev, [group.state]: true }))
                        }
                      >
                        + Show {remaining.toLocaleString("en-IN")} more towns &amp; tehsils in {group.state}
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
