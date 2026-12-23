# CLAUDE.md

> Instructions for Claude Code in this workspace.

**[AGENTS.md](AGENTS.md) is the source of truth** for coding behaviour and constraints, and wins on
any conflict. It is imported here, so it is in context from turn 1:

@AGENTS.md

## Runtime Verification

- SEO and accessibility checks: build, then read `dist/index.html`; Lighthouse against the dev
  server reports one false failure (the dev toolbar's "Learn more" link) that production does not
  have.
