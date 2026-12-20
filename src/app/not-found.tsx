import Link from "next/link";
import { MapPin, SearchX, Home, Layers, Globe } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import { ALL_INDIA_CITIES, STATES_COUNT } from "@/data/cities";

export default function NotFoundPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-banner" style={{ paddingBottom: 60 }}>
          <div className="container" style={{ textAlign: "center" }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                background: "rgba(245, 184, 50, 0.14)",
                border: "1px solid rgba(245, 184, 50, 0.35)",
                color: "#f5b832",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 18,
              }}
            >
              <SearchX size={30} />
            </div>
            <p className="eyebrow" style={{ justifyContent: "center" }}>
              HTTP 404 · PAGE OR LOCATION NOT FOUND
            </p>
            <h1 style={{ marginBottom: 14 }}>
              404 — Invalid URL or Misspelled Location
            </h1>
            <p style={{ maxWidth: "60ch", margin: "0 auto 26px" }}>
              The page, city, town, tehsil, or state URL you entered does not
              exist or may have a spelling mistake. We only serve verified
              Indian states, cities, towns, and tehsils ({ALL_INDIA_CITIES.length.toLocaleString("en-IN")}+ official locations across {STATES_COUNT} States &amp; UTs).
            </p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <Link href="/" className="btn btn-gold">
                <Home size={15} /> Go to Homepage
              </Link>
              <Link href="/cities/" className="btn btn-outline-light">
                <MapPin size={15} /> Search Verified Cities &amp; Tehsils
              </Link>
              <Link href="/products/" className="btn btn-outline-light">
                <Layers size={15} /> All 28 Products
              </Link>
              <Link href="/sitemap/" className="btn btn-outline-light">
                <Globe size={15} /> Full Sitemap
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab message="Hi Namho Galaxy Signage, I am looking for LED & ACP signboard services in my city!" />
    </>
  );
}
