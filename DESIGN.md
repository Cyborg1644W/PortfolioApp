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
Choose onColor per project to pass WCAG AA 4.5:1. No icon yet = omit the icon and keep the copy aligned + TODO.

## Tokens (CSS variables in src/styles.css; Tailwind theme reads them)
Light: --bg #F5F5F7  --surface #FFFFFF  --surface-2 #FAFAFC  --ink #1D1D1F  --muted #6E6E73  --line rgb(0 0 0 / .10)
Dark:  --bg #000000  --surface #1C1C1E  --surface-2 #2C2C2E  --ink #F5F5F7  --muted #A1A1A6  --line rgb(255 255 255 / .12)
Default follows prefers-color-scheme; both themes are first-class. Verify AA on every text/background pair.
Radii: tiles 28px, cards 24px, buttons pill (999px), icon buttons circle.
Progressive enhancement: @supports (corner-shape: squircle) gives tiles, cards and icons corner-shape: squircle with radius +4px.

## Type
Self-host the Latin subset of Inter Variable as WOFF2 with font-display: swap. Use the opsz axis only if the package provides it. Preload the weights used above the fold and remove previous families and their files.
Inter Variable only. Name: 600, clamp(3.25rem, 6.4vw, 6rem), line-height 1.0, tracking -0.035em. Sentence: 21px/1.4, --ink. View titles: 600, clamp(2.25rem, 4.5vw, 3.5rem), -0.03em. Body: 17px/1.47. Secondary: 14-15px in --muted. Section labels: 14px, 600, sentence case, never all caps. All visible text uses Inter Variable at 14px or larger. Use text-wrap: balance on headings and pretty on paragraphs.

## Routes (hash-based, no server config)
#/                    Home
#/<project-slug>      Project view (slugs from data.js)
#/about               About
#/contact             Opens the Contact sheet over the current view (over Home if opened directly)
Unknown routes go to Home. Redirect old hashes: #identity > #/, #work > #/, #foundations > #/about, #contact > #/contact.

## App shell
Desktop header (56px, sticky): left wordmark "Reindel Andrada" (17px/600, links Home); right: Work, About, Contact (pill button, 36px tall) and the 40px theme icon button.
Header background is color-mix(in srgb, var(--bg) 72%, transparent) with saturate(180%) blur(20px) and a 1px bottom border var(--line). Active link is --ink, others are --muted, with no underline.
Mobile: slim top bar (wordmark + theme toggle) and a floating bottom tab bar with 16px side margins, bottom max(12px, env(safe-area-inset-bottom)), 64px height, the same glass treatment and labels always visible. Targets are at least 48px. Add bottom padding to views so nothing hides behind it.
No floating dock. Footer: none on desktop views; one line (name + year) at the end of About.
Glass is allowed ONLY on the sticky header, the mobile tab bar and the arrow chip. Content surfaces are solid.
Fallbacks: when backdrop-filter is unavailable or prefers-reduced-transparency is enabled, use solid --surface. Verify text over the header remains AA while content scrolls beneath it.

## Home
<!-- REVIEW: Stage 2.7 keeps view-based navigation while refining the first screen and short readable continuation. -->
Desktop grid: 5 cols identity (left) / 7 cols projects (right), with the first screen sized under the header to leave an 80-120px peek of the next block when the viewport height is at least 800px.
Home no longer has to fit without scrolling. The first screen should fit within the viewport minus the peek; a short below-the-fold area follows. Navigation remains view-based and never depends on scrolling between sections. Never clip the page to force a fit; small windows, zoom, and large text scroll normally.
Left column (top to bottom): location line, name, one sentence, primary "Get in touch" button, account icon row, then a Resume text link only when resume.pdf exists. Remove the portrait tile unless public/assets/me.jpg exists; never use a monogram fallback.
- Location is 14px --muted on the same baseline as the "Selected work" label. The name top edge aligns with the first project tile. Name-to-sentence spacing is 24px, sentence-to-buttons 32px, and buttons-to-icons 24px.
- The name is 600, clamp(3.25rem, 6.4vw, 6rem), line-height 1.0, tracking -0.035em. The sentence is 21px/1.4 in --ink from data.js.
- Primary action is a 48px pill. Secondary actions are text links with a chevron and no underline until hover. Account buttons are 44px circles with --surface fill and no border, labelled through tooltips and aria-labels, and render only when an account URL exists.
Right column: three full-width colour tiles sharing the available height with minmax(180px, 1fr) and max 240px, 16px gap, radius 28px, 32px padding.
Each row is one <a href="#/slug">: a 56px icon only when public/assets/projects/<slug>/icon.png exists, context label, one-line title, one-liner up to two lines, one plain 14px Inter stack line and a 48px arrow chip at bottom right.
Tiles use flat colour plus one soft top-left highlight, a 1px white border at .08 opacity and no shadow or grain. Remove stack chips, initial-letter art and initial-letter fallbacks. Tile hover is brightness +4% only. Entry is a once-only fade and 8px rise with 80ms stagger; nothing else animates on Home.
Mobile Home (390x844): top bar, location line, name, sentence, full-width primary button, account icon row, then three compact project rows. The first screen must show name, sentence, button and at least the top of the first project row. Further content scrolls normally.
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
Desktop 6 / 6 cols, fits 1440x900 and 1280x720. The left column is sticky.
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
Glassmorphism, backdrop-blur except the sticky header, mobile tab bar and arrow chip, gradient text, glows, neon, emoji, an icon in every card header, "01 /" numbering,
monospace decoration or microtext, edge ruler ticks, corner microtext ("Personal portfolio / 2026", "Thoughtfully built..."),
hex-scramble, pointer-following light, floating dock, long single-page scrolling between sections,
3-equal-column feature grids, pill badges everywhere, slogans, parallel triplets,
and the words "thoughtfully", "passionate", "journey", "intersection".

