# Design spec

## Viewer model
1. Proof before claims: product visuals beat adjectives.
2. Specific beats clever: "Forecasts Philippine household spending" beats any slogan.
3. Recognition beats reading: app icons, device frames and real UI are understood instantly.
4. One primary action per screen.
5. Honesty reads as trust: keep labels like "Bootcamp capstone · 2025".
6. Contact is one tap away from every view.
7. Home must show identity AND all three projects with zero navigation (recruiters skim).

## Identity: monochrome page, colour belongs to the work
UI chrome is neutral. Each project supplies its colour (project.color), sampled from its icon
(most saturated dominant colour; tell me if it's muddy). No site-wide accent colour.
Choose onColor (light/dark text) per project to pass WCAG AA 4.5:1. No icon yet = neutral placeholder + TODO.

## Tokens (CSS variables in src/styles.css; Tailwind theme reads them)
Light: --bg #F5F5F2  --surface #FFFFFF  --surface-1 #FAFAF7  --surface-2 #F2F2ED  --ink #111111  --muted #5C5C56  --line #E1E1DA  --line-strong #BDBDB5  --highlight rgb(255 255 255 / .8)
Dark:  --bg #0E0E0D  --surface #171716  --surface-1 #1E1E1C  --surface-2 #262624  --ink #F2F2EE  --muted #A3A39B  --line #2A2A27  --line-strong #484842  --highlight rgb(255 255 255 / .06)
Default follows prefers-color-scheme; the toggle persists. Verify AA on every text/background pair.
Primary button: ink fill, bg-coloured text, 52px tall, 14px radius. Secondary: 1px ink outline.
Links: underlined, 2px thickness, 4px offset. Focus ring: 2px ink + 2px offset (white on colour panels).
Radius: project panels 28px, cards 20px, media 14px, app icons ~22% squircle.
Shadows: none, except media on panels: 0 24px 48px -24px rgb(0 0 0 / .35).

## Type
Display: Bricolage Grotesque variable, 700, tracking -0.035em. Body: Instrument Sans 17px / 1.6, max 62ch.
Mono (stack chips only): JetBrains Mono 12px. Nothing under 14px except mono chips. No all-caps microtext.
Name: clamp(3.5rem, 7.2vw, 7rem) / 0.9, two lines. View titles: clamp(2.25rem, 5vw, 4rem) / 1.

## Routes (hash-based, no server config)
#/                    Home
#/<project-slug>      Project view (slugs from data.js)
#/about               About
#/contact             Opens the Contact sheet over the current view (over Home if opened directly)
Unknown routes go to Home. Redirect old hashes: #identity > #/, #work > #/, #foundations > #/about, #contact > #/contact.

## App shell
Desktop header (72px, solid --bg, bottom border, no blur): left wordmark "Reindel Andrada" (display font, links Home);
right: Work (Home), About, "Contact" (secondary button, opens sheet), theme toggle.
Current view is marked with aria-current="page" and an underline.
Keep the pull-cord toggle on desktop only as the one playful detail; on touch it is a plain button.
Mobile: slim top bar (wordmark + theme toggle) and a fixed bottom tab bar with Work, About, Contact
(48px+ targets, safe-area padding, solid background, labels always visible).
No floating dock. Footer: none on desktop views; one line (name + year) at the end of About.

## Home
<!-- REVIEW: Stage 2 changes Home from a single viewport requirement to a first screen plus a short readable continuation. -->
Desktop grid: 5 cols identity (left) / 7 cols projects (right), with the first screen sized under the header to leave a 64-96px peek of the next block when the viewport height is at least 800px.
Home no longer has to fit without scrolling. The first screen should fit within the viewport minus the peek; a short below-the-fold area follows. Navigation remains view-based and never depends on scrolling between sections. Never clip the page to force a fit; small windows, zoom, and large text scroll normally.
Left column (top to bottom): portrait + location line, name, one sentence, primary "Get in touch" button, account icon row, then a Resume text link only when resume.pdf exists.
- Portrait (4:5, 112px wide, 14px radius, natural, no filters, eager) beside a small line:
  "Taguig, Philippines" (+ availability ONLY if data.js has it). If me.jpg is missing show a display-font monogram "RA" on --surface.
- The name is two lines and the sentence is one plain first-person line (max 22 words) from data.js.
- Account buttons are 48px with 14px radius, labelled, keyboard-operable, and render only when an account URL exists.
Right column: three full-width colour rows (grid-rows-3, 16px gap, row min-height 168px, max 260px, radius 28px, padding 28px).
Each row is one <a href="#/slug">: icon 56px, title (display, 2-2.75rem), context label, one-liner, up to 3 stack chips, and a small arrow at the bottom right.
Media peek on the right ~45% of the row, clipped by the row, varies by kind:
  web = top of a browser frame with the cover image; mobile = top of 2 staggered phone frames from screens[];
  vision = rounded frame with the cover image (video only inside the project view).
Frames are CSS, not baked-in mockups. Hover/focus: row shifts 4px, media lifts 6px (300ms).
Fallbacks: no icon = rounded squircle with the initial; no media = a huge display-font initial tinted with color-mix(in srgb, var(--onColor) 14%, transparent), bleeding off the row edge. The initial is decorative, not a placeholder box, and all row copy remains readable.
Mobile Home (390x844): top bar, portrait 72px + location line, name, sentence, full-width primary button, account icon row (48px buttons, 12px gap, wrapping), then three compact project rows (112px: icon 56 + title + one-liner on one line + chevron, no media). The first screen must show name, sentence, button, and at least the top of the first project row. Further content scrolls normally.
Below the fold, Block A is Background: one education line, the 3 most recent certificates with hairline dividers, tools as one line, and a "More about me" link to #/about. Block B is a contact closer with the large email link, copy feedback, every available account as a labelled row, and Resume only when it exists. Missing data hides its block. Footer is one line with name + year. On desktop, the complete continuation is about one viewport tall.

## Project view
Desktop: the whole view is one colour panel (project.color, radius 28px, 8px inset from the edges), fits 1440x900.
Top row inside the panel: "< All projects" (left); "< Previous project name" and "Next project name >" (right), order from data.js.
Left 5 cols: icon 64px + context label ("Machine learning · Bootcamp capstone, 2025"), title (display, clamp 2.5-4.5rem),
one-liner (20px: what it does and for whom), buttons (each ONLY if the link exists: GitHub, Live demo, Google Play via
official badge from public/assets/badges/), then tabs: Overview | Technical | Security.
- Overview: Problem / Purpose / Solution as three labelled rows.
- Technical: languages, architecture, data structures (existing fields).
- Security: security considerations, visibly labelled as considerations, separate from documented implemented behaviour.
Tabs follow the WAI-ARIA tabs pattern (arrow keys, roles). Tab panel height stays stable to avoid layout jump.
Right 7 cols: media area, varies by kind:
  web = large browser frame with a gallery of screens[];
  mobile = 1-3 phone frames (centre one raised 24px) with a gallery;
  vision = looping muted video in a frame (cover image if no video), with a visible pause/play button,
  paused off-screen, never autoplay under reduced motion.
Gallery: thumbnails/dots + prev/next arrows, swipe on touch; alt text required; images lazy-loaded.
Keyboard: Left/Right switch projects, Esc returns Home (ignore when focus is in a tab list or input).
Mobile: back button + prev/next at the top, media first, then title, one-liner, buttons, a segmented tab control,
tab content. Reading scroll is fine here.
Height under 900px: the page scrolls normally; never shrink text below spec.

## About view
Desktop 6 / 6 cols, fits 1440x900 and 1280x720.
Left: title "About", 2-3 short first-person paragraphs from data.js, tools as one line of text
(Python, C++, Java, Mathematics; no skill bars), buttons: Resume (if it exists) and "Where I study".
Right: Education as one entry card (surface); certificates as list rows with hairline dividers
(title, issuer, year, link). More than 5 certificates: show 5 plus a "Show all" disclosure.
"Where I study" opens a dialog with the lazy-loaded Leaflet map (school selector, recenter, attribution,
keyboard operable, wheel zoom disabled). Footer line (name + year) at the end.

## Contact sheet
Opens from every view (header button, mobile tab, Home button, deep link #/contact).
Centered dialog (max 720px) on desktop, bottom sheet on mobile. Focus trap, Esc closes, focus returns to the trigger,
body scroll locked, closing returns to the view underneath (back button closes it).
Contents: email as a huge display-font link (clamp(2rem, 7vw, 5rem)) + copy button with success/failure feedback,
then GitHub, LinkedIn, Resume as text links with arrows. Availability sentence only if data.js has it.

## Motion (restrained)
Route changes <= 350ms. Home row > Project view: shared-element transition (Framer Motion layoutId on the panel background,
icon and title). If it janks on a 390px mid-range phone or is unreliable, fall back to a 200ms cross-fade.
Prev/next projects: content slides +-24px with fade in the direction of travel.
Theme change: 250ms cross-fade. Easing [0.22, 1, 0.36, 1].
No parallax, scroll-jacking or cursor effects. prefers-reduced-motion: no motion and no autoplay.

## Data schema (src/data.js)
site: name, location, sentence, portrait, resume, ogImage, email, links{github, linkedin}, availability (optional)
project: slug, title, kind('web'|'mobile'|'vision'), context, oneLiner, problem, purpose, solution,
         stack[], color, onColor, icon, cover, screens[{src, alt}], video, links{github, demo, playStore},
         plus the existing technical and security fields.
Default kinds (confirm from data.js, flag // REVIEW): EconoMind = web, Pawi = mobile, From gesture to text = vision.

## Banned
Glassmorphism, backdrop-blur except ONE component: the arrow chip on project rows (see 2), gradient text, glows, neon, emoji, an icon in every card header, "01 /" numbering,
monospace decoration or microtext, edge ruler ticks, corner microtext ("Personal portfolio / 2026", "Thoughtfully built..."),
hex-scramble, pointer-following light, floating dock, long single-page scrolling between sections,
3-equal-column feature grids, pill badges everywhere, slogans, parallel triplets,
and the words "thoughtfully", "passionate", "journey", "intersection".

## Performance
LCP < 2.5s on throttled mobile. Video preload="none". Code-split the map and the project view.

## Stage 2.5 polish constraints
The shipped warm-charcoal dark palette above is the source of truth. Elevation uses `--surface-1` and
`--surface-2`; strong separators use `--line-strong`; inset top highlights use `--highlight`.
Minimum text size is 14px everywhere except 12px mono stack chips. The only glass treatment is the project-row
arrow chip. All other surfaces remain solid and use the elevation tokens without blur or translucency.
