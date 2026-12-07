# Curve Shift public website

## Mainline workflow

Read `CONTRIBUTING.md` before changing or pushing code. `main` is the only long-lived source of truth. Every change lands through a PR into `main`, updated on the latest `main` with conflicts resolved before merge; never direct-push `main` or touch another agent's branch, worktree, or uncommitted work.

This is the public deployment checkout. Keep unpublished drafts, private briefs, research notes, credentials, and local preview content in the separate local authoring project.

Preserve the existing Steady pages in `public/steady/`. Netlify publishes the static `out/` export on pushes to `main`; retain the static export and security headers. Run `npm run typecheck` and `npm run build` before pushing website changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
