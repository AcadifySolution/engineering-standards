# Peer review guidance

Review helps find defects and share context. The project owner defines reviewer requirements, expected response times and escalation paths; repository rules determine what GitHub enforces. This guide recommends an independent reviewer, with additional domain expertise for high-impact security, data, infrastructure or AI changes. It does not claim a fixed approval count or service level across projects.

## Author checklist

- [ ] Explain the problem, intended behavior and any compatibility or migration impact.
- [ ] Keep the change reviewable; split independent work when useful, while preserving a complete working change.
- [ ] Provide commands and results for relevant tests, lint and manual checks. Name skipped tests and remaining uncertainty. Coverage targets are project decisions; a percentage alone does not demonstrate meaningful tests.
- [ ] Describe security, privacy, accessibility, operational and rollback implications where relevant.
- [ ] Remove credentials, private data and unnecessary generated files from the diff. If a secret was exposed, follow the incident response process; deleting it from the diff is not sufficient remediation.
- [ ] Request reviewers with the knowledge and access needed, and identify questions or tradeoffs that need a decision.

## Reviewer checklist

1. **Behavior:** Does the change solve the stated problem? Check boundary conditions, failure paths and compatibility with existing callers.
2. **Security and privacy:** Are authentication and authorization enforced for the actual resource? Are secrets, logs, inputs and outputs handled safely? Is sensitive data sent only to approved destinations?
3. **Data and reliability:** Are migrations and concurrency safe? Are timeouts, retries, idempotency, resource limits and recovery appropriate for the operation?
4. **Evidence:** Do tests assert meaningful behavior across important boundaries? Are mocks complemented by appropriate integration or contract tests? Are the reported checks for this revision?
5. **Maintainability and operations:** Can the team understand, deploy, monitor and roll back the change? Are documentation and ownership updated where needed?
6. **AI-assisted changes:** Is a person accountable for reviewing generated code, dependencies, tests and claims? Are prompts, retrieved content and generated output treated as untrusted where relevant?

## Constructive feedback

Describe the observed issue, its impact, and a reproducible case or concrete alternative. Label blocking issues clearly; distinguish suggestions and questions from requirements. Example: `BLOCKER: A caller can fetch another tenant's document by changing its ID. Enforce authorization on the selected document and add a cross-tenant test.`

The author should respond to each blocking issue with a fix or an agreed, recorded decision. If a discussion stalls, involve an appropriate owner and record the outcome in the pull request. Agree locally on response expectations and backup reviewers; do not claim a universal review SLA.

## Merge and recovery

Before merge, confirm the current head, required approvals and status checks in GitHub. The person merging should have authority to do so and know the rollout and recovery plan. Do not self-approve or bypass protections. If a release causes harm, the incident owner should choose the safest mitigation: disable a flag, roll back, roll forward, or use a tested recovery procedure. Data migrations and external side effects can make a simple revert unsafe; record the decision and follow through with verification.
