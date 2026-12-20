"use client";

import React, { useState } from "react";
import { buildWhatsAppUrl, withBasePath } from "@/data/site";

const MODES = [
  {
    id: "frontlit",
    label: "Frontlit 3D Acrylic",
    badge: "160° FORWARD FACE GLOW",
    rate: "Custom Factory Quote",
    image: "/assets/products/acrylic-3d-letters.jpg",
    preset: "acrylic-frontlit",
    desc: "100% forward face illumination through 3mm virgin cast acrylic diffuser. Maximum street readability up to 120 ft day and night.",
    specs: ["3mm Cast Acrylic Face", "20–55mm Raised Side Returns", "IP67 Samsung/LG 12V LEDs"],
  },
  {
    id: "halo",
    label: "Backlit Halo (SS 304)",
    badge: "3000K ARCHITECTURAL HALO",
    rate: "Custom Factory Quote",
    image: "/assets/products/ss-gold-halo.jpg",
    preset: "ss-gold-halo",
    desc: "Opaque PVD Titanium Gold or Rose Gold 304 Stainless Steel face casting a soft luxury 3000K warm halo onto matte ACP or marble.",
    specs: ["Rust-Free 304 Stainless Steel", "PVD Gold / Rose Gold / Silver", "Rear Clear Acrylic Diffuser"],
  },
  {
    id: "neon",
    label: "Silicone LED Neon Flex",
    badge: "360° CONTINUOUS TUBE GLOW",
    rate: "Custom Factory Quote",
    image: "/assets/products/neon-sign-lounge.jpg",
    preset: "neon-flex",
    desc: "Shatterproof 12V waterproof silicone LED neon flex CNC-grooved onto transparent or matte black cast acrylic backing with dimmer.",
    specs: ["Cool-Touch 12V Silicone Tube", "6mm CNC-Grooved Cast Acrylic", "RF Dimmer & Flash Remote"],
  },
];

export default function LightingDiagram() {
  const [mode, setMode] = useState("frontlit");
  const current = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {/* Centered Mode Switcher */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`btn btn-sm ${mode === m.id ? "btn-black" : "btn-outline-dark"}`}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Balanced 2-Column Side-by-Side Diagram + Live Photo Preview */}
      <div className="diagram-grid" style={{ alignItems: "stretch" }}>
        <div
          className="diagram-stage glass-light"
          style={{ padding: 24, justifyContent: "space-between", gap: 16 }}
        >
          <svg
            viewBox="0 0 600 230"
            style={{ width: "100%", height: "auto", display: "block" }}
            role="img"
            aria-label="LED Signboard Lighting Physics Diagram"
          >
            <rect x="10" y="10" width="580" height="210" rx="14" fill="#0d1016" />
            <rect x="70" y="155" width="460" height="16" rx="3" fill="#2c3340" stroke="#475569" />
            <text
              x="300"
              y="194"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans,sans-serif"
            >
              4MM PVDF ACP BACKING SHEET
            </text>

            {mode === "frontlit" && (
              <g>
                <rect x="190" y="96" width="220" height="59" rx="6" fill="#1e2430" stroke="#f5b832" strokeWidth="2" />
                <rect x="196" y="84" width="208" height="14" rx="4" fill="#ffffff" />
                <ellipse cx="300" cy="66" rx="138" ry="26" fill="#f5b832" opacity="0.28" className="svg-led-pulse" />
                <text x="300" y="60" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">
                  ↑ FORWARD 160° DIFFUSED FACE GLOW ↑
                </text>
                <circle cx="240" cy="138" r="5" fill="#f5b832" />
                <circle cx="300" cy="138" r="5" fill="#f5b832" />
                <circle cx="360" cy="138" r="5" fill="#f5b832" />
              </g>
            )}

            {mode === "halo" && (
              <g>
                <ellipse cx="300" cy="154" rx="170" ry="18" fill="#f5b832" opacity="0.48" className="svg-led-pulse" />
                <rect x="195" y="86" width="210" height="48" rx="6" fill="url(#goldGrad)" stroke="#fde68a" strokeWidth="1.5" />
                <line x1="220" y1="134" x2="220" y2="155" stroke="#94a3b8" strokeWidth="3" />
                <line x1="380" y1="134" x2="380" y2="155" stroke="#94a3b8" strokeWidth="3" />
                <text x="300" y="114" textAnchor="middle" fill="#111318" fontSize="12" fontWeight="800">
                  OPAQUE SS 304 GOLD FACE
                </text>
                <text x="300" y="60" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">
                  ↓ REAR 3000K WARM HALO REFLECTION ON ACP ↓
                </text>
              </g>
            )}

            {mode === "neon" && (
              <g>
                <rect x="150" y="142" width="300" height="12" rx="4" fill="rgba(255,255,255,0.22)" stroke="#94a3b8" />
                <rect x="195" y="104" width="210" height="24" rx="12" fill="#ff3b9a" className="svg-led-pulse" />
                <ellipse cx="300" cy="116" rx="145" ry="38" fill="#ff3b9a" opacity="0.24" className="svg-led-pulse" />
                <text x="300" y="60" textAnchor="middle" fill="#fbcfe8" fontSize="12" fontWeight="800">
                  360° SILICONE NEON FLEX TUBE ON CNC ACRYLIC
                </text>
              </g>
            )}

            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5b832" />
                <stop offset="50%" stopColor="#fde68a" />
                <stop offset="100%" stopColor="#b47b11" />
              </linearGradient>
            </defs>
          </svg>

          <p style={{ margin: 0, textAlign: "left", color: "var(--ink-secondary)", fontSize: 14, width: "100%" }}>
            <strong style={{ color: "var(--ink)" }}>{current.label}:</strong> {current.desc}
          </p>
        </div>

        {/* Real Material Finish Photo Preview */}
        <div
          className="feature-card glass-light"
          style={{ padding: 20, justifyContent: "space-between", gap: 14 }}
        >
          <div className="product-photo-wrap">
            <img
              src={withBasePath(current.image)}
              alt={`${current.label} — Real Finish Example`}
            />
            <span className="product-photo-badge">{current.badge}</span>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
              <h3 style={{ margin: 0 }}>{current.label}</h3>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#9e6c08", fontSize: 15 }}>
                {current.rate}
              </span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.2, color: "var(--ink-secondary)", display: "grid", gap: 4 }}>
              {current.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <a
            href={buildWhatsAppUrl(`Hi Namho Galaxy Signage, I want a custom quote for ${current.label}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            style={{ width: "100%" }}
          >
            Request {current.label} Quote
          </a>
        </div>
      </div>
    </div>
  );
}
