# Site code rules

These extend the root `AGENTS.md`, which wins on any conflict. Paths are from the repository root.

## Copy, pages and languages

- **Interface copy lives in `src/data/profile.ts`**: the home page and every interface string (copy,
  experience, projects, About, the statement, and `ui`: form labels, choices, errors, nav, section and
  card labels). Components render it; never hard-code copy in markup. `about`, `ui.footer.credit`,
  `ui.contact.intro` and `ui.contact.failure` use `[text](url)` and `**text**`, parsed by
  `src/lib/inline.ts` for both the page and `llms.txt`. Long-form pages follow
  `src/content/CLAUDE.md`.
- **English and Arabic.** English is at the root, Arabic under `/ar/` (Astro i18n, `src/i18n/`).
  Components read copy through `useCopy(Astro.currentLocale)`, never `data/profile` directly, and send
  internal links through its `href()`, which keeps a link in Arabic only where that page exists.
  Interface strings are translated in `src/i18n/ar.json` (`{ "path": { "en", "ar" } }`; dev lists what
  is missing at `/i18n/ar.todo.json`; a changed English string shows in English until it is translated
  again). `locales.ar.published` in `src/i18n/locales.mjs` gates production; dev and previews always
  build Arabic, and publishing fails the build while any string is missing. Arabic is published since
  2026-11-26: an inline script in `src/layouts/Layout.astro` sends `/` to `/ar/` when a visitor arriving
  from outside the site has a browser that prefers Arabic, never by country (a Netlify `Language`
  redirect did this until 2026-11-29, but its edge cache ignored the cookie). The header's language
  switch sets the `nf_lang` cookie (listed in `/privacy/`) so a picked language wins. Layout uses
  logical utilities (`ms-`, `pe-`, `start-`, `text-start`), never `ml-`/`pr-`/`left-`; forward chevrons
  add `rtl:rotate-90`. Arabic is set in Readex Pro (Arabic glyphs only, Latin falls through to the
  brand faces) with no tracking and taller display line-heights.
- **Every page renders through `src/layouts/Layout.astro`**, which owns the title, description,
  canonical, OG/Twitter tags, icons and JSON-LD. No ad-hoc meta tags in a page. Collection pages go
  through `src/layouts/ContentPage.astro`, which wraps Layout, adds the breadcrumb, FAQ block, contact
  form and the `BreadcrumbList` and `FAQPage` nodes; each route adds its own `Service`, `Article`,
  `CollectionPage` or `WebPage` node.
- Absolute URLs come from `Astro.site`, never a hard-coded domain.
- **Generated files stay generated.** `/og.png`, the favicons, `robots.txt` and `llms.txt` are
  endpoints in `src/pages/`; change the data or `src/lib/graphics.ts`, never drop a static copy into
  `public/`.
- Icons go through `src/components/Icon.astro` (Iconify JSON sets); never ship a raw `.svg`. The one
  exception is the logo: `src/lib/mark.ts` draws the "AG." mark for the header, favicons, touch icons
  and OG card from one path. Images go through `astro:assets` from `src/assets/`.
- **External links** get `target="_blank" rel="noreferrer noopener"` and a visually hidden
  ` (opens in a new tab)` span inside the link — never an `aria-label` that replaces the visible
  text.

## Look

- **Brand colours split 60/30/10** (decided 2026-11-19): midnight black `#090A10` is the page (60%),
  electric blue `#2F6BFF` the second colour (30%, as tone and accent: the deep navy Services and
  Contact bands with their blue edge and glow, navy cards, rules, large accent words), sunset orange
  `#FF7A1A` the loud one (10%: primary buttons, the header Contact pill, the active nav line). Orange
  never carries text or a button on blue (1.72:1; the logo's full stop is the one exception), and
  orange buttons carry midnight text (white on orange fails AA).
- **Colours are pinned.** `src/styles/global.css` clears Tailwind's OKLCH palettes
  (`--color-*: initial`) and defines semantic sRGB hex tokens (`bg`, `surface`, `fg`, `body`, `muted`,
  `accent`, `brand`, `band`, `loud`, …). The values live in `src/lib/tokens.mjs` too (satori and the
  `theme-color` meta read it); change both, or `npm test` fails. Use the tokens; there is no `slate`.
  Muted text is `text-muted` (WCAG AA on every surface). Bands use the `band-section` utility (navy
  `#0F1A3A`, a 2px brand-blue top edge, a faint glow): never a bright blue fill behind text, because
  only pure white passes on it and the text loses its hierarchy (2026-11-19 feedback). The contact form
  sits in a `surface-2` panel on the band. Small links use `accent` (`#6D97FF`); the exact brand blue
  only carries large text, rules and fills. Every text pair must pass 4.5:1 and every field border 3:1.
- **One dark scheme, no theme toggle.** `color-scheme: dark` on `<html>`; the old `theme` storage
  key is removed on load. Content illustrations are drawn in the brand palette (midnight, navy
  panels, blue outlines, one orange accent); new ones follow the prompt in the design system.
- **Fonts** (Ahmed's pick, 2026-11-28) load through the Astro Fonts API (Fontsource provider):
  Newsreader for display headings, IBM Plex Sans for body and UI. The one blue accent word
  (`type-accent`, `profile.offerAccent`) is Newsreader's own italic, never a second display face. Use
  Google Fonts directly only when a font isn't on Fontsource, and add its origin to the CSP.
- **The pages should read as authored, not generated** (2026-11-28, after a slop checker flagged the
  home page): no status pill, no centred hero stack, no glow behind the hero, no grid of equal icon
  cards. The hero is left-aligned beside the portrait, and work, services, experience and writing are
  rows that carry real facts (client, dates, stack).
- **Motion is GSAP, loaded through `src/lib/with-motion.ts`**, which skips the download under
  `prefers-reduced-motion` and waits for load and idle so it never delays LCP. Animate only `transform`
  and `opacity`, at most 2 elements per view, and never set a dimmed start state on content far below
  the fold (it fails the contrast audit before anyone sees it). The one exception is the phone
  Experience disclosure, which transitions `grid-template-rows` (0fr ↔ 1fr). Never animate `height`
  itself.
- **Tailwind v4 renamed the bare utilities.** v3 `rounded` is v4 `rounded-sm`, v3 `backdrop-blur`
  is v4 `backdrop-blur-sm`. The design is flat: no shadows; the only gradient is the bands' faint top
  glow. The important modifier is a suffix: `opacity-100!`.

## Contact form

- **Contact form is Netlify Forms.** Keep `name="contact"`, `data-netlify="true"`, the hidden
  `form-name`, the `netlify-honeypot` field, the `email` input name (it sets Reply-to) and the
  hidden `subject`. It must work without JS (posts to `/thanks/`); with JS it submits with
  `fetch`. The CSP allows `form-action 'self'` only. The optional selects (`project-type`,
  `budget`, `timeline`) come from `ui.contact.choices`; the form renders on the home page and at the
  end of every collection page with identical fields, so Netlify sees one form. A hidden `page`
  field carries the path it was sent from, and the hidden `first-*` fields carry first-touch
  attribution (UTMs, landing path, referring domain) from `src/lib/attribution.ts`, filled at submit
  time.
