# AgroNode Website

Official public showcase website for the AgroNode open-source project.

## Purpose

AgroNode is **open infrastructure for the physical world**.

This website explains AgroNode architecture and direction for:

- FOSDEM attendees
- Open-source developers
- IoT and embedded developers
- Backend and DevOps engineers
- Makers, researchers and contributors

This is **not** the AgroNode dashboard/admin panel.

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS (v4)
- Lucide React

## Local development

```bash
npm install
npm run dev
```

Default local URL:

```text
http://localhost:5173
```

## Production build

```bash
npm run build
```

Preview build output:

```bash
npm run preview
```

## Languages and SEO

Every language has its own URL: `/` (English), `/de/`, `/fr/`, `/es/` and `/it/`. All texts are in `src/i18n/translations.ts`.

`npm run build` runs `scripts/prerender.mjs`, which writes a static HTML page per language with its title, description, canonical, hreflang, Open Graph and structured data, plus `robots.txt` and `sitemap.xml`.

The site address comes from `VITE_SITE_URL`, then from Vercel's production domain, then from the default in `scripts/prerender.mjs`:

```bash
VITE_SITE_URL=https://agronode.example npm run build
```

## Project structure

```text
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── WhatIs.tsx
│   ├── Features.tsx
│   ├── Architecture.tsx
│   ├── UseCases.tsx
│   ├── TelemetryDemo.tsx
│   ├── Hardware.tsx
│   ├── Security.tsx
│   ├── TechStack.tsx
│   ├── OpenSource.tsx
│   ├── Roadmap.tsx
│   ├── Faq.tsx
│   ├── Fosdem.tsx
│   └── Footer.tsx
├── i18n/
│   └── translations.ts
├── App.tsx
├── entry-server.tsx
├── main.tsx
└── index.css
```

## Deployment notes

1. Build with the production URL set:
   - `VITE_SITE_URL=https://your-domain.tld npm run build`
2. Deploy `dist/` to your static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, Nginx, etc.).
3. Ensure host serves:
   - `/robots.txt`
   - `/sitemap.xml`

## Repository target

Intended separate repository:

- `https://github.com/osmanhadzic/agronode-website`

This local project is prepared independently and does not modify the AgroNode app repository.
