# Neevets Portfolio

Personal portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Requirements

- Node.js 24.x
- npm

## Getting started

```bash
npm ci
npm run dev
```

Vite serves the development site at `http://localhost:8080`.

## Quality checks

Run the same checks used by the CI workflow:

```bash
npm run lint
npm run typecheck
npm run build
```

Or run the complete release check:

```bash
npm run release:check
```

Preview a production build locally with:

```bash
npm run preview
```

## Project structure

- `src/components/sections`: portfolio page sections
- `src/components/home`: sections of the root page
- `src/components/layout`: site navigation, footer and the come back button
- `src/components/ui`: reusable UI primitives
- `src/components/icons`: icon components and icon registry
- `src/data`: content (`profiles.ts` holds the root page story and the trading, nutrition, music, barber and design pages)
- `src/pages`: route-level pages (`/` about, `/portfolio`, `/trading`, `/nutrition`, `/music`, `/barber`, `/design`)
- `src/styles`: theme-specific overrides

## Deployment

The project is configured for Vercel. The Vercel configuration includes an SPA fallback so client-side routes resolve through `index.html`.
