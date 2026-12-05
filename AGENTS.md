# Rules
- NEVER invent facts: no metrics, users, downloads, awards, testimonials, availability, store links or badges.
  Missing info becomes a TODO in src/data.js and the UI hides that element. Never show fake content.
- NEVER generate fake screenshots, icons or fake store badges. Real images come from me in public/assets/.
  Layouts must look intentional both with and without them.
- All content lives in src/data.js. Components contain no hard-coded copy.
- Keep: skip link, visible focus rings, semantic landmarks, ARIA state, prefers-reduced-motion support.
- Stack stays React + Vite + Tailwind + Framer Motion. No new heavy dependencies. Lazy-load Leaflet.
- Mobile-first: design 390px first, then scale up. No horizontal scroll at any width.
- Images: width/height set, loading="lazy" (except above-the-fold), real alt text. WebP, max 1600px wide.
- Copy: first person, plain and specific. Use ONLY facts already in data.js. Every rewritten line gets // REVIEW.
- Routing is accessible: on every route change set document.title, move focus to the view's <h1>,
  announce via an aria-live region, and reset scroll to top. Browser back/forward must work.
- Work in stages. After each: pnpm build, screenshots, commit, STOP, summarize, list what you need from me.
- Before each stage write a ~10-line plan. After each stage list 5 things that still look templated; fix at least 3.
- No dead code, unused components (AmbientField, Scramble, etc.) or unused dependencies.
