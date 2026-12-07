# Git branching and commit guidance

This guide offers a starting point for teams using GitHub and short-lived branches. A project owner should record the adopted workflow, allowed exceptions and actual branch rules in the project repository. This guide does not configure protection or establish that a rule is enforced.

## Branch and integrate

1. Start from the latest default branch and make a focused change. Use the repository's naming convention; examples include `feat/search`, `fix/token-refresh`, `docs/setup`, `hotfix/login` and `codex/review-checks`.
2. Keep branches small and integrate frequently. For work that cannot be delivered in one change, agree on safe increments, compatibility and, where useful, feature flags. A three-day target may suit some teams, but choose a cadence appropriate to the work.
3. Open a pull request describing the behavior, risks and verification. Link the relevant issue when one exists. See [peer review guidance](peer-reviews.md).
4. Before merging, confirm the current base branch, required reviews and checks in GitHub. Follow any repository rules and do not bypass them. Where a control is not configured, record the verification actually performed and the reason.
5. Merge with a method supported by the repository and team. Delete a merged branch only after confirming it is no longer needed by another contributor or release.

## Updating a branch safely

Fetch the current base before integrating upstream changes. Rebase or merge according to the project's history policy. Rebase rewrites commits; coordinate before rebasing a shared branch. If rewriting a published branch is authorized and necessary, `git push --force-with-lease` can guard against overwriting an unexpected remote update, but it does not replace checking the branch and coordinating with collaborators. Never force-push a protected or shared branch contrary to repository rules.

```bash
git fetch origin
git switch feat/search
git rebase origin/main
```

Resolve conflicts and rerun relevant checks after integration. Replace the example branch and base with the actual names.

## Reviews and protection

As a starting practice, obtain an independent review for behavior changes, with security, data or infrastructure expertise when risk warrants it. Agree on the review count and required checks for each project. Review availability and merge permissions are configured separately from this document; verify them in the repository rather than assuming a particular rule or test exists. See [GitHub's branch protection documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

## Commit messages

Use a descriptive, imperative summary. Teams may adopt [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) to make change intent easier to scan:

```text
feat(search): add source filtering
fix(auth): reject expired tokens
```

For a breaking change, describe the affected interface and migration in the commit or pull request. Automated versioning or changelog generation should only be claimed where a project actually configures it. For a squash merge, ensure the final message describes the complete change.
