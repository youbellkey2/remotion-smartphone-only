# Visual asset inventory

- **Lucide React** — package `lucide-react@0.468.0`, ISC license. Only named icons imported into the compositions are bundled. Official docs: https://lucide.dev/guide/react/
- **Open Peeps** — one selected SVG from the official Open Peeps site, CC0 / public-domain dedication by Pablo Stanley. Official source: https://www.openpeeps.com/
- **unDraw** — individual asset slot prepared; one SVG must be downloaded manually from the official website to respect the site's license restrictions. See `public/assets/undraw/README.md` and https://undraw.co/license.
- **Opus Motion Library** — four selected motion components copied into `src/opus-motion`; upstream MIT. See `docs/OPUS_INTEGRATION_REVIEW.md`.

Do not mirror or redistribute complete third-party asset libraries.


## Opus Motion integration update — 2026-12-02
- The four selected MIT source components are included in the main output after the asset showcase: mask-rise-title, line-draw-on, number-counter and sms-thread.
- `Main` now runs 45.5 seconds (1,365 frames at 30 FPS), combining the 24-second asset showcase and 21.5-second Opus sequence.
- The Opus line-draw proof now uses an input → composition → render diagram and grouped highlights; the counter label/hierarchy has been revised.
- unDraw remains pending. Only the official individually downloaded SVG can be represented as unDraw; the current original vector illustration is still a placeholder.
