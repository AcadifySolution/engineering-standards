# Release worksheet

Use for a specific deployment. Before copying externally, confirm reuse
permission. Mark each item **pass**, **fail**, **not run** or **not applicable**
with evidence or a reason; the release owner decides how unresolved risk is
handled under the project's actual policies.

- **Release / environment / owner:** [version, target and responsible role]
- **Scope and affected users:** [change, dependencies and customer impact]
- **Readiness evidence:** [build, review, tests, security and approvals that
  apply; include links and any missing checks]
- **Data and configuration:** [migration compatibility, backup/restore evidence,
  secrets and feature flags if applicable]
- **Rollout:** [procedure, owner, timing, audience and communication]
- **Signals and thresholds:** [baseline, observation period, service-specific
  rollback triggers and who watches them]
- **Recovery:** [rollback or forward-fix steps, data implications, prerequisites,
  decision maker and evidence that the chosen path was tested]
- **Decision:** [go / hold, residual risk, approver and timestamp]
- **Post-release evidence:** [observed behavior, incidents and follow-up owner]

A code revert may not reverse a data migration or an external side effect.
Plan recovery for the actual change. See [release management](../standards/release-management.md).
