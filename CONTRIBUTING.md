# Contributing

## Trunk-based workflow (binding)

1. `main` is the only long-lived integration branch and the source of truth for production and device builds.
2. Every change lands through a pull request into `main`, including solo work and agent work. Never push or commit directly to `main`.
3. Use one short-lived branch per concern: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`, `docs/<slug>`, or an agent branch such as `devin/<session>-<slug>` / `codex/<slug>`.
4. Before merge, update the branch onto the latest `main` and resolve conflicts on the PR branch. Do not use `main` as a conflict-resolution scratch branch.
5. Keep each PR small and focused. The PR body must say why the change exists and include verification evidence.
6. Merge only when the PR is conflict-free and required checks are green. Until CI exists, include local verification evidence in the PR body.
7. Squash-merge normal PRs and delete the head branch after merge unless repository-specific release documentation explicitly requires another strategy.
8. Do not create long-lived `dev`, `develop`, `release`, or integration branches unless a repository document explicitly names the branch, its owner, and its merge path back to `main`.
9. Never force-push or delete `main`.

## Parallel agents

Each person or agent owns its branch and worktree. Never commit, rebase, reset, delete, or reuse another session's branch or uncommitted work. If unowned work appears in a checkout, stop and identify the owner before touching it.

## Enforcement

GitHub-side protection is configured by the repository owner using `docs/github-main-protection.md`. Until that ruleset is active, this document remains binding process policy for every human and agent.
