# Long-form content rules

These extend the root `AGENTS.md`, which wins on any conflict and holds the rule on truthful claims.
Paths are from the repository root.

- **Long-form pages are Markdown content collections** defined in `src/content.config.ts`:
  `src/content/services/` (one buyer situation per page), `src/content/work/` (case studies) and
  `src/content/blog/` (decision articles). Arabic translations are
  `src/content/ar/<collection>/<same-id>.md`.
- Frontmatter carries the title, description (160 characters at most, enforced by the schema), dates
  and `faq`. YAML values holding `: ` need quotes.
- Blog entries also need a `service` reference and may list up to two `relatedArticles`; related links
  come from these references, never publication order, and drafts never appear in them in production.
  Every service page also links the other services.
- The body is plain Markdown, no raw HTML and no code fences that need highlighting (the CSP and
  `syntaxHighlight: false` rule that out).
- Service pages are laid out from structured frontmatter (`lead`, `fit`, `gets`, `steps`,
  `experience`, `terms`, `faq`) by `ServiceBody.astro`. The last `terms` line also sits under the top
  button, and the optional `proof` line shows beside the first testimonial.
- A `work` entry with `status: draft` builds in dev only and is the way to preview a finished site
  before the work exists.
- **Pictures** are found by file name: `src/assets/content/<services|blog|work>/<id>.png|jpg|webp`
  (16:9, no text in the image), with `imageAlt` in the frontmatter; they feed the hero, cards, JSON-LD
  and og:image. Briefs live in the private `career-ops` repo.
