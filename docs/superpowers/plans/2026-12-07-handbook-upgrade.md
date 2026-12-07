# Engineering Handbook Upgrade Implementation Plan

> **For agentic workers:** Apply focused independent work to distinct files, then integrate and independently review the full change.

**Goal:** Deliver a trustworthy, usable engineering handbook with practical adoption and repeatable documentation checks.
**Architecture:** Preserve the existing Markdown handbook and GitHub workflows; revise standards, add AI guidance and copyable templates, then validate internal links and formatting in local development and CI.
**Tech Stack:** Markdown, Node.js, npm, GitHub Actions.
**Spec:** [Approved design](../specs/2026-12-07-handbook-upgrade-design.md).

## Constraints

- Work only in the public AcadifySolution/engineering-standards repository and use a focused `codex/` branch from current main.
- Do not claim unverified controls, certifications, metrics or adoption. Do not grant a license or change organization-wide policies.
- Preserve governance and useful guidance. Publish a PR without self-approval, protection bypass or merge.
- Scope exceptions, security requirements and adoption guidance as proposals until owners adopt them.

## Review focus

- Unsafe or overstated claims about PII, prompt injection, compliance or confidentiality.
- Standards presented as enforced without evidence, especially CODEOWNERS and branch rules.
- Failed or irreversible migrations and release rollbacks.
- Internal Markdown links with anchors, spaces, code fences and directory paths.
- A new maintainer's ability to install dependencies, use a template and run the documented checks.

## Tasks

1. Revise existing branching, coding, review and release standards and CODEOWNERS comments to be accurate and actionable. Validate external references and review contradictory language across documents.
2. Write AI-assisted engineering and model-backed application guidance, including human accountability, privacy, RAG access control, prompt injection, evaluation, incident response and primary references. Verify examples do not claim guarantees.
3. Add a concise adoption guide, usable review/release/AI evaluation templates and README entry path; update contributor setup, changelog and discovery wording. State that reuse licensing is undecided.
4. Add local documentation-link validation with meaningful tests for valid, broken, fragment, code-fenced and URL-escaped paths; integrate it into npm scripts and CI. Review lockfile and fresh npm audit results; avoid unsupported claims.
5. Run clean install, documented checks and targeted link-validator tests, review all changes independently, address material findings, recheck repository ownership/public visibility and publish a focused PR. Verify remote Git tree against the tested local tree, attach the PR and inspect Actions checks.
