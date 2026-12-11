# Lifelong Health — landing page redesign

Static landing page for Lifelong Health (lifelongaesthetics.com), physician-led regenerative aesthetics in Clarendon Hills, IL.

- `index.html`: markup
- `styles.css`: brand palette (ivory, cream, espresso, cocoa, taupe, lavender), Funnel Display / Geist / Geist Mono
- `script.js`: hero entrance, marquee, scroll word reveal, treatment index with cursor-follow preview, before/after slider, magnetic CTA

No build step. Run locally: `python3 -m http.server 8000`, then open http://localhost:8000.
Deploy: import this repo in Vercel (framework preset: Other, no build command, output directory `.`).

Images and video currently load from the clinic's existing Webflow CDN. Placeholders remain for the before/after slider and patient reviews.
