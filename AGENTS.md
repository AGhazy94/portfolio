# Portfolio Guide

Primary instruction source for Claude Code here, the only coding agent this repo supports. It gives
directions; the code holds the specifics. When a rule names a file, read that file.

**This file is always on.** Everything in it applies from turn 1, to every task, without being
asked for.

## Rule Priority

On conflict: security and correctness > this file > existing patterns in the touched area.

## Searching — ripgrep, never `grep -r`

<!-- always-on -->

- **Text and filenames** → `rg` (`rg --files -g '<glob>'` to find by name). `rg`'s `-r` means
  `--replace`, not recursive — it silently mangles output.
- **Symbols** (definition, callers, references) → the `LSP` tool: `goToDefinition`,
  `findReferences`, `documentSymbol`, `workspaceSymbol`, `incomingCalls`. A rename is
  `findReferences` and then an edit at each site. The TypeScript server covers `.ts` files only —
  `.astro` components are text to it, so use `rg` for them and say so before claiming "nothing else
  references this". Type errors come from `npx astro check`.
- **Fine as-is:** `… | rg foo`, `git log --grep=`, `find -type d`. Nothing enforces this rule;
  every agent is on the honour system.

## Editing Files — Edit/Write by default

<!-- always-on -->

- Use the editor's own edit tools. **Never edit a file through the shell**: no `sed -i`, no heredoc
  rewrites, no throwaway scripts. A mis-aimed shell edit exits `0` and renders no diff.
- Shell is still right for moves, git, running commands and processing binary assets (screenshots
  through `sharp`).

## Code Comments — one line, and only the why

Comment only when the code cannot speak for itself: one short line stating the why, never the what.
No narrative, no restating the code, no section banners. Longer reasoning belongs in the PR.

## Commits and PRs

- Commit titles follow Conventional Commits with an emoji before the type:
  `<emoji> <type>[scope]: <description>`, imperative, 50 characters at most, no period. ✨ feat,
  🐛 fix, ♻️ refactor, ⚡ perf, 💄 style, ✅ test, 📝 docs, 🏗️ build, 👷 ci, 🔧 chore, 🔍 seo. A
  breaking change adds `!` after the type and a `BREAKING CHANGE:` footer.
- PR descriptions come from the diff against the base branch only: one bullet per logical change,
  six at most.

## Non-Negotiable Rules

- No new dependencies without explicit approval. Approved so far: GSAP, and
  `@fontsource/newsreader` + `@fontsource/ibm-plex-sans` (2026-11-28; satori needs their WOFF files for the
  OG image, and they replaced the Space Grotesk, Geist and Instrument Serif packages), `@fontsource/readex-pro` (2026-11-26, Arabic WOFF for the
  `/ar/og.png` card; satori has no bidi, so `rtlLine()` in [src/lib/graphics.ts](src/lib/graphics.ts) lays
  Arabic out word by word), and `knip` (dev only; `npm run knip` finds unused files, exports and dependencies,
  configured in [knip.jsonc](knip.jsonc)), and `@astrojs/markdown-satteri` + `satteri`, pinned to
  the versions Astro installs, for the external-link plugin in
  [src/lib/external-links.mjs](src/lib/external-links.mjs) (new tab, UTM tags on Markdown links).
- **Design source is the 2026-11-19 brand,** written up in the local, git-ignored
  `design-system/portfolio/MASTER.md`; without it, the tokens in
  [src/styles/global.css](src/styles/global.css) are the reference. Reread it before a UI change.
  Where the skill's generic output and the brand design disagree, the design wins.
- **Site rules live beside the site.** Read [src/CLAUDE.md](src/CLAUDE.md) before planning or making
  any change to pages, components, copy, styles, fonts, icons, motion, translations or the contact
  form, and [src/content/CLAUDE.md](src/content/CLAUDE.md) before writing or editing a service page,
  case study or article. Claude Code loads them when it opens a file in those folders.
- **Public claims are true.** Every claim in public copy must be one the commit history backs; no
  invented prices, statistics, testimonials or client stories, and no future project written as
  finished. Public copy lists what Ahmed did and does not add "what I didn't build" disclaimers;
  omission is the rule, never a false or implied claim.
- Static output only — no adapter, no SSR, no UI-framework islands. Interactivity is a small
  `<script>` in the component that needs it.
- `public/` is for files served verbatim (the résumé PDFs), never generated files or images.
  `public/ahmed-ghazy-resume.pdf` is the Product Engineer variant the site links; `public/resume/ahmed-ghazy-<variant>-resume.pdf` holds the AI Engineer,
  Full-Stack Developer, Frontend Developer and Forward Deployed Engineer variants (and a
  Product Engineer alias in `netlify.toml`) for job applications and client messages, unlinked and
  `noindex`. Replace a file whenever its Overleaf project changes.
