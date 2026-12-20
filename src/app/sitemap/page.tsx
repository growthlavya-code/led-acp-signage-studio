import type { Metadata } from "next";
import { Globe, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { ALL_INDIA_CITIES } from "@/data/cities";
import { FULL_PRODUCTS_CATALOG } from "@/data/products";
import { SITE_INFO, SITE_URL, getCurrentYear, withBasePath } from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import SitemapClient from "@/components/SitemapClient";
import { DynamicYear } from "@/components/DynamicYear";
import { safeJsonLd } from "@/lib/security";

export async function generateMetadata(): Promise<Metadata> {
  const year = getCurrentYear();
  return {
    title: `Complete Website Sitemap (${year}) — All Pages, 28 Products, States & 192+ Indian Cities`,
    description: `Explore the complete sitemap of ${SITE_INFO.brandName} (${year}): all core pages, 28 LED/ACP/3D Letter/Printing products, 28 state-wide SEO pages, 192+ Indian city landing pages, XML sitemap, and dynamic city pages.`,
    alternates: {
      canonical: `${SITE_URL}/sitemap/`,
    },
  };
}

export default function SitemapPage() {
  const totalUrls = 7 + ALL_INDIA_CITIES.length;
  const stateCount = ALL_INDIA_CITIES.filter((c) => c.name === c.state).length;
  const cityCount = ALL_INDIA_CITIES.length - stateCount;

  const sitemapSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/sitemap/#webpage`,
    url: `${SITE_URL}/sitemap/`,
    name: `Complete Website Sitemap — ${SITE_INFO.brandName}`,
    description: `Full HTML directory of all ${totalUrls} static and dynamic URLs of ${SITE_INFO.brandName} across India.`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(sitemapSchema) }}
      />

      <SiteHeader />

      <main>
        <section className="page-banner">
          <div className="container">
            <p className="eyebrow">
              <Globe size={13} /> COMPLETE SITE ARCHITECTURE · <DynamicYear />
            </p>
            <h1>Full Website Sitemap (Static &amp; Dynamic Pages)</h1>
            <p style={{ maxWidth: "68ch" }}>
              Browse every page on <strong>{SITE_INFO.brandName}</strong> — all{" "}
              <strong>7 core pages</strong>,{" "}
              <strong>{FULL_PRODUCTS_CATALOG.length} signage &amp; printing products</strong>,{" "}
              <strong>{stateCount} state-wide SEO pages</strong>,{" "}
              <strong>{cityCount} pre-rendered Indian city pages</strong>, plus unlimited{" "}
              <strong>dynamic <code>/&lt;any-city&gt;/</code></strong> landing pages across India.
            </p>

            <div className="hero-actions" style={{ justifyContent: "flex-start", marginTop: 22 }}>
              <a
                href={withBasePath("/sitemap.xml")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Open XML Sitemap (/sitemap.xml)
              </a>
              <a
                href={withBasePath("/llms.txt")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                View AI Index (/llms.txt)
              </a>
            </div>

            <div className="city-hero-meta">
              <span className="city-meta-pill">
                <Sparkles size={14} color="#f5b832" /> {totalUrls} Indexed Canonical URLs
              </span>
              <span className="city-meta-pill">
                <MapPin size={14} color="#f5b832" /> {stateCount} States · {cityCount} Pre-Built Cities + Any-City Dynamic
              </span>
              <span className="city-meta-pill">
                <ShieldCheck size={14} color="#f5b832" /> Auto-Updated <DynamicYear /> SEO / AEO / GEO
              </span>
            </div>
          </div>
        </section>

        <SitemapClient />
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
