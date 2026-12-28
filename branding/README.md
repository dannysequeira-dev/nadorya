# NADORYA — Brand kit

**Every vision needs direction.**

AI-native engineering project management. This kit is designed for the NADORYA monorepo and provides light, dark, and monochrome brand assets.

## Contents

- `assets/logos/` — full logotype, transparent SVG and PNG.
- `assets/marks/` — standalone mark, transparent SVG and PNG; adaptive SVG.
- `assets/icons/` — rounded app tiles, 16–512 px PNGs, adaptive SVG favicon and multi-size ICO fallbacks.
- `assets/social/` — light/dark 1280 × 640 repository banners (SVG and PNG).
- `tokens/` — framework-independent CSS custom properties and JSON theme definitions.
- `docs/` — brand guidelines, contrast checks and a GitHub README example.
- `reference/` — approved original concept.
- `preview.html` — offline light/dark brand preview.

## Integrate into the repository

Extract the archive to the repository root. The files will live under `branding/`.

```text
repo/
├── apps/
│   ├── api/
│   ├── web/
│   ├── cli/
│   └── mcp/
├── packages/
│   └── ui/
└── branding/
    ├── assets/
    ├── tokens/
    ├── docs/
    └── preview.html
```

Open `branding/preview.html` locally to see the theme variants. Use the SVGs as the canonical assets and PNGs when raster files are required.

### Next.js

Copy or serve the selected assets in the web application. For App Router metadata, use `assets/icons/favicon.svg` as `apps/web/src/app/icon.svg` (adjust if your app directory differs). Use `favicon.ico` as a fallback. Use the dark/light 180px app icons for Apple touch metadata and the 192px/512px versions for app manifests as needed.

Import `tokens/nadorya.css` into the web/theme package and map its semantic tokens into the actual Neshel-UI theme API. No Neshel-UI integration is assumed or included.

```css
[data-theme="dark"] {
  /* Nadorya semantic tokens are set by the imported stylesheet. */
  color: var(--nadorya-text);
  background: var(--nadorya-background);
}
```

Theme attributes are optional: in their absence the stylesheet follows the OS preference. Logos have outlines instead of fonts so they render consistently across systems.

### GitHub

See [GitHub README example](docs/github-readme.md) for responsive theme-aware logo markup. Upload the PNG social banner you prefer in the repository's social preview settings.

## Status

Version 1.0 — initial brand asset system. The mark is a manually constructed vector interpretation of the approved concept with solid colors and an outlined Manrope wordmark. This kit does not include font binaries, trademark clearance, or a license decision for the software or brand.
