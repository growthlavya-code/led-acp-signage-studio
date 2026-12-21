"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  attachCmsLiveInteractions,
  CMS_UPDATED_EVENT,
  fetchPublishedCmsData,
  type PublishedCmsData,
} from "@/lib/cms-live";
import { renderSectionMarkup } from "@/lib/engines/cms-renderer";
import { sanitizeCmsHtml } from "@/lib/security";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import ClientLogosMarquee from "@/components/ClientLogosMarquee";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";

interface CmsPublishedPageWrapperProps {
  slug: string;
  children: React.ReactNode;
}

/**
 * Wraps public Next.js pages (Home, Materials, Projects, Contact).
 * - If no CMS publish snapshot exists yet: renders the default Next.js page (`children`).
 * - Once the admin clicks "Save & Publish" in /admin-cms/: automatically renders the
 *   live published CMS sections, replaced photos, duplicated sections, and updated brand copy!
 */
export default function CmsPublishedPageWrapper({
  slug,
  children,
}: CmsPublishedPageWrapperProps) {
  const [cmsData, setCmsData] = useState<PublishedCmsData | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let active = true;
    const load = async (force = false) => {
      const data = await fetchPublishedCmsData(force);
      if (active) setCmsData(data);
    };
    load(false);

    const onUpdated = () => load(true);
    window.addEventListener(CMS_UPDATED_EVENT, onUpdated);
    window.addEventListener("storage", onUpdated);
    return () => {
      active = false;
      window.removeEventListener(CMS_UPDATED_EVENT, onUpdated);
      window.removeEventListener("storage", onUpdated);
    };
  }, [slug]);

  const page = cmsData?.pages?.find((p) => p.slug === slug);

  useEffect(() => {
    if (page?.seoTitle) {
      document.title = page.seoTitle;
    }
  }, [page?.seoTitle]);

  useEffect(() => {
    if (!cmsData || !page) return;
    return attachCmsLiveInteractions(mainRef.current, cmsData.brand);
  }, [cmsData, page]);

  if (!cmsData || !page) {
    return <>{children}</>;
  }

  const visibleSections = (page.sections || []).filter((s) => !s.hidden);
  const heroOrTopSections =
    slug === "home" ? visibleSections.slice(0, 2) : visibleSections;
  const remainingSections =
    slug === "home" ? visibleSections.slice(2) : [];

  const renderHtml = (secs: typeof visibleSections) =>
    sanitizeCmsHtml(
      secs
        .map((s) => renderSectionMarkup(s, cmsData.brand || {}, { editable: false }))
        .join("\n")
    );

  return (
    <>
      <SiteHeader />
      <main ref={mainRef}>
        <div
          dangerouslySetInnerHTML={{ __html: renderHtml(heroOrTopSections) }}
        />
        {slug === "home" && <ClientLogosMarquee />}
        {remainingSections.length > 0 && (
          <div
            dangerouslySetInnerHTML={{ __html: renderHtml(remainingSections) }}
          />
        )}
        {slug === "home" && <GoogleReviewsSection showMap darkSurface />}
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
