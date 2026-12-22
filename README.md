# Portfolio v2 (ANIKET.DE)

A separate redesign of the portfolio. The original "My Portfolio" project is untouched.

Stack: Next.js 16, React 19, Tailwind 4, Framer Motion, three.js with @react-three/fiber.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

## Two views, one project

- `/` is the **Journey**: a scroll-driven 3D story. The camera flies through the scene as you scroll, and each chapter's text is synced to its station.
- `/classic` is the **Classic view**: the conventional scrolling page (hero, about, experience, stack, work, contact).
- The **Journey | Classic** switch sits in the top bar of every page (inside the menu on small phones).
- `/projects` and `/projects/[slug]` are shared by both views. `/journey` redirects to `/`.
- People who prefer reduced motion, or whose browser has no WebGL, are sent to the Classic view automatically. Using the switch overrides this for the session.

## Screen sizes

The journey adapts to the screen's shape, not just its width:

- **Landscape** (desktop, laptop): text on the left or right, 3D object on the other side, chapter rail on the left (click a chapter to travel there).
- **Portrait** (phones, tablets): text on top, 3D scene framed head-on in the lower part of the screen. Big set pieces are scaled down to fit.
- **Very short screens** (landscape phones): a compact text layout.
- Phones get a lighter scene (fewer stars, no antialiasing, lower pixel ratio), and the pixel ratio drops further if frames start to slip.

These shapes are Tailwind variants defined at the top of `src/app/globals.css` (`wide`, `short`, `tight`). The matching camera layout is `buildKeys(stacked)` in `src/components/journey/keys.ts`.

## Where things live

- `src/data/portfolio.ts` holds all content (the single source of truth).
- `src/components/journey/` holds the story: `keys.ts` is the camera path and stations, `JourneyScene.tsx` the 3D scene, `Journey.tsx` the overlay text.
- `src/components/ui/ViewToggle.tsx` is the Journey | Classic switch.
- `src/app/globals.css` holds the design tokens (colours, fonts) and the layout variants.

## Notes

- Internship (Datavex) work is intentionally not listed, per the NDA.
- Contact is links only (the CSP blocks form posts).
- Before deploying, check the "VERIFY" comments (site URL) and the profile photo and resume paths in `public/`.

---

© 2026 Aniket De. All rights reserved.
