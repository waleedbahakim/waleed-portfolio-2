# Waleed Bahakim — Portfolio (Ships)

A full-stack developer's portfolio with the throughline "I build software that **ships**" — dark, motion-led, with an aurora hero, custom cursor, and live-product project cards.

## Stack

- React 18
- Vite 5
- lucide-react (icons)
- CSS-in-JS (single embedded stylesheet, no UI framework)

## Develop

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## Assets

Drop these into `public/` so they resolve in production:

- `photo.jpg` — profile photo shown in the About portrait (falls back to a monogram if absent).
- `Waleed_Bahakim_Resume.pdf` — the "Download CV" button links to `/Waleed_Bahakim_Resume.pdf`.

## Features

- Light / dark theme toggle (persisted, respects `prefers-color-scheme`, no flash on load).
- Custom cursor + magnetic buttons, aurora hero, tech marquee.
- Pointer-following glow and subtle 3D tilt on project cards (respects reduced-motion).
- Scroll-progress bar and active-section nav highlighting.
- Fully responsive, with `prefers-reduced-motion` support.

## Deploy (Vercel)

Push this repo to GitHub, then in Vercel: **New Project → import the repo**. Framework is auto-detected as Vite (build `npm run build`, output `dist`). No environment variables required.
