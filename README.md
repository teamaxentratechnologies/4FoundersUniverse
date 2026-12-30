# 4 Founders Universe

A cinematic digital identity and business showcase platform celebrating **4 founders**, **12 businesses**, and **9 business categories** under the **4 Founders Universe** identity.

## Tech Stack

- **Framework:** React 19 + Vite 8 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router DOM 7 (`BrowserRouter`)
- **Animation & 3D:** Framer Motion + Three.js (`UniverseScene3D` with 2D constellation fallback)
- **Icons:** Lucide React
- **Typography:** Instrument Serif, Manrope, and Outfit (Google Fonts)

## Routes

- `/` — Home (with anchor targets `#founders` and `#journey`)
- `/founders` — Founders directory
- `/founders/:id` (and legacy alias `/founder/:id`) — Founder profile
- `/businesses` — Businesses directory (supports `?category=...` and `?founder=...`)
- `/businesses/:id` (and legacy alias `/business/:id`) — Business profile
- `/about` — About 4 Founders Universe
- `*` — In-app Not Found page

## Features

- Dark and light glassmorphic themes (persisted in `localStorage` under `4fu-theme`)
- Cinematic brand preloader, scroll progress bar, kinetic typography, parallax layers, and pinned showcase sections
- Interactive 3D Universe Explorer (Three.js) with 2D constellation view fallback
- Global search modal across founders, businesses, and categories
- Preview-only enquiry modal with recipient pre-selection and client-side validation (no backend delivery connected)
- Responsive desktop, tablet, and mobile navigation and layouts

## Environment Variables

No environment variables or API keys are required to run, build, or preview this static frontend application. See `.env.example` for optional placeholder variables. Never commit real credentials or secrets.

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build production bundle to dist/
npm run build

# Preview production build
npm run preview
```

## Deployment (Vercel)

This project includes a `vercel.json` configured for `BrowserRouter` SPA routing while ensuring missing static files under `/assets/*`, `/images/*`, or file extensions return HTTP `404` instead of falling back to `index.html`.

1. Push this repository to your own GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: **Vite** (build command: `npm run build`, output directory: `dist`).
4. Deploy — no environment variables required.
