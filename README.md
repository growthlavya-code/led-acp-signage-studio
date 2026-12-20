# Namho Galaxy Signage — LED & ACP Signboard Maker Website + Live 3D Board Studio

A complete business website and interactive **3D Live LED & ACP Signboard Studio** for custom shop signboard makers.

## Pages & Features

- **[index.html](./index.html)** — Showroom website with photorealistic installed LED & ACP boards, instant shop-name quick launcher into the 3D Studio, material pricing cards, fabrication process, and quote inquiry form.
- **[studio.html](./studio.html)** — Dedicated **3D Live Signboard Customizer**:
  - **Live Shop Name & Tagline** (supports English & Hindi / Devanagari) with 6 font styles, size, and letter spacing sliders.
  - **Live Logo Upload (PNG / SVG / JPG)** + 7 built-in shop category emblems, logo placement (Left / Top / Right), logo sizing, and LED glow toggle.
  - **True Multi-Layer 3D Extruded Letters & 3D Board Geometry** — drag anywhere on the stage to rotate/tilt the board in 3D (`Rotate X/Y`), adjust 3D letter extrusion thickness (`10mm–55mm`), and toggle Auto-Rotate 3D.
  - **8 Exterior ACP Materials**: Matte Charcoal Black, Brushed Gold, Brushed Silver, Walnut Wood-Grain, Royal Navy, Glossy Crimson Red, Pearl White, and Dark Granite Marble, plus CNC panel seams, aluminum framing, and fascia downlights.
  - **6 3D Letter & Lighting Systems**: Gold Mirror SS Backlit, 3D Front-Lit Acrylic LED, Silver SS Backlit, Rose Gold Channel, Silicone Neon Flex, and Non-Lit 3D Raised Steel — with 8 LED presets + custom LED & face color pickers.
  - **Day / Dusk / Night Lighting Modes & 4 Wall Backdrops** (Concrete, Brick, Marble, Studio).
  - **Live Board Size & INR (₹) Price Calculator**, **Download HD PNG Mockup**, and **WhatsApp / Copy Quote Specification Sheet**.

## Running Locally

```bash
python3 -m http.server 4175
```

Open `http://localhost:4175` (Homepage) or `http://localhost:4175/studio.html` (3D Live Signboard Studio).
