# Reindel Andrada — portfolio

A static React portfolio using Tailwind CSS, Framer Motion, and Leaflet. Content is adapted from the supplied material; no project outcomes, performance figures, or implemented security protocols have been invented.

## Run locally

Use Node.js 22+ and pnpm 11+.

```sh
pnpm install
pnpm dev
```

## Build and deploy

```sh
pnpm build
pnpm preview
```

Deploy the generated `dist/` directory to any static host (for example, Cloudflare Pages, Netlify, or GitHub Pages). Build command: `pnpm build`. Output directory: `dist`. No server, secrets, or environment variables are required. Hash routes (`#/`, `#/<project-slug>`, `#/about`, `#/contact`) support direct links and browser back/forward without a server rewrite. Only the selected view is mounted, so navigation never depends on scrolling between sections.

## Edit content

- `src/data.js`: profile, social links, projects, school coordinates, and certificates.
- `src/App.jsx`: hash routing, the app shell, theme control, and view stubs.
- `src/components/LocationMap.jsx`: lazy-loaded interactive map with school selector, recenter control, error feedback, and provider attribution.
- `src/styles.css`: Tailwind entry, visual tokens, layouts, and responsive styling.

The current foundation mounts one route view at a time. Project views show the supplied problem, purpose, solution, context, and stack; deeper case-study media, tabs, and contact-sheet behavior are staged for later implementation.

## Accessibility and external services

Includes semantic landmarks, a skip link, visible focus rings, route announcements, heading focus, reduced-motion support, and mobile layouts. Wheel zoom is disabled to preserve page scrolling; map zoom controls, drag/pan, touch, and keyboard navigation remain available. There is no location permission request or personal home pin: markers are the two supplied university locations.

The map requests standard OpenStreetMap raster tiles. Fontsource packages self-host the selected fonts. These services need internet access, and provider terms/availability apply. Visible map attribution must remain. Email and profile links point to the supplied contact details; there is no contact-form backend.

Implementation references: [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite), [Motion accessibility](https://motion.dev/docs/react-motion-config), [Leaflet reference](https://leafletjs.com/reference).

## Interaction details

The pull-cord theme button supports clicking, keyboard activation, and dragging downward. Theme preference persists locally and updates map styling without re-fetching tiles. Route views use short Framer Motion transitions with reduced-motion support. Contact includes a copy-email control with success/failure feedback.