## Performance
LCP < 2.5s on throttled mobile. Video preload="none". Code-split the map and the project view.

## Stage 2.7 Apple-grade pass constraints
The neutral light and dark tokens above are the source of truth. Inter Variable is the only primary typeface.
Minimum text size is 14px everywhere. Content surfaces are solid.
Glass is allowed ONLY on the sticky header, the mobile tab bar and the arrow chip. All fallbacks and reduced-transparency states use solid `--surface`.

## Stage 2.8 glass-polish overrides
1. `backdrop-filter` is used ONLY on the sticky header, mobile tab bar, and arrow chip.
2. Tiles are near-opaque and built from layered light; tile interiors may use restrained analogous colour orbs, but not blur filters.
3. The no-glows/no-blobs ban is lifted for tile interiors ONLY. No refraction or displacement filters are added in this pass.
4. No monospace is used anywhere, including stack lines. Inter Variable is the only rendered typeface.
5. The Home identity block is vertically centred in the space between the Selected work row and the bottom of the tile stack; this replaces the name-top alignment rule.
6. The arrow chip is the only glass surface in page content. When real screenshots exist, revisit refraction as a separate decision.
7. The specified muted context/stack alpha values did not meet 4.5:1 on the required tile colors, so rendered context and stack text use full `onColor`; hierarchy comes from size and weight.

## Stage 2.9 matte tiles and glass arrow chip
1. Home project tiles are matte content surfaces: flat project colour plus one faint `linear-gradient(160deg, rgb(255 255 255 / .06), transparent 50%)` highlight, optional 1px `rgb(255 255 255 / .06)` border, 28px radius, hidden overflow and isolation. No bevel, rim, sheen, specular tracking, inner shadow, cast colour shadow, orb, glow or pointer-following light. Tile hover changes brightness by 3% only; active scales to `.992`; reduced motion removes transitions.
2. Glass is allowed only on the sticky header, mobile tab bar and arrow chip. The arrow chip may use the same-hue soft glow behind it so the translucent surface has something to frost. Real glass tiles are deferred until supplied project screenshots exist behind a translucent panel.
3. The arrow chip is a 48px circle inset 24px from the tile edges. It uses uniform translucent white, a uniform 1px border, one top inset highlight and at most one soft shadow. Hover and keyboard focus expand it leftward into a content-sized pill with the complete `View project` label, the arrow nudged 2px up-right, and a visible tile focus ring. Touch keeps the circle and hides the label. Unsupported backdrop filtering, reduced transparency and reduced motion use solid/fallback states.
4. The Home identity eyebrow is the location line from `site.location`, directly above the name with a 16px gap. The portrait/monogram remains a separate visual above it; the location no longer sits on the Selected work baseline. On desktop the identity block remains centred against the tile stack but is optically high with about 4vh bottom padding; below 1024px the layout stacks normally.
5. Home account icon buttons remain 44px circles. Light theme uses `rgb(0 0 0 / .06)` with `rgb(0 0 0 / .10)` hover; dark theme uses `rgb(255 255 255 / .10)` with `rgb(255 255 255 / .16)` hover. Icon colour is `--ink`, with tooltips, accessible labels and visible focus rings.

## Classic glass owner direction
The owner chose the Stage 2 Home content treatment as the visual foundation and asked for Liquid Glass on the arrow chip. This replaces the Stage 2.9 matte-tile direction for Home only. The current sticky header, mobile tab bar, theme icon button, routes, About/Contact views, tokens, metadata and accessibility behavior stay unchanged.

Home restoration is limited to the identity column, Selected work label/count, account icon style, and project tile content. The identity uses the real portrait when `public/assets/me.jpg` exists and an honest RA monogram fallback when it does not. Bricolage Grotesque is the display face for the Home name, tile titles, view titles, wordmark and contact email; Inter remains the body/UI face; JetBrains Mono is used only for tile stack chips.

Home tiles stay flat project colours. They may have no rim gradient, sheen, specular effect, orb, bevel or cast shadow. The arrow chip is the only Home content glass surface because the ghost initial sits behind it; its only supporting effect is a localized, same-hue soft glow directly behind the chip. The chip may use a real Chromium-only SVG displacement filter when the runtime proves it is visible and stable; all other browsers and reduced-transparency states use the standard frosted chip. Home-only lifted rules: outlined stack chips, ghost initials, initial squircle fallback, RA monogram fallback, and JetBrains Mono stack chips. The old hanging theme control remains banned; the shell keeps its current header theme icon and mobile tab bar.
