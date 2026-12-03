# Marwa Haddadi — portfolio

A day in photographs. The site opens at the visitor's own hour; scrolling moves time from dawn to the next sunrise, and each project is an instant photo that develops as you reach it, flips to its credits, and opens into its own world.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # time model: contrast at every hour, sun and moon, story time
npm run build    # type check + static build to dist/
```

## How it's built

- **Astro + TypeScript**, static pages, no UI framework. About 6 KB of JavaScript, gzipped.
- **Sky and sea**: one fixed canvas (`src/lib/sky.ts`). The sky is cached and redrawn only when the hour moves; each frame draws the waves and the glitter path. Paused when the tab is hidden; 30 fps on touch devices.
- **Time model** (`src/lib/time.ts`): key hours interpolated in flat bands. Text ink switches between two constants by contrast; at dawn and dusk mid-tones a backing plate appears so text stays at WCAG AA. Tested at every 3 minutes of the day.
- **Story time** (`src/scripts/boot.ts`): scroll position between scene centres becomes an hour, eased so time rests at each scene.
- **Photos**: develop with scroll, flash once, flip to liner notes, and morph into each world through cross-document View Transitions.
- **Worlds**: `src/pages/work/` — Atelier (gallery opening), Medixa (patient leaflet), Moodly (recipe card).
- **Content**: `src/data/projects.ts`.

## Accessibility

Reduced motion: static sky and sea, no flash, photos already developed, crossfades only. Content in reading order, canvas hidden from assistive tech, skip link, visible focus, 44 px targets, hover effects only on fine pointers.
