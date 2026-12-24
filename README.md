# SANRU Site

A one-page website for SANRU, a creative marketing agency for branding, digital, marketing and production. It opens with an animated intro and continues into a scroll-driven page.

## Features

- Animated GSAP intro that visitors can skip, turned off for people who prefer reduced motion
- Smooth scrolling, magnetic buttons and floating stickers
- Sections for the manifesto, services, selected work and contact

## Tech stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP, Framer Motion and Lenis.

## Run it

```bash
git clone https://github.com/thedirtyastro/sanru-site.git
cd sanru-site
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build. Needs internet access to fetch Google Fonts |
| `npm run start` | Serves the production build |

## Still to do

- **Projects:** `src/lib/projects.ts` has placeholder entries. Replace them with real work.
- **Contact form:** `src/app/api/contact/route.ts` returns a "not configured" error until email delivery is added.
- **Intro artwork:** the images in `src/lib/content.ts` are placeholders.

## Project structure

```
src/app/                 Page, layout, global styles and the contact route
src/components/          Page sections
src/components/intro/    Opening animation
src/lib/                 Intro timeline, intro content and projects
```
