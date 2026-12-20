import type { Metadata } from "next";
import "@/styles/site.css";
import { SITE_INFO, SITE_URL } from "@/data/site";
import { buildOrganizationGraph } from "@/lib/seo-schema";
import { GLOBAL_SEO_KEYWORDS } from "@/lib/seo-keywords";
import { DynamicYearSync } from "@/components/DynamicYear";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_INFO.brandName} — Best LED & ACP Sign Board Manufacturer, ACP Elevation & Signage Company in Jodhpur, Pali, Rajasthan & India`,
    template: `%s | ${SITE_INFO.brandName}`,
  },
  description:
    "Namho Galaxy Signage (Est. 2009 · 4.9★ Google Rated · Jodhpur, Pali, Mumbai & Pan-India) — Leading LED Sign Board Manufacturer, ACP Elevation & Cladding Contractor, 3D Acrylic & Stainless Steel Letter Maker, Neon & Glow Sign Boards, P10 Pixel LED Displays, Flex, UV & Digital Printing, LED Name Plates & Shop Front Branding.",
  keywords: GLOBAL_SEO_KEYWORDS,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_INFO.brandName,
    title: `${SITE_INFO.brandName} — 3D LED & ACP Sign Board Manufacturer (All India)`,
    description:
      "Factory-direct custom LED signboards, commercial ACP elevations, 3D acrylic & SS 304 letters, P10 LED displays, Flex & UV printing across 220+ Indian cities & states.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "geo.region": "IN-RJ",
    "geo.placename": "Jodhpur, Rajasthan, India",
    "geo.position": "26.2389;73.0243",
    ICBM: "26.2389, 73.0243",
  },
};

import { safeJsonLd } from "@/lib/security";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgGraph = buildOrganizationGraph();

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(orgGraph) }}
        />
      </head>
      <body>
        <DynamicYearSync />
        {children}
      </body>
    </html>
  );
}
