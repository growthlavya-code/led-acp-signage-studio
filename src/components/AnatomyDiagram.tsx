"use client";

import React, { useState } from "react";

const LAYERS = [
  {
    id: "frame",
    num: "01",
    title: "Anti-Rust MS Steel Frame",
    desc: "Epoxy-primed tubular mild steel skeleton engineered for wind loads & clean facade anchoring.",
  },
  {
    id: "acp",
    num: "02",
    title: "4mm Exterior PVDF ACP Sheet",
    desc: "UV-stabilized Aluminium Composite Panel with crisp CNC V-grooved folds & zero peeling.",
  },
  {
    id: "led",
    num: "03",
    title: "IP67 Waterproof Samsung/LG LEDs",
    desc: "160° wide-lens 12V modules delivering spotless, zero-hotspot illumination in rain & heat.",
  },
  {
    id: "letters",
    num: "04",
    title: "3D Extruded Acrylic / SS 304 Letters",
    desc: "15mm–55mm raised laser-cut channel letters in Cast Acrylic, Titanium Gold, or Rose Gold SS.",
  },
  {
    id: "smps",
    num: "05",
    title: "12V Waterproof Mean Well SMPS",
    desc: "Surge-protected rainproof power supply with concealed wiring & 3–5 year performance warranty.",
  },
];

export default function AnatomyDiagram({ cityName }: { cityName?: string }) {
  const [activeLayer, setActiveLayer] = useState("led");

  return (
    <div className="diagram-grid">
      <div className="diagram-stage glass-light">
        <svg
          className="anatomy-svg"
          viewBox="0 0 560 400"
          role="img"
          aria-label={`Exploded 5-layer LED ACP signboard anatomy diagram${cityName ? ` for ${cityName}` : ""}`}
        >
          <g
            className={`diagram-layer ${activeLayer === "frame" ? "is-active" : ""}`}
            onClick={() => setActiveLayer("frame")}
            onMouseEnter={() => setActiveLayer("frame")}
          >
            <polygon points="75,270 435,205 495,245 135,310" fill="#1e222b" stroke="#0a0c10" strokeWidth="2" />
            <line x1="165" y1="254" x2="225" y2="294" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="255" y1="238" x2="315" y2="278" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="345" y1="221" x2="405" y2="261" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
            <text x="150" y="330" fill="#4a505c" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="11.5" fontWeight="700">
              01 · MS STEEL FRAME
            </text>
          </g>

          <g
            className={`diagram-layer ${activeLayer === "acp" ? "is-active" : ""}`}
            onClick={() => setActiveLayer("acp")}
            onMouseEnter={() => setActiveLayer("acp")}
          >
            <polygon points="75,215 435,150 495,190 135,255" fill="#111318" stroke="#d99b18" strokeWidth="1.8" />
            <line x1="195" y1="193" x2="255" y2="233" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" />
            <line x1="315" y1="172" x2="375" y2="212" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" />
            <text x="396" y="130" fill="#111318" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="11.5" fontWeight="700">
              02 · 4MM ACP SHEET
            </text>
          </g>

          <g
            className={`diagram-layer ${activeLayer === "led" ? "is-active" : ""}`}
            onClick={() => setActiveLayer("led")}
            onMouseEnter={() => setActiveLayer("led")}
          >
            <g className="svg-led-pulse">
              <ellipse cx="195" cy="176" rx="14" ry="7" fill="#f5b832" opacity="0.35" />
              <ellipse cx="265" cy="163" rx="14" ry="7" fill="#f5b832" opacity="0.35" />
              <ellipse cx="335" cy="150" rx="14" ry="7" fill="#f5b832" opacity="0.35" />
              <ellipse cx="400" cy="138" rx="14" ry="7" fill="#f5b832" opacity="0.35" />
            </g>
            <path d="M195 176 L265 163 L335 150 L400 138" stroke="#f5b832" strokeWidth="2" fill="none" strokeDasharray="5 3" />
            <circle cx="195" cy="176" r="5" fill="#fff7d6" stroke="#d99b18" strokeWidth="2" />
            <circle cx="265" cy="163" r="5" fill="#fff7d6" stroke="#d99b18" strokeWidth="2" />
            <circle cx="335" cy="150" r="5" fill="#fff7d6" stroke="#d99b18" strokeWidth="2" />
            <circle cx="400" cy="138" r="5" fill="#fff7d6" stroke="#d99b18" strokeWidth="2" />
            <text x="54" y="160" fill="#d99b18" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="11.5" fontWeight="700">
              03 · IP67 LED
            </text>
          </g>

          <g
            className={`diagram-layer ${activeLayer === "letters" ? "is-active" : ""}`}
            onClick={() => setActiveLayer("letters")}
            onMouseEnter={() => setActiveLayer("letters")}
          >
            <g transform="translate(155, 84) skewX(-18) rotate(-10)">
              <text x="8" y="42" fill="#111318" fontFamily="Outfit,sans-serif" fontSize="40" fontWeight="800" letterSpacing="4">
                NAMHO
              </text>
              <text x="4" y="38" fill="#ffffff" stroke="#111318" strokeWidth="1.5" fontFamily="Outfit,sans-serif" fontSize="40" fontWeight="800" letterSpacing="4">
                NAMHO
              </text>
            </g>
            <text x="155" y="48" fill="#111318" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="11.5" fontWeight="700">
              04 · 3D EXTRUDED LETTERS (15–55MM)
            </text>
          </g>

          <g
            className={`diagram-layer ${activeLayer === "smps" ? "is-active" : ""}`}
            onClick={() => setActiveLayer("smps")}
            onMouseEnter={() => setActiveLayer("smps")}
          >
            <rect x="424" y="286" width="94" height="44" rx="8" fill="#111318" stroke="#f5b832" strokeWidth="2" />
            <text x="471" y="313" textAnchor="middle" fill="#f5b832" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="11" fontWeight="800">
              12V SMPS
            </text>
            <path d="M424 308 C395 308, 395 258, 375 245" stroke="#d99b18" strokeWidth="2" fill="none" strokeDasharray="4 3" />
          </g>
        </svg>
      </div>

      <div className="layer-list">
        {LAYERS.map((layer) => (
          <button
            key={layer.id}
            type="button"
            className={`layer-btn ${activeLayer === layer.id ? "is-active" : ""}`}
            onClick={() => setActiveLayer(layer.id)}
            onMouseEnter={() => setActiveLayer(layer.id)}
          >
            <span className="layer-num">{layer.num}</span>
            <div>
              <strong>{layer.title}</strong>
              <span>{layer.desc}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
