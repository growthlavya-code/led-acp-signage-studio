import { SITE_INFO, SITE_URL, SOCIAL_LINKS } from "@/data/site";
import { FULL_PRODUCTS_CATALOG } from "@/data/products";
import { buildCityKeywords } from "@/lib/seo-keywords";
import { VERIFIED_GOOGLE_REVIEWS } from "@/components/GoogleReviewsSection";
import type { ResolvedCityProfile } from "@/data/cities";

export function buildOrganizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_INFO.brandName,
        url: SITE_URL,
        logo: `${SITE_URL}${SITE_INFO.logoBlack}`,
        image: `${SITE_URL}${SITE_INFO.logoBlack}`,
        sameAs: SOCIAL_LINKS.map((s) => s.url),
        telephone: SITE_INFO.phonePrimary,
        email: SITE_INFO.email,
        foundingDate: String(SITE_INFO.established),
        taxID: SITE_INFO.gstNumber,
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        founder: {
          "@type": "Person",
          name: SITE_INFO.founder,
        },
        knowsAbout: [
          "LED Sign Board Manufacturing",
          "ACP Elevation & ACP Cladding",
          "3D Acrylic Letters & Golden Acrylic Letters",
          "Stainless Steel 304 LED Letters",
          "Custom Silicone Neon Sign Boards",
          "Glow Sign Boards & Shop Front Design",
          "P10 Running LED Display Boards & Pixel LED Screens",
          "Flex Printing, UV Printing & Digital Printing",
          "LED Name Plates & Office Reception Logo Boards",
          "Outdoor Advertising & Signage Fabrication",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "E-408, Rameshwar Nagar, Basni 1st Phase, Near Dev Narayan Temple",
          addressLocality: "Jodhpur",
          addressRegion: "Rajasthan",
          postalCode: "342005",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.2389,
          longitude: 73.0243,
        },
        department: SITE_INFO.branches.map((b) => ({
          "@type": "LocalBusiness",
          name: `${SITE_INFO.brandName} — ${b.city}`,
          telephone: b.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: b.address,
            addressLocality: b.city,
            addressRegion: b.state,
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: b.lat,
            longitude: b.lng,
          },
        })),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: SITE_INFO.ratingValue,
          reviewCount: SITE_INFO.reviewCount,
          bestRating: "5",
        },
        review: VERIFIED_GOOGLE_REVIEWS.map((rev) => ({
          "@type": "Review",
          author: { "@type": "Person", name: rev.author },
          reviewRating: {
            "@type": "Rating",
            ratingValue: String(rev.rating),
            bestRating: "5",
          },
          reviewBody: rev.text,
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_INFO.brandName,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/**
 * Full SEO + AEO + GEO JSON-LD @graph for every /[city] page:
 * - WebPage with SpeakableSpecification (Voice Search / AEO)
 * - BreadcrumbList (Rich Snippets)
 * - Service + GeoCoordinates + AreaServed + 50+ localized keywords (Local SEO / GEO)
 * - Complete 28-item OfferCatalog with explicit INR Prices (AEO / AI Shopping & Citations)
 * - FAQPage (People Also Ask + AI Overviews)
 * - HowTo (Step-by-step ordering in that city)
 */
export function buildCityJsonLd(city: ResolvedCityProfile) {
  const pageUrl = `${SITE_URL}/${city.slug}/`;
  const loc =
    city.state === "India" ? city.name : `${city.name}, ${city.state}`;
  const stateLabel = city.state === "India" ? "India" : city.state;
  const kw = buildCityKeywords(city.name, stateLabel);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Best LED Sign Board Manufacturer in ${city.name} | Signage Company in ${stateLabel} — ${SITE_INFO.brandName}`,
        description: city.quickAnswer,
        keywords: kw.allKeywords.join(", "),
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${pageUrl}#service` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".city-hero-h1", ".faq-list"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "All India Cities",
            item: `${SITE_URL}/cities/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `LED Sign Board Manufacturer in ${city.name}`,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `Best LED Sign Board Manufacturer, ACP Elevation, 3D Acrylic Letters, Flex & UV Printing in ${loc}`,
        serviceType: kw.coreLocal.slice(0, 15).join(", "),
        provider: {
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/#organization`,
          name: SITE_INFO.brandName,
          telephone: SITE_INFO.phonePrimary,
          taxID: SITE_INFO.gstNumber,
        },
        areaServed: [
          {
            "@type": "City",
            name: city.name,
            containedInPlace: {
              "@type": "State",
              name: stateLabel,
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: city.lat,
              longitude: city.lng,
            },
          },
          {
            "@type": "State",
            name: stateLabel,
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `All ${FULL_PRODUCTS_CATALOG.length} Signage Products & Services in ${loc}`,
          itemListElement: FULL_PRODUCTS_CATALOG.map((p) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: `${p.name} in ${city.name}`,
              category: p.category,
              description: p.description,
              brand: {
                "@type": "Brand",
                name: SITE_INFO.brandName,
              },
            },
            availability: "https://schema.org/InStock",
            areaServed: loc,
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Complete ${city.name} LED & ACP Signage Guide — Quick Overview`,
            acceptedAnswer: {
              "@type": "Answer",
              text: city.quickAnswer,
            },
          },
          ...city.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#howto`,
        name: `How to Order a Custom LED & ACP Sign Board in ${city.name}`,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Share Shop Specs & Logo",
            text: `Share your ${city.name} shop name, facade dimensions, logo, and preferred ACP sheet & 3D letter materials on WhatsApp.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Get Design Mockup & Custom Quote",
            text: `Receive a tailored design mockup and custom factory quotation on WhatsApp (${SITE_INFO.phonePrimary}).`,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "CNC Fabrication & IP67 LED Testing",
            text: `Our factory CNC-cuts 4mm PVDF ACP, bends 3D letters, wires waterproof IP67 LEDs, and runs a 24-hour burn-in test.`,
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: `Delivery & Installation in ${city.name}`,
            text: `${city.nearestHub.dispatchDays} via ${city.nearestHub.name} with 3–5 years warranty.`,
          },
        ],
      },
    ],
  };
}
