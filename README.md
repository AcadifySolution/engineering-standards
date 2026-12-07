# Engineering Standards: Git, Code Review, Releases and AI

A practical Markdown handbook for engineers and teams who want to make software
changes easier to review, release and maintain. It offers a starting point for
Git workflows, secure coding, peer review, release planning and AI-assisted work.
Choose practices that fit your service and confirm which controls are actually
enforced in each repository.

## Start with one pull request

1. Pick an active change and read the [review guidance](standards/peer-reviews.md).
2. Use the [pull request review worksheet](templates/pull-request-review.md) to
   record the change's risks, verification and unresolved decisions.
3. Ask the relevant reviewer to check the evidence and record the outcome.
4. After the change, use the [adoption guide](ADOPTION.md) to decide which
   practices should become a team norm and who will maintain them.

For a deployment, start with the [release worksheet](templates/release.md).
For a model-backed feature, use the [AI evaluation worksheet](templates/ai-evaluation.md)
and [AI-assisted engineering guidance](standards/ai-assisted-engineering.md).
Templates are starting points: adapt them to the change and mark non-applicable
items with a reason rather than claiming checks were performed.

## Explore the handbook

| Need                                                  | Guide                                                           |
| ----------------------------------------------------- | --------------------------------------------------------------- |
| Create a branch and prepare a change                  | [Git workflow](standards/branching-git.md)                      |
| Design and review code with security in mind          | [Coding and security practices](standards/coding-practices.md)  |
| Review a change                                       | [Peer reviews](standards/peer-reviews.md)                       |
| Plan a release and recovery                           | [Release management](standards/release-management.md)           |
| Work with coding assistants and model-backed features | [AI-assisted engineering](standards/ai-assisted-engineering.md) |
| Agree ownership, scope and exceptions                 | [Adoption guide](ADOPTION.md) and [governance](GOVERNANCE.md)   |
| Contribute a correction                               | [Contributing](CONTRIBUTING.md)                                 |
| Report a security issue privately                     | [Security policy](SECURITY.md)                                  |

Guidance is a proposed baseline, not proof that a GitHub protection, production
control, certification or policy is in place. Repository maintainers must
inspect actual settings and assign owners before relying on them. The handbook
is not legal, regulatory or security certification advice.

## Contribute and validate

Use a supported Node.js version from [`package.json`](package.json), then run:

```bash
npm ci
npm run lint
```

See [Contributing](CONTRIBUTING.md) for the review process and local checks.
The repository's GitHub Actions workflow checks documentation changes; a green
check does not establish the correctness of every engineering recommendation.
[Discovery guidance](DISCOVERY.md) explains how to share and measure a public
project without overstating results. The historical [maintenance record](MAINTENANCE.md)
describes an earlier scoped review, not the current state of every project.

## License and reuse

This repository currently has no standalone license, and its package metadata
says `UNLICENSED`. Public visibility alone does not grant permission to copy,
adapt or redistribute the material. Ask the owner about reuse terms before
using these documents outside an authorized context.

Built by [Acadify Solution](https://acadifysolution.com).
