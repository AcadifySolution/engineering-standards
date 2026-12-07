# Changelog

All notable changes to the Acadify Solution Engineering Standards repository are documented here.

## [Unreleased]

### Changed

- Reworked the handbook as an adoptable starting point with an explicit distinction
  between recommendations and verified controls.
- Revisited Git, review, coding/security and release guidance to remove claims of
  blanket enforcement and clarify risk-based decisions and recovery.
- Added guidance for AI-assisted engineering and model-backed applications,
  including evaluation, permissions, data handling and human oversight.
- Added a first-use adoption guide and worksheets for review, release, AI
  evaluation and documented exceptions.
- Made local contribution checks and the absence of an explicit license clearer.

### Migration notes

Teams using earlier handbook text should compare the revised practices against
actual repository rules, service risks and existing approvals before changing
local policy. Previously stated fixed approval counts, coverage targets,
release thresholds or security guarantees should not be treated as evidence of
actual enforcement. Record any team-specific decisions, owners and exceptions
with evidence using the adoption worksheet. Licensing remains undecided; request
permission before external copying or redistribution.

## [1.1.0] - 2026-09-30

### Improved

- Refreshed the README around discoverability, onboarding, quality gates, and ownership.
- Tightened CI installation to use `npm ci` for reproducible dependency installation.
- Added explicit read-only GitHub Actions permissions and workflow concurrency.
- Improved pull request and issue templates around evidence, migration impact, and ownership.
- Added governance and contribution guidance for the handbook.
