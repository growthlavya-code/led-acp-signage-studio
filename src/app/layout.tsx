import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Montserrat } from "next/font/google";
import "@/styles/site.css";
import { SITE_INFO, SITE_URL } from "@/data/site";
import { buildOrganizationGraph } from "@/lib/seo-schema";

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
    default: `${SITE_INFO.brandName} — 3D LED & ACP Sign Board Manufacturer All India (Est. 2009)`,
    template: `%s | ${SITE_INFO.brandName}`,
  },
  description:
    "Namho Galaxy Signage (Est. 2009, Jodhpur · Pali · Mumbai) manufactures custom 3D LED Sign Boards, 4mm PVDF ACP Elevations, Acrylic Channel Letters, SS 304 Gold Letters & Neon Boards across India. Preview your shop name & logo live in 3D!",
  keywords: [
    "Namho Galaxy Signage",
    "LED Sign Board Maker India",
    "ACP Sign Board Manufacturer",
    "3D LED Acrylic Letters",
    "SS 304 Gold Backlit Letters",
    "LED Sign Board Jodhpur",
    "LED Sign Board Mumbai",
    "LED Sign Board Pali",
    "Neon Sign Board India",
    "3D Signboard Preview Online",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_INFO.brandName,
    title: `${SITE_INFO.brandName} — 3D LED & ACP Sign Board Manufacturer (All India)`,
    description:
      "Preview your shop name & logo live in 3D LED & ACP materials. Factory-direct pricing starting ₹550/sq.ft with delivery across 165+ Indian cities.",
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
      <body>{children}</body>
    </html>
  );
}
