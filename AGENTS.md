# Rules
- NEVER invent facts: no metrics, users, downloads, awards, testimonials, availability, store links or badges.
  Missing info becomes a TODO in src/data.js and the UI hides that element. Never show fake content.
- NEVER generate fake screenshots, fake icons or fake store badges. Real images come from me in public/assets/.
  The layout must look intentional both with and without them.
- All content lives in src/data.js. Components contain no hard-coded copy.
- Keep: skip link, visible focus rings, semantic landmarks, disclosure/ARIA state, prefers-reduced-motion support.
- Stack stays React + Vite + Tailwind + Framer Motion. No new heavy dependencies. Lazy-load Leaflet.
- Mobile-first: design 390px first, then scale up. No horizontal scroll at any width.
- Images: width/height set, loading="lazy" (except the hero portrait), real alt text. Convert to WebP, max 1600px wide.
- Copy: first person, plain and specific. Use ONLY facts already in data.js. Every rewritten line gets a // REVIEW comment.
- Old hashes (#identity, #foundations) redirect to #work / #about. Do not break existing links.
- Work in stages. After each stage: pnpm build, screenshots, commit, stop, summarize, list what you need from me.
- Before each stage write a ~10-line plan. After each stage list 5 things that still look templated and fix at least 3.
- Never leave dead code, unused components (AmbientField, Scramble, LocationMap if removed), or unused deps.
