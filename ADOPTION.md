# Adopting the handbook

Use this guide to choose a small set of practices for a specific team or
service. Nothing in the handbook establishes that a control is already enabled,
that a team has adopted it, or that a compliance requirement is met.

## Try one practice

1. Choose an actual change. For example, select a pull request that changes an
   API endpoint and its authorization behavior.
2. Read the relevant [review guidance](standards/peer-reviews.md) and complete
   the [pull request review worksheet](templates/pull-request-review.md).
   Identify the actor, behavior, failure paths, reviewer and evidence.
3. Record which checks ran and their results, including any checks that were
   not run. Include links to the change and results where access permits.
4. After review, decide what worked and what needs adjustment. Assign an owner
   and the next review date before treating a practice as a team requirement.

For a release or an AI feature, use the [release worksheet](templates/release.md)
or [AI evaluation worksheet](templates/ai-evaluation.md) alongside the
[release guidance](standards/release-management.md) or
[AI-assisted engineering guidance](standards/ai-assisted-engineering.md).

## Record the decision

The following is an illustrative record, not a statement about a particular
team's current practices. Replace every placeholder with evidence from your own
project and store sensitive records in an appropriate access-controlled location.

```markdown
### Practice adoption decision

- Practice and source: [link to guidance and chosen rule]
- Scope: [team, service and environments]
- Responsible owner: [person or role]
- Approver: [role authorized by the team]
- Start / review date: [dates]
- Required verification: [commands, review or observable evidence]
- Evidence location: [link or access-controlled record]
- Exceptions and expiry: [link to exception record or none]
- Decision and rationale: [what was selected, changed or declined and why]
```

## Handle exceptions and changes

A documented exception makes a trade-off visible; it does not bypass the
project's actual approval or security requirements. Record its owner, scope,
reason, risk, compensating controls, approval, expiry and review date. If a
control cannot be checked, label it **unknown** and give an owner a next action.
Do not mark an item complete merely because it appears in a template.

For an example, see the [decision and exception worksheet](templates/adoption-decision.md).
Use [governance](GOVERNANCE.md) to propose changes to the handbook itself, and
check each target repository's actual rules and protected environments before
claiming a practice is enforced.

## Adapt carefully

Apply additional legal, data protection, contractual and organizational
requirements as appropriate to the actual system and jurisdiction. Avoid copying
real credentials, personal information or private incident details into public
issues or examples. For external copying or redistribution, first obtain the
owner's permission: this repository does not currently include a license.
