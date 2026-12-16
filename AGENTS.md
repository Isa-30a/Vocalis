<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Workflow

- Never push directly to `main`. Create a feature branch and open a pull request; changes reach `main` only through a PR.
- Keep PRs small, around 200–400 changed lines. Split larger features into stacked or focused PRs so they are easy to review.

## Code style

- Use the design system (daisyUI) components and classes directly. Do not build custom replacements for components the design system already provides, and avoid overriding their styles unless there is a concrete reason.
- Avoid duplication. Extract repeated markup into a component and repeated logic into a helper.
- Prefer self-explanatory code. Only comment non-obvious decisions or constraints; do not restate what the code already says.
