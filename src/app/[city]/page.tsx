import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRIORITY_CITIES, resolveCityProfile } from "@/data/cities";
import { SITE_INFO, SITE_URL, getCurrentYear } from "@/data/site";
import { buildCityKeywords } from "@/lib/seo-keywords";
import CityLandingView from "@/components/CityLandingView";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

// Pre-render all 36 States/UTs + top 370+ major Indian cities & Marwar/Rajasthan tehsils at build time.
// In Node.js SSR mode (namhogalaxysignage.com), all 6,920+ verified Indian states, cities, towns & tehsils
// render live on-demand, while ANY non-existent or misspelled URL strictly returns HTTP 404 via notFound().
export async function generateStaticParams() {
  return PRIORITY_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { city: rawCity } = await params;
  const city = resolveCityProfile(rawCity);
  if (!city) {
    return {
      title: `404 — Location Not Found | ${SITE_INFO.brandName}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const year = getCurrentYear();
  const loc =
    city.state === city.name
      ? city.name
      : city.district && city.district !== city.name
        ? `${city.name} (${city.district} District), ${city.state}`
        : `${city.name}, ${city.state}`;
  const stateLabel = city.state;
  const kw = buildCityKeywords(city.name, stateLabel);
  const canonicalUrl = `${SITE_URL}/${city.slug}/`;
  const kindSuffix =
    city.kind === "tehsil"
      ? " Tehsil"
      : city.kind === "state"
        ? " State"
        : "";
  const title = `Best LED Sign Board Manufacturer in ${city.name}${kindSuffix} (${year}) | ACP Elevation, 3D Acrylic, Neon, Flex & UV Printing`;
  const description = `Top Signage Company & LED Board Manufacturer in ${loc} (${year}): ACP Elevation & Cladding, 3D Acrylic & Stainless Steel Letters, Neon & Glow Sign Boards, P10 LED Display, Flex & UV Printing, LED Name Plates & Shop Front Design in ${stateLabel}. ${city.nearestHub.dispatchDays}.`;

  return {
    title,
    description,
    keywords: kw.allKeywords,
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
