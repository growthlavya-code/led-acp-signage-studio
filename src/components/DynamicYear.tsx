"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function DynamicYear() {
  const [year, setYear] = useState<number>(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}

export function DynamicExperience({ since = 2009 }: { since?: number }) {
  const [years, setYears] = useState<number>(() =>
    Math.max(1, new Date().getFullYear() - since)
  );

  useEffect(() => {
    setYears(Math.max(1, new Date().getFullYear() - since));
  }, [since]);

  return <span suppressHydrationWarning>{years}+ Years</span>;
}

/**
 * Keeps browser <title> and <meta name="description"> automatically synced to
 * the live calendar year (e.g. 2026 -> 2027 -> 2028) even on static hosting,
 * while preserving founding year "2009".
 */
export function DynamicYearSync() {
  const pathname = usePathname();

  useEffect(() => {
    const liveYear = String(new Date().getFullYear());
    const yearRegex = /\b20(2[4-9]|[3-9]\d)\b/g;

    if (document.title && yearRegex.test(document.title)) {
      document.title = document.title.replace(yearRegex, liveYear);
    }

    const desc = document.querySelector('meta[name="description"]');
    const content = desc?.getAttribute("content");
    if (desc && content && yearRegex.test(content)) {
      desc.setAttribute("content", content.replace(yearRegex, liveYear));
    }
  }, [pathname]);

  return null;
}
