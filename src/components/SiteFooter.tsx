"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SITE_INFO, buildWhatsAppUrl, withBasePath } from "@/data/site";
import { DynamicYear } from "./DynamicYear";
import SocialLinksBar from "./SocialLinksBar";
import { CMS_UPDATED_EVENT, fetchPublishedCmsData } from "@/lib/cms-live";
import { safeMediaUrl } from "@/lib/security";

export default function SiteFooter() {
  const [brand, setBrand] = useState({
    name: SITE_INFO.brandName,
    logo: withBasePath(SITE_INFO.logo),
    gst: SITE_INFO.gstNumber,
    phonePrimary: SITE_INFO.phonePrimary,
    phoneSecondary: SITE_INFO.phoneSecondary,
    addressJodhpur:
      "E-408, Rameshwar Nagar, Basni 1st Phase, Jodhpur 342005",
    addressPali: "Naju Plaza, Opp. New Bus Stand, Pali 306401",
    addressMumbai: "Samhita Complex, A K Road, Kurla, Mumbai 400072",
  });

  useEffect(() => {
    let active = true;
    const sync = async (force = false) => {
      const data = await fetchPublishedCmsData(force);
      if (!active || !data?.brand) return;
      const b = data.brand;
      setBrand((prev) => ({
        name: b.name || prev.name,
        logo: b.logo ? safeMediaUrl(b.logo, prev.logo) : prev.logo,
        gst: b.gst || prev.gst,
        phonePrimary: b.phonePrimary || prev.phonePrimary,
        phoneSecondary: b.phoneOffice || prev.phoneSecondary,
        addressJodhpur: b.addressJodhpur || prev.addressJodhpur,
        addressPali: b.addressPali || prev.addressPali,
        addressMumbai: b.addressMumbai || prev.addressMumbai,
      }));
    };
    sync(false);
    const onUpdated = () => sync(true);
    window.addEventListener(CMS_UPDATED_EVENT, onUpdated);
    window.addEventListener("storage", onUpdated);
    return () => {
      active = false;
      window.removeEventListener(CMS_UPDATED_EVENT, onUpdated);
      window.removeEventListener("storage", onUpdated);
    };
  }, []);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" aria-label={`${brand.name} Home`} style={{ display: "inline-block" }}>
              <img
                src={brand.logo}
                alt={`${brand.name} — Est. ${SITE_INFO.established}`}
                className="footer-brand-logo-img"
              />
            </Link>
            <p style={{ margin: "4px 0 8px", fontSize: 13.5, lineHeight: 1.6 }}>
              Manufacturer &amp; pan-India supplier of 3D LED Sign Boards, 4mm PVDF ACP Elevations, Cast Acrylic Channel Letters, SS 304 Gold Letters, P10 LED Displays, Flex &amp; UV Printing.
            </p>
            <p style={{ margin: 0, fontSize: 12.5, color: "#9da4b3" }}>
              GSTIN: {brand.gst} · Est. {SITE_INFO.established}
            </p>
            <SocialLinksBar variant="dark" />
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products/">All Products &amp; Services</Link></li>
              <li><Link href="/materials/">Materials &amp; LED Physics</Link></li>
              <li><Link href="/projects/">Installed Projects</Link></li>
              <li><Link href="/contact/">Contact &amp; Quote</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Signage Solutions</h4>
            <ul>
              <li><Link href="/products/">ACP LED Sign Boards</Link></li>
              <li><Link href="/products/">3D LED Acrylic Letters</Link></li>
              <li><Link href="/products/">SS 304 Gold &amp; Rose Gold</Link></li>
              <li><Link href="/products/">Silicone LED Neon Boards</Link></li>
              <li><Link href="/products/">Pixel &amp; Running LED Displays</Link></li>
              <li>
                <Link href="/cities/" prefetch={false} style={{ color: "#f5b832", fontWeight: 700 }}>
                  Pan-India Service Locations →
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Branches &amp; Direct Line</h4>
            <ul>
              <li>
                <a href={`tel:${brand.phonePrimary.replace(/\s+/g, "")}`}>
                  {brand.phonePrimary} (Primary / WhatsApp)
                </a>
              </li>
              <li>
                <a href={`tel:${brand.phoneSecondary.replace(/\s+/g, "")}`}>
                  {brand.phoneSecondary} (Office)
                </a>
              </li>
              <li style={{ fontSize: 12.5, color: "#9da4b3", lineHeight: 1.5 }}>
                <strong style={{ color: "#fff" }}>Jodhpur HQ:</strong> {brand.addressJodhpur}
              </li>
              <li style={{ fontSize: 12.5, color: "#9da4b3", lineHeight: 1.5 }}>
                <strong style={{ color: "#fff" }}>Pali:</strong> {brand.addressPali}
              </li>
              <li style={{ fontSize: 12.5, color: "#9da4b3", lineHeight: 1.5 }}>
                <strong style={{ color: "#fff" }}>Mumbai:</strong> {brand.addressMumbai}
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl("Hi Namho Galaxy Signage, I want a quote for a custom LED & ACP signboard.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#25d366", fontWeight: 700 }}
                >
                  Chat on WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© <DynamicYear /> {brand.name}. All Rights Reserved.</span>
          <span>Jodhpur · Pali · Mumbai · Pan-India Delivery</span>
        </div>
      </div>
    </footer>
  );
}
