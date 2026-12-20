"use client";

import React, { useState } from "react";

const MODES = [
  {
    id: "frontlit",
    label: "Frontlit 3D Acrylic",
    desc: "100% forward face glow via cast acrylic diffuser. Maximum street readability up to 120 ft.",
  },
  {
    id: "halo",
    label: "Backlit Halo (SS 304)",
    desc: "Opaque Titanium Gold / Rose Gold stainless face casting a soft architectural 3000K halo on ACP.",
  },
  {
    id: "neon",
    label: "Silicone LED Neon Flex",
    desc: "360° vibrant continuous tube glow on CNC-grooved clear or matte black acrylic backing.",
  },
];

export default function LightingDiagram() {
  const [mode, setMode] = useState("frontlit");
  const current = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div className="diagram-stage glass-light" style={{ padding: 28 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20, justifyContent: "center" }}>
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

      <svg viewBox="0 0 600 220" style={{ width: "100%", maxWidth: 580, height: "auto" }} role="img" aria-label="LED Signboard Lighting Physics Diagram">
        <rect x="20" y="20" width="560" height="180" rx="14" fill="#0d1016" />
        {/* ACP Backing Wall */}
        <rect x="80" y="145" width="440" height="16" rx="3" fill="#2c3340" stroke="#475569" />
        <text x="300" y="182" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif">
          4MM PVDF ACP BACKING SHEET
        </text>

        {mode === "frontlit" && (
          <g>
            <rect x="190" y="88" width="220" height="57" rx="6" fill="#1e2430" stroke="#f5b832" strokeWidth="2" />
            <rect x="196" y="76" width="208" height="14" rx="4" fill="#ffffff" />
            <ellipse cx="300" cy="60" rx="135" ry="26" fill="#f5b832" opacity="0.28" className="svg-led-pulse" />
            <text x="300" y="56" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">
              ↑ FORWARD 160° DIFFUSED FACE GLOW ↑
            </text>
            <circle cx="240" cy="128" r="5" fill="#f5b832" />
            <circle cx="300" cy="128" r="5" fill="#f5b832" />
            <circle cx="360" cy="128" r="5" fill="#f5b832" />
          </g>
        )}

        {mode === "halo" && (
          <g>
            <ellipse cx="300" cy="144" rx="165" ry="18" fill="#f5b832" opacity="0.45" className="svg-led-pulse" />
            <rect x="195" y="78" width="210" height="48" rx="6" fill="url(#goldGrad)" stroke="#fde68a" strokeWidth="1.5" />
            <line x1="220" y1="126" x2="220" y2="145" stroke="#94a3b8" strokeWidth="3" />
            <line x1="380" y1="126" x2="380" y2="145" stroke="#94a3b8" strokeWidth="3" />
            <text x="300" y="106" textAnchor="middle" fill="#111318" fontSize="12" fontWeight="800">
              OPAQUE SS 304 GOLD FACE
            </text>
            <text x="300" y="54" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">
              ↓ REAR 3000K WARM HALO REFLECTION ON ACP ↓
            </text>
          </g>
        )}

        {mode === "neon" && (
          <g>
            <rect x="150" y="132" width="300" height="12" rx="4" fill="rgba(255,255,255,0.22)" stroke="#94a3b8" />
            <rect x="195" y="96" width="210" height="24" rx="12" fill="#ff3b9a" className="svg-led-pulse" />
            <ellipse cx="300" cy="108" rx="145" ry="38" fill="#ff3b9a" opacity="0.24" className="svg-led-pulse" />
            <text x="300" y="56" textAnchor="middle" fill="#fbcfe8" fontSize="12" fontWeight="800">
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

      <p style={{ marginTop: 16, textAlign: "center", maxWidth: "56ch", color: "var(--ink-secondary)", fontSize: 14 }}>
        <strong>{current.label}:</strong> {current.desc}
      </p>
    </div>
  );
}
