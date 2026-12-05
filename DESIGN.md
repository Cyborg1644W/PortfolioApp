# Design spec

## Viewer model
1. Proof before claims: product visuals beat adjectives.
2. Specific beats clever: "Forecasts Philippine household spending" beats any slogan.
3. Recognition beats reading: app icons, device frames and real UI are understood instantly.
4. One primary action per screen.
5. Honesty reads as trust: keep labels like "Bootcamp capstone · 2025".
6. The page ends on the easiest possible way to contact me.

## Identity: the page is monochrome, colour belongs to the work
UI chrome is neutral. Each project supplies its own colour (project.color), sampled from its icon
(pick the most saturated dominant colour; tell me if it's muddy). No site-wide accent colour.
Choose onColor (light or dark text) per project to pass WCAG AA 4.5:1.
If no icon exists yet, use a neutral placeholder colour and mark it TODO.

## Tokens (CSS variables in src/styles.css; Tailwind theme reads them)
Light: --bg #F5F5F2  --surface #FFFFFF  --ink #111111  --muted #5C5C56  --line #E1E1DA
Dark:  --bg #0E0E0D  --surface #171716  --ink #F2F2EE  --muted #A3A39B  --line #2A2A27
Default follows prefers-color-scheme; the toggle persists the choice. Verify AA on every text/background pair.
Primary button: ink fill, bg-coloured text, 52px tall, 14px radius. Secondary: 1px ink outline.
Links: underlined, 2px thickness, 4px offset. Focus ring: 2px ink + 2px offset (white on dark panels).
Radius: project panels 32px, cards 20px, media 14px, app icons ~22% squircle.
Shadows: none, except media on panels: 0 24px 48px -24px rgb(0 0 0 / .35).

## Type (self-host via Fontsource; remove the Google Fonts request)
Display: Bricolage Grotesque variable, weight 700, tracking -0.035em.
Body: Instrument Sans 400/500/700, 17px / 1.6, max 62ch.
Mono (stack chips only): JetBrains Mono, 12px.
Name: clamp(3.75rem, 13vw, 10.5rem) / 0.88, two lines.
Section titles: clamp(2.25rem, 6vw, 4.5rem) / 1.
Nothing under 14px except mono chips. No all-caps microtext labels.

## Layout
One scrolling page with anchors #work, #about, #contact.
Container 1240px; side padding 20px mobile, 48px desktop. Section spacing clamp(80px, 12vw, 168px).

### Header
Sticky, solid --bg, bottom border appears after scroll. No blur. Remove the floating dock.
Left: "Reindel Andrada" wordmark in the display font (no avatar circle).
Right: Work, About, Contact + theme toggle. Highlight the current section while scrolling.
Mobile: wordmark, toggle, menu button opening a full-screen sheet (focus trap, Esc closes).
Keep the pull-cord toggle on desktop only as the one playful detail; on touch it is a plain button.

### Hero
Desktop: 7 cols text / 5 cols portrait. Mobile: portrait is an 88px rounded square beside the small line.
- Small line: "Taguig, Philippines" + availability ONLY if data.js has it.
- The name, then ONE sentence (max 22 words), then buttons.
- Draft sentence // REVIEW: "I'm a computer science student at TUP in Taguig. I build machine
  learning and app projects, and I'm studying AI security."
- Buttons: primary "See my work". Then Email (mailto + copy), Resume (only if resume.pdf exists), GitHub as text links.
- Portrait: public/assets/me.jpg, 4:5, 14px radius, natural, no filters, eager loading.
  If missing: a large display-font monogram "RA" on --surface (not a grey box).
- Project strip directly below: one tile per project (project colour fill, icon 56px, title, one-liner).
  Each tile scrolls to its Work panel. Desktop: 3 across. Mobile: horizontal scroll-snap with the next tile peeking.
- Mobile first screen (390x844) must show: name, sentence, primary button, top of the project strip.

### Work
Section title // REVIEW: "Things I've built". All three projects visible at once. No selector.
Each project is a full-width colour panel (project.color): min-height 560px desktop,
padding clamp(24px, 4vw, 56px), overflow hidden. The text column is always on the left (consistent scan line).
Media varies by project.kind so the three panels do not look identical:
- web: wide browser frame bleeding off the bottom-right of the panel, cover image inside.
- mobile: 1-3 phone frames in a staggered row (centre one raised 24px), from screens[]. Frames are CSS, not baked-in mockups.
- vision: looping muted video in a rounded frame (cover image if no video). Pause when off-screen; poster only under reduced motion.
Default kinds (confirm from data.js, flag // REVIEW): EconoMind = web, Pawi = mobile, From gesture to text = vision.
Text column: icon 64px + label ("Machine learning · Bootcamp capstone, 2025"), title (display font, clamp 2.5-5rem),
one-liner (20px; what it does and for whom), stack chips, then buttons.
Buttons, each ONLY if the link exists: "Read the case study" (primary), GitHub, Live demo,
Google Play (official badge from public/assets/badges/ only, never a made-up one).
Fallbacks: no icon = rounded square with the project initial. No cover = oversized title + chips.
Never a grey placeholder box.
Hover: media lifts 6px (300ms). The whole panel opens the case study through a real <button>.

### Case study (side sheet)
640px on desktop, full-screen on mobile. Focus trap, Esc closes, focus returns to the trigger,
body scroll locked, deep-linkable via #economind / #pawi / #gesture-to-text, browser back closes it.
Contents: Problem / Purpose / Solution; screenshot gallery (scroll-snap, alt text required);
then the existing technical specs (languages, architecture, data structures) and security considerations.
Keep "documented implemented behaviour" visibly separate from "security considerations".

### About
Display title "About". 2-3 short first-person paragraphs from data.js. Education as one entry.
Certificates as plain list rows with hairline dividers (title, issuer, year, link).
Tools as a single line of text (Python, C++, Java, Mathematics). No skill bars or percentages.
The map becomes a lazy-loaded "Where I study" disclosure at the bottom (keep keyboard operability and attribution).

### Contact
Email as a huge display-font link (clamp(2rem, 8vw, 6rem)) with a copy button (success/failure feedback).
Below: GitHub, LinkedIn, Resume as plain text links with arrows. Availability sentence only if data.js has it.
Footer: one line, name + year.

##
