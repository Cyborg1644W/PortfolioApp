# Reindel Andrada — portfolio

A panel-based, static React portfolio using Tailwind CSS, Framer Motion, and Leaflet. Content is adapted from the supplied HTML; no project outcomes, performance figures, or implemented security protocols have been invented.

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

Deploy the generated `dist/` directory to any static host (for example, Cloudflare Pages, Netlify, or GitHub Pages). Build command: `pnpm build`. Output directory: `dist`. No server, secrets, or environment variables are required. Relative asset paths support deployment under a subdirectory. Hash routes (`#about`, `#work`, `#foundations`, `#contact`) support direct links and browser back/forward without a server rewrite. Only the selected view is mounted. Content scrolls within that view when needed on small displays; navigation is always available in the floating dock.

## Edit content

- `src/data.js`: profile, social links, case studies, school coordinates, and certificates.
- `src/App.jsx`: route state, floating dock, theme control, and view transitions.
- `src/views/`: independent Identity, Work, Foundations, and Contact views.
- `src/components/ProjectCard.jsx`: accessible progressive disclosure and animated technical drawers.
- `src/components/LocationMap.jsx`: interactive, keyboard-operable map with school selector, recenter control, error feedback, and provider attribution.
- `src/components/AmbientField.jsx`: subtle pointer-responsive light using Framer Motion springs.
- `src/components/Scramble.jsx`: brief hexadecimal hover reveal with stable accessible labels.
- `src/styles.css`: Tailwind entry, visual tokens, layouts, and responsive styling.

The project selector shows one case study at a time. All three project summaries show only the problem, purpose, and solution, plus their identifying titles and status. Languages, architecture, data structures, and security considerations are revealed on demand. Security considerations are explicitly separated from documented implemented behavior.

## Accessibility and external services

Includes semantic landmarks, a skip link, visible focus rings, disclosure button state, reduced-motion support, and mobile layouts. Wheel zoom is disabled to preserve page scrolling; map zoom controls, drag/pan, touch, and keyboard navigation remain available. There is no location permission request or personal home pin: markers are the two supplied university locations.

The map requests standard OpenStreetMap raster tiles, with a dark-theme color filter. Google Fonts supplies optional web fonts; system fallbacks are configured. These need internet access, and provider terms/availability apply. Visible map attribution must remain. Email and profile links point to the supplied contact details; there is no contact-form backend.

Implementation references: [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite), [Motion accessibility](https://motion.dev/docs/react-motion-config), [Leaflet reference](https://leafletjs.com/reference).

## Interaction details

The pull-cord theme button supports clicking, keyboard activation, and dragging downward. Theme preference persists locally and updates map styling without re-fetching tiles. The navigation dock uses a shared Framer Motion layout transition. Panels use short enter/exit transitions with reduced-motion support. Contact includes a copy-email control with success/failure feedback.
