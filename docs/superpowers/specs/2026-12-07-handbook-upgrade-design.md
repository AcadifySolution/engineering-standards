# Practical engineering handbook upgrade

Status: approved by owner on 2026-12-07. Scope: the public AcadifySolution/engineering-standards repository only.

## Goal

Help an engineer or small team adopt, verify and maintain useful engineering practices, and help visitors discover the handbook through clear, accurate GitHub content. Preserve its Markdown handbook format and repository governance.

## Approaches

1. Cosmetic README improvements alone would improve navigation but leave misleading or unsafe standards in place.
2. **Recommended:** correct material security and operations guidance; add AI-assisted engineering practices and a small adoption kit; improve navigation and validation. This builds on the existing handbook and is independently reviewable.
3. Build a separate documentation website or a policy-enforcement platform. This adds hosting and maintenance without fixing the handbook first.

## Design

- Review and revise the four existing standards to distinguish recommended practices from verified repository settings, avoid unsupported claims, explain risk-based tradeoffs and provide concrete, reviewable actions. Remove claims that masking or prompt formatting guarantees security or compliance; clarify incident response, safe data use and migration recovery.
- Add practical guidance for AI-assisted engineering and model-backed applications: human ownership, untrusted input, data minimization, evaluation, tool permissions, monitoring and failure handling. Explain limits and reference authoritative primary sources where appropriate.
- Add an adoption guide and concise reusable templates: select applicable practices, assign owners, record exceptions and evidence, and copy release/review/AI evaluation checklists. Do not assert company-wide policy adoption or invent metrics.
- Restructure the README around what developers can do first, what is included, how to contribute and the absence of an explicit license. Improve repository-native discovery with truthful keywords and links.
- Verify Node setup, existing formatting/lint and internal links; add a deterministic local link check if needed and ensure CI runs the same documented checks. Review dependency audit results and report unresolved items accurately.
- Work on a `codex/` branch from the latest main, preserve unrelated work, open a focused PR in the same public repository and attach it to the chat. Do not merge, bypass protections, modify shared organization policy or choose a license without an owner decision.

## Acceptance

- All internal documentation links resolve, local lint/format checks pass, and CI checks the same changes.
- Guidance clearly separates recommendation from verified enforcement and does not promise security, compliance, user adoption, rankings or metrics without evidence.
- A new reader can pick a practice, apply the provided template and identify the evidence and ownership needed to assess it.
- PR documents validation, missing license, and checks or external claims not verified.
