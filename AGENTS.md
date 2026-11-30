# Curve Shift public website

## Mainline workflow

Read `CONTRIBUTING.md` before changing or pushing code. `main` is the only long-lived source of truth. Every change lands through a PR into `main`, updated on the latest `main` with conflicts resolved before merge; never direct-push `main` or touch another agent's branch, worktree, or uncommitted work.

This is the public deployment checkout. Keep unpublished drafts, private briefs, research notes, credentials, and local preview content in the separate local authoring project.

Preserve the existing Steady pages in `public/steady/`. Netlify publishes the static `out/` export on pushes to `main`; retain the static export and security headers. Run `npm run typecheck` and `npm run build` before pushing website changes.

<!-- BEGIN:nextjs-agent-rules -->

## Next.js version-specific guidance

Read the relevant guide in `node_modules/next/dist/docs/` before changing framework code. This Next.js version may differ from earlier releases.

<!-- END:nextjs-agent-rules -->
