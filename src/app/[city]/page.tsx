import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_INDIA_CITIES, resolveCityProfile } from "@/data/cities";
import { SITE_INFO, SITE_URL, getCurrentYear } from "@/data/site";
import CityLandingView from "@/components/CityLandingView";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

// Pre-render all 176+ Indian cities across all 28 States & 8 Union Territories at build time.
// In standard Next.js SSR mode (Vercel / Node), any other /<city> also renders live on-demand.
export async function generateStaticParams() {
  return ALL_INDIA_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { city: rawCity } = await params;
  const city = resolveCityProfile(rawCity);
  if (!city) {
    return {
      title: `City Not Found | ${SITE_INFO.brandName}`,
    };
  }

  const year = getCurrentYear();
  const loc =
    city.state === "India" ? city.name : `${city.name}, ${city.state}`;
  const canonicalUrl = `${SITE_URL}/${city.slug}/`;
  const title = `LED & ACP Sign Board Maker in ${city.name} (${year} Rates) | 3D Acrylic, SS Gold & Neon`;
  const description = `Best LED & ACP Sign Board manufacturer in ${loc} (${year} Price List). Factory rates from ₹550/sq.ft, 3D Acrylic letters ₹85/sq.in, SS 304 Gold ₹135/sq.in, IP67 waterproof LEDs & 3–5 yr warranty. ${city.nearestHub.dispatchDays}.`;

  return {
    title,
    description,
    keywords: [
      `LED sign board in ${city.name}`,
      `ACP sign board maker in ${city.name}`,
      `3D acrylic letters ${city.name}`,
      `sign board manufacturer ${loc}`,
      `neon sign board ${city.name}`,
      `shop name board price ${city.name}`,
      `SS gold letters ${city.name}`,
      `Namho Galaxy Signage ${city.name}`,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_INFO.brandName,
      title: `${title} — ${SITE_INFO.brandName}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    other: {
      "geo.region": city.stateCode,
      "geo.placename": loc,
      "geo.position": `${city.lat};${city.lng}`,
      ICBM: `${city.lat}, ${city.lng}`,
    },
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { city: rawCity } = await params;
  const city = resolveCityProfile(rawCity);
  if (!city) {
    notFound();
  }
  return <CityLandingView city={city} />;
}
