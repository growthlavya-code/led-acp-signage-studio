"use client";

import React, { useEffect, useState } from "react";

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
