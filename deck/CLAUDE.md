# The beginner's guide to AI in the newsroom: deck rules

Kind: Work
Audience: Guardian journalists with almost no experience of AI or confidence with it. Presented by Chris in a one-hour session (45 minutes of content, 15 of questions).
Voice: plain instructional, spoken aloud by Chris. Short sentences, no jargon, never patronising.
Design: Guardian (the deck kit below)

## This deck

- Running order: cover, governance (AI principles, editorial code, four
  tenets, desk guidelines; summaries of Chris's text), part one (the tools you can use and
  the rules), part two (where we are now: seven slides imported verbatim
  from the AI working group deck, ../../ai-working-group on GitHub as
  peter-guillam123/ai-working-group), part three (using an LLM: the
  Gemini app, starting with models and thinking; advice is leave it on
  Auto), part four (searching with AI: AI Overviews and AI Mode, Gemini in
  Chrome, Gemini in YouTube), part five (working with data and documents:
  Gemini Notebook, then Gemini in Sheets; the longest part), questions.
- Imported slides keep their words. Their styles sit in styles.css in a
  block marked "Imported from the AI working group deck", before this
  deck's own additions so ours win where they overlap.
- The content for part one and part two comes from the written guide in
  the folder above (`../js/site.js`, `../js/entries.js`). Keep facts
  consistent with it, especially the privacy wording: content is not used
  for training outside the Guardian's domain and conversations are not
  reviewed outside it. Don't overstate it.
- Examples are national or international, never local news.
- Screenshots are placeholders until Chris supplies real ones.
- Videos go in `videos/`: crop off browser chrome (tabs, bookmarks, address
  bar), encode H.264 CRF 22, 30fps, no audio, `+faststart`, plus a `.jpg`
  poster. Check every frame for anything internal before committing: the
  repo is public. `deck-video.js` plays a video when its slide is active.
- The title is "The beginner's guide to AI in the newsroom", sentence case
  (Chris capped "beginner's" down on 23 November 2026).

This repo is the second-edition Guardian deck kit. Three files are load-
bearing and shared across every deck built from it; one file is yours.

- `deck-stage.js` — the `<deck-stage>` web component. **Never edit.**
- `styles.css` — the entire design system: fonts, tokens, materiality,
  chrome, every slide component, all motion keyframes. Extend it only by
  adding new components at the bottom; don't fork per-slide styles into
  the HTML.
- `grid-overlay.js` — a Müller-Brockmann grid instrument. Press **G** to draw
  the column + baseline grid the deck is built against. **Rarely needs editing**;
  it reads the `--grid-*` tokens from `styles.css`. Off by default, changes
  nothing — it exists to *verify* alignment, not to alter it.
- `motion.js` — the choreography engine. **Rarely needs editing.** It
  numbers folios, fills the progress seam, splits `[data-split]` titles
  into masked words, replays `[data-fx]` reveals on every slide visit,
  runs `[data-count]` count-ups, types `.typed` prompts and draws the
  `.ax-line` chart. It choreographs the already-active slide at startup
  (the stage's first `slidechange` fires before this script runs — don't
  "fix" that).
- `index.html` — the deck. **Markup only.** It currently holds one slide
  per pattern with instructive placeholder copy; replace the words, keep
  the grammar, delete what you don't use.

## Non-negotiables

1. **The user's words are sacrosanct.** Copy goes in verbatim. If a line
   reads badly, propose the change and wait — never silently edit. When
   reworking the presentation of an existing deck, prove word-parity with
   a token diff of the visible text, old vs new.
2. **Images dissolve; they are never wiped.** `data-fx="photo"` only.
3. **Vary the slide shapes.** Never run the same boxed-card layout more
   than twice in a row — mix ledgers, diptychs, triptychs, open text
   blocks, conversation rails.
4. **One italic `<em>` word per title** — red on paper slides, yellow on
   ink. It's the deck's punctuation; two is noise.
5. **Verify before declaring done.** Serve locally, step through every
   slide at 1920×1080, screenshot, check for overflow and console errors.
   Cmd-P → Save as PDF must also produce complete slides (print CSS
   forces final animation states — keep new animated elements covered by
   the `@media print` block if you add any).

## The grid

The deck sits on a Müller-Brockmann modular grid, defined once in `styles.css`
`:root` and read by the chrome, the card gutters and the overlay alike — one
source of truth, so content and grid can never drift:

| token | value | meaning |
| --- | --- | --- |
| `--grid-margin` | 120px | side margins (the `.rule-band` and folio align here) |
| `--grid-top` / `--grid-bottom` | 100 / 80px | top / bottom margins of the type area |
| `--grid-cols` | 12 | columns |
| `--grid-gutter` | 24px | gutter — a 3-up row on this gutter lands on exactly 4 + 4 + 4 columns |
| `--grid-baseline` | 12px | vertical rhythm unit (major line every 3rd = 36px) |

Place multi-column content on column lines: a 3-up uses `gap: var(--grid-gutter)`
(→ 4 + 4 + 4), a 2-up on the gutter splits 6 + 6. Press **G** while previewing
to check it. But the grid is **an aid, not a law** — keep deliberate spacing
where it earns its place (a generous gap that holds an arrow gutter, a calm
contents page). Snap where it helps; don't flatten what's hand-tuned.

**Take the discipline, not the dogma.** The grid's source skill also prescribes
white paper and a sans-serif and bans warm tones — those rules target exactly
the Guardian look this kit *is*. We keep the cream paper, the Guardian blue /
red / yellow / green, and the serif display type. Grid yes; palette and type
no.

## The motion grammar

Elements opt in with `data-fx` and an inline `--d` delay:

| attribute | effect |
| --- | --- |
| `data-fx="rise"` | fade up 22px — the workhorse |
| `data-fx="fade"` | plain fade |
| `data-fx="photo"` | photographic dissolve; child `img` settles from 1.04× |
| `data-fx="pop"` | spring scale-in (timeline nodes) |
| `data-fx="spring-up"` | spring rise (speech bubbles, chat) |
| `data-fx="bar"` / `"bar-v"` | rule draws across / down |
| `data-fx="ghost"` | the openers' ghost numeral drift |

Titles take `data-split` (+ optional `data-split-base`, `data-split-step`)
for the masked word-by-word reveal. Figures take `data-count`,
`data-count-suffix`, `data-count-delay`, `data-count-dur`. Typed prompts
are a `.typed` span inside `.prompt-text` with optional `data-typo`
(typed wrong first) and `data-fix` (the correction, which must appear in
the text), plus `data-type-delay`.

Stagger delays by hand, roughly 100–130ms apart, kicker at ~60ms, body
content from ~200ms. Choreography replays automatically on every visit.

Accessibility is free if you stay in the grammar: no JavaScript means
nothing hides, `prefers-reduced-motion` gets a static deck.

## Conventions

- Footers: write `<span class="num">01 / NN</span>`; motion.js renumbers.
- Section openers' ghost numerals (`.chapter-ghost`) match agenda numbers.
- Images go in `images/`; reference as `images/name.jpg`. Replace the
  inline SVG placeholders.
- The deck lives in `deck/` of the 50-simple-ai-tips repo for now. Hosting is still to decide.
- Keep a reverse-chronological changelog in `README.md`, written in the
  deck owner's voice — what was built and why, updated with the work.
