# Protecting `main` in GitHub

The repository documents define the process, but only GitHub settings can enforce it. The repository owner must apply these settings because automation tokens do not have owner/admin rights.

## Plan availability

Rulesets and protected branches are available on GitHub Free for public repositories. For private repositories in a GitHub Free organization, GitHub requires a paid organization plan such as Team, or the repository must be made public. If the Rulesets page is unavailable in a private repository, there is no server-side workaround on the Free plan; the workflow remains a binding process rule until the plan or visibility changes.

## Owner setup

1. Open the repository on GitHub and go to **Settings → Rules → Rulesets** (`/settings/rules`).
2. Click **New ruleset → New branch ruleset**.
3. Name it `main-pr-only` and set enforcement to **Active**.
4. Target the exact branch `main` (or the default branch only if it is `main`).
5. Leave the bypass list empty. Do not add users, teams, GitHub Apps, or agent accounts as routine bypass actors. In a genuine emergency an owner can temporarily disable the ruleset, then re-enable it and link the incident in the follow-up PR.
6. Enable these rules:
   - **Restrict deletions**
   - **Block force pushes**
   - **Require a pull request before merging**
   - Set required approvals to `0` for a solo/agent workflow where the PR itself is the control point, or `1` if every PR must wait for human review.
   - Enable **Require conversation resolution before merging** if review threads must be settled explicitly.
   - Do not enable required status checks until the checks exist and are reliable. When they do, require the exact CI checks and require branches to be up to date before merging.
   - Only require linear history in repositories that always squash or rebase merge. Do not enable it where a documented release flow requires merge commits.
7. Save the ruleset.
8. Open **Settings → General → Pull Requests**:
   - Keep **Allow squash merging** enabled for normal PRs.
   - Disable merge-commit and rebase merging unless repository documentation explicitly requires them. Soul Debt keeps merge commits for approved integration-release PRs.
   - Enable **Automatically delete head branches**.
9. Open **Settings → General → Default branch** and confirm it is `main`. If a repository still uses `dev` as its default, first merge or close the migration PR into `main`, then switch the default branch and retire `dev`.

## Operational check

After the ruleset is active, open a small test PR from a disposable branch. Confirm that:

- the PR is required before merge,
- direct pushes to `main` are rejected,
- force pushes and deletion of `main` are rejected,
- normal PRs can still be squash-merged by the intended owner/agent workflow.

Record any emergency ruleset disablement or bypass in the follow-up PR so the audit trail stays complete.
