import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Montserrat } from "next/font/google";
import "@/styles/site.css";
import { SITE_INFO, SITE_URL } from "@/data/site";
import { buildOrganizationGraph } from "@/lib/seo-schema";
import { GLOBAL_SEO_KEYWORDS } from "@/lib/seo-keywords";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-loaded",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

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
      "Preview your shop name & logo live in 3D LED & ACP materials. Factory-direct custom signboards, ACP elevations, 3D acrylic letters, Flex & UV printing across 176+ Indian cities.",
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

import { DynamicYearSync } from "@/components/DynamicYear";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgGraph = buildOrganizationGraph();

  return (
    <html
      lang="en-IN"
      className={`${outfit.variable} ${plusJakarta.variable} ${montserrat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgGraph) }}
        />
      </head>
      <body>
        <DynamicYearSync />
        {children}
      </body>
    </html>
  );
}
