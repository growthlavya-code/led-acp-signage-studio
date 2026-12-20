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
  const title = `LED & ACP Sign Board Maker in ${city.name} (${year} Rates) | 3D Acrylic, SS Gold, Neon & Pixel LED`;
  const description = `Complete LED & ACP Sign Board manufacturer in ${loc} (${year} Price List): ACP Elevations, 3D Acrylic Letters (₹85/sq.in), SS 304 Gold (₹135/sq.in), Neon Boards, Pixel & Running LED Displays, Glow & Flange Signs, Safety Signage & Unipoles. ${city.nearestHub.dispatchDays}.`;

  return {
    title,
    description,
    keywords: [
      `LED sign board in ${city.name}`,
      `ACP sign board maker in ${city.name}`,
      `ACP elevation contractor ${city.name}`,
      `3D acrylic letters ${city.name}`,
      `SS 304 gold backlit letters ${city.name}`,
      `neon sign board ${city.name}`,
      `pixel LED display screen ${city.name}`,
      `running scrolling LED board ${city.name}`,
      `glow sign board ${city.name}`,
      `lollipop flange sign ${city.name}`,
      `fire safety signs ${city.name}`,
      `unipole hoarding advertising ${city.name}`,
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
