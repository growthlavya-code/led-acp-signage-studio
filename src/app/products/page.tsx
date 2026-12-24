import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Sparkles, Truck } from "lucide-react";
import { FULL_PRODUCTS_CATALOG } from "@/data/products";
import {
  SITE_INFO,
  SITE_URL,
  buildWhatsAppUrl,
  getCurrentYear,
} from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import ProductsCatalogClient from "@/components/ProductsCatalogClient";
import CmsPublishedPageWrapper from "@/components/CmsPublishedPageWrapper";
import { DynamicYear } from "@/components/DynamicYear";
import { safeJsonLd } from "@/lib/security";

export async function generateMetadata(): Promise<Metadata> {
  const year = getCurrentYear();
  return {
    title: `Products & Services (${year}) — LED Sign Boards, ACP Elevation, 3D Acrylic, SS Gold, Neon, P10 LED, Flex & UV Printing`,
    description: `Explore all ${FULL_PRODUCTS_CATALOG.length} verified signage & printing solutions from ${SITE_INFO.brandName} (Est. 2009): ACP LED Boards, Commercial ACP Elevation & Cladding, 3D Acrylic & Golden Letters, Stainless Steel 304 Letters, Neon & Glow Boards, P10 Running LED Displays, Flex & UV Printing, LED Name Plates & Outdoor Signage.`,
    alternates: {
      canonical: `${SITE_URL}/products/`,
    },
    openGraph: {
      title: `Namho Galaxy Signage — Complete Product & Service Catalogue (${year})`,
      description: `Compare ${FULL_PRODUCTS_CATALOG.length} LED, ACP, 3D Acrylic, SS 304, Neon, P10 LED & Flex/UV Printing solutions direct from factory with pan-India delivery.`,
      url: `${SITE_URL}/products/`,
      type: "website",
      locale: "en_IN",
    },
  };
}

export default function ProductsPage() {
  const year = getCurrentYear();
  const productGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/products/#webpage`,
        url: `${SITE_URL}/products/`,
        name: `Namho Galaxy Signage Products & Services (${year})`,
        description: `Complete verified product & service catalogue of ${SITE_INFO.brandName} across LED sign boards, 4mm ACP elevations, 3D acrylic letters, SS 304 gold letters, neon signs, P10 pixel LED screens, and flex/UV printing.`,
      },
      {
        "@type": "ItemList",
        name: `Namho Galaxy Signage Products (${year})`,
        numberOfItems: FULL_PRODUCTS_CATALOG.length,
        itemListElement: FULL_PRODUCTS_CATALOG.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: p.name,
            category: p.category,
            description: p.description,
            brand: {
              "@type": "Brand",
              name: SITE_INFO.brandName,
            },
            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              seller: {
                "@type": "Organization",
                name: SITE_INFO.brandName,
              },
            },
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(productGraph) }}
      />

      <CmsPublishedPageWrapper slug="products">
        <SiteHeader />

        <main>
          <section className="page-banner">
            <div className="container">
              <p className="eyebrow">
                <Sparkles size={13} /> NAMHO GALAXY SIGNAGE · <DynamicYear />{" "}
                PRODUCT CATALOGUE
              </p>
              <h1>
                All Signage Products &amp; Services (<DynamicYear />)
              </h1>
              <p style={{ maxWidth: "66ch" }}>
                Browse all <strong>{FULL_PRODUCTS_CATALOG.length} verified signage &amp; printing solutions</strong>{" "}
                manufactured by <strong>{SITE_INFO.brandName}</strong> — from 4mm
                PVDF ACP LED boards, building ACP elevations, and 3D Acrylic / SS
                304 Gold letters to Neon signs, P10 Pixel LED display screens,
                Flex &amp; UV printing, LED name plates, and outdoor media.
              </p>

              <div
                className="hero-actions"
                style={{ justifyContent: "flex-start", marginTop: 22 }}
              >
                <a
                  href={buildWhatsAppUrl(
                    `Hi Namho Galaxy Signage, please share your product brochure & custom quote for my shop.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  Request Custom Quote on WhatsApp
                </a>
                <Link href="/contact/" className="btn btn-outline-light">
                  Contact Our Factory
                </Link>
              </div>

              <div className="city-hero-meta">
                <span className="city-meta-pill">
                  <ShieldCheck size={14} color="#f5b832" /> Est. 2009 · GST{" "}
                  {SITE_INFO.gstNumber}
                </span>
                <span className="city-meta-pill">
                  <Truck size={14} color="#f5b832" /> 3–5 Days Dispatch · Pan-India
                </span>
                <span className="city-meta-pill">
                  <Sparkles size={14} color="#f5b832" />{" "}
                  {FULL_PRODUCTS_CATALOG.length} Verified Products · Custom Factory
                  Quotes
                </span>
              </div>
            </div>
          </section>

          <ProductsCatalogClient />
        </main>

        <SiteFooter />
        <WhatsAppFab message="Hi Namho Galaxy Signage, I saw your Products Catalogue and want a quote for my shop signboard!" />
      </CmsPublishedPageWrapper>
    </>
  );
}