- **Analytics: cookieless for everyone, cookies only with consent.** Netlify's server-side Web
  Analytics counts traffic with no script. Ahrefs Web Analytics (`PUBLIC_AHREFS_ANALYTICS_KEY`,
  production context only) sets no cookies and stores nothing on the device, so
  [src/components/Consent.astro](src/components/Consent.astro) loads it for every visitor, with no
  banner choice; anything that stores data on the device stays behind consent. Ahrefs Bot Analytics (set up 2026-12-04) reads
  request logs through a Cloudflare Worker in front of Netlify: URL, IP address, user agent, referrer and status
  of every request, no cookies; `/privacy/` covers it under technical information.
  GA4 (`PUBLIC_GA_MEASUREMENT_ID`, production context only in `netlify.toml`) loads through
  [src/components/Consent.astro](src/components/Consent.astro) only after "Accept"; the
  choice lasts 12 months and is asked again when `VERSION` in [src/lib/consent.ts](src/lib/consent.ts)
  is bumped; the first-touch record (localStorage, 90 days, never overwritten by a later campaign) is kept only with
  that consent. Without it, nothing reaches Google and attribution covers only a form sent from the
  entry page. `generate_lead` fires only after Netlify accepts the `fetch`, never on click or on
  `/thanks/`, to both. No form values go to Google or Ahrefs, and the page address they get keeps no query string beyond `utm_*`. Any change here
  updates `/privacy/` (copy in `ui.privacy`) in the same commit.
- **Deploys cost credits.** Each production deploy (a push to `dev`) costs 15 of 300 monthly Netlify
  credits. Test on a PR Deploy Preview, and say so before any push that deploys production.
- Keep changes minimal; avoid unrelated refactors.

## Project Context

- `/about/` (and `/ar/about/`) holds the full About text, the facts, Experience and the
  résumé, carries the `ProfilePage` node, and is where articles link their author.
  The hero links to selected work; the résumé lives in Experience on `/about/`. The mobile header keeps Contact visible.
- Audience: clients first (founders, small teams, agencies, Arabic-market brands), recruiters second.
  Positioning (decided 2026-11-26, retitled 2026-12-04): "Product Engineer · Full-Stack Developer &
  AI Engineer" (`profile.title`; `profile.roles` feeds the Person `jobTitle`). A freelance product
  engineer who takes over stuck web apps and ships the next release, builds MVPs and AI products
  (agents with tools, RAG, AI workflow automation, coding-agent setup), TypeScript and Python.
  **Each title uses its most searched wording, the other kept as a secondary keyword** (Ahmed's rule,
  US Keyword Planner 2026-12-04): "full stack developer" 8,100 a month vs "engineer" 2,900 (hire
  480 vs 20); "frontend developer" and "engineer" 1,300 each, but hire 140 vs 10; "product
  engineer" 3,600 vs "product developer" 590; "ai engineer" 22,200 vs "ai developer" 2,400, though
  "hire ai developer" 590 beats "hire ai engineer" 210, so the AI service page description also
  says "AI developer". Past roles follow the same rule (Ahmed's call, 2026-12-04): Senior Full-Stack
  Developer at Smart Bricks, Frontend Developer at caisy, Stake and Upwork. Product engineer leads (the
  positioning). The full-stack and AI service pages keep their "Hire …" titles.
  Arabic/RTL is one service page, not the headline. The hero carries no employer or location line.
  The site's résumé is the Product Engineer variant; the other variants (AI Engineer among them)
  are for job applications. Python, RAG and agent loops are claimed on Ahmed's word (2026-12-04,
  private projects): as skills only, never with a named client, number or result.
- **This is the 2026-11-19 brand** (midnight, electric blue, sunset orange), built with the
  `ui-ux-pro-max` skill. The design system is the reference; nothing is carried over from earlier
  versions unless the user asks.
- **v1 is frozen** on the `v1` branch and served at `v1.ahmed-ghazy.com` (noindex). Its
  Brittany Chiang-inspired layout, geometry and footer credit are v1 rules only. Do not port them
  here, and never commit later work to `v1`.
- **v2 is frozen** on the `v2` branch (the layout launched 2026-09-24, in its Paper and graphite
  colours from 2026-11-14, live until 2026-11-19) and served at `v2.ahmed-ghazy.com` as a noindex
  archive without analytics. Never commit new work to `v2`.
- "v1" and "v2" name those two archives only, never the current design.
- `dev` → production at `ahmed-ghazy.com`.

## Dev Server

- `npx astro dev --background` (port 4321); manage it with `astro dev stop`, `status` and `logs`.
- In the Claude desktop app, `preview_start` can keep reading launch entries from the project the
  session started in. If `portfolio` is not found, start the server as above and open
  `http://localhost:4321` with `preview_start` `{url}`.
- Headless Chrome clamps windows narrower than ~500px — verify mobile in the browser pane's mobile
  preset, not a headless screenshot.

## Execution Workflow

1. `npm run validate` — `npm test`, `astro check`, `prettier --check` and `knip`. Zero errors.
2. `npm run build` — must pass; it renders every endpoint (OG image, icons, `llms.txt`). Then
   `npm run test:dist` checks the built HTML (form contract, external links, CSP hashes).
3. Touched the head, structured data, robots or sitemap → re-check the built `dist/index.html`.
4. Visual change → verify at 1440×900 and 375px.

## Review Bias

Prioritize correctness, regressions, accessibility, SEO and performance over style.
