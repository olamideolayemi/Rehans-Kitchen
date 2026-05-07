# Rehan's Kitchen — Premium Restaurant Landing Page

A cinematic, production-ready landing page for an upscale fine-dining brand.
Built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**, with a dark
luxury aesthetic warmed by amber and ember tones.

## Features

- Cinematic full-screen hero with parallax background and subtle grain
- Sticky glassmorphism navbar with animated mobile drawer
- Featured dishes grid with lift, zoom, and shimmer hover micro-interactions
- About section with animated stat counters (Framer Motion `animate`)
- "Why choose us" feature cards with iconography and gold accent glow
- Auto-rotating testimonial carousel with directional slide animations
- Parallax reservation CTA banner
- Masonry gallery with hover zoom and caption reveal
- Footer with embedded map (OpenStreetMap, no API key required)
- Floating reservation button (appears after scroll)
- Top scroll progress indicator (spring-smoothed)
- Cinematic loader on first paint
- Premium Google Fonts (Playfair Display, Cormorant Garamond, Inter)
- Fully responsive (mobile, tablet, desktop)
- Accessible: semantic landmarks, ARIA on dialogs/carousels, focus states
- SEO-friendly meta tags, Open Graph image, semantic headings

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion 11
- Lucide React (icons)

## File Structure

```
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data/
    │   └── content.js          # All copy, dishes, testimonials, gallery
    └── components/
        ├── Loader.jsx
        ├── ScrollProgress.jsx
        ├── FloatingReserve.jsx
        ├── SectionHeader.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── FeaturedDishes.jsx
        ├── About.jsx
        ├── WhyChooseUs.jsx
        ├── Testimonials.jsx
        ├── ReservationCTA.jsx
        ├── Gallery.jsx
        └── Footer.jsx
```

## Setup

Requires Node.js 18+.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

## Customisation

- **Copy & content** — edit [src/data/content.js](src/data/content.js).
- **Colors / fonts / shadows** — edit [tailwind.config.js](tailwind.config.js).
- **Global styles & helpers** — edit [src/index.css](src/index.css).
- **Hero / CTA imagery** — image URLs are inline in their components and can be
  swapped for any royalty-free Unsplash photo.

## Notes

- Imagery is sourced from Unsplash via direct CDN URLs; no downloads are needed.
- The map is embedded from OpenStreetMap, which requires no API key. To use
  Google Maps, replace the `<iframe>` in [src/components/Footer.jsx](src/components/Footer.jsx).
- The newsletter form in the footer is presentational only (no backend wired up).
