# Sagita Dea Cahyani — Creative Portfolio

## Run it
    npm install
    npm run dev        # builds, then serves http://localhost:3000
    npm run typecheck

`dist/` is a plain static site. Upload its contents to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Fill in the placeholders (all in `src/data/portfolio.ts`)
| What | Where |
|---|---|
| Portrait | replace `public/images/portrait.jpg` and `portrait-about.jpg` (4:5, about 960×1200) |
| Communication philosophy | `profile.philosophy` |
| Biography (drafted from your details; please check) | `profile.biography` |
| Instagram | `contact.socials` |
| Education years, study programme | `education` |
| Works | `projects`; article text in `src/data/writing.ts` |
| Certificates | `certificates` |
| Live site address (for social share images) | `site.url` |

Run `npm run build` after any change.

## How it differs from the brief
- Static React + TypeScript site built with esbuild, not Next.js.
- Scroll effects are hand-written (`src/lib/animations.ts`, CSS), not GSAP or Framer Motion.
- Plain CSS (`src/app/globals.css`), not Tailwind. Icons are Lucide, through `react-icons`.
- Smooth scrolling applies to navigation links; wheel and touch scrolling stay native.
- Fonts (Playfair Display, Manrope) load from Google Fonts.
