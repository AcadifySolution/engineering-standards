# Release and version management

A release plan connects a specific artifact to its intended audience, verification, rollout owner and recovery procedure. Deployment and feature exposure can be separate; use flags or staged rollout where they reduce risk, with an owner and removal plan. The project should document its actual process and constraints.

## Versioning

For a public versioned interface, [Semantic Versioning 2.0.0](https://semver.org/) is a useful convention: increment major for incompatible public API changes, minor for compatible functionality, and patch for compatible fixes. Major version zero denotes initial development; stability expectations for individual releases should be stated explicitly. An internal service or artifact may use a different versioning scheme if consumers and compatibility guarantees are documented.

## Plan a rollout

1. Identify the artifact and source revision, release owner, affected users and dependencies. Document compatibility and the changes users need to make.
2. Choose rollout stages appropriate to traffic and risk. Define observation windows, meaningful error and latency signals, thresholds, minimum sample sizes and an owner before exposure. Avoid universal percentages or automatic rollback thresholds without a baseline.
3. Confirm flag defaults, targeting, behavior if the flag service fails and a cleanup date. Flags are optional tools, not a substitute for compatible migrations or authorization.
4. Decide who can pause or stop the rollout and how to verify its state. Record evidence and communicate status through the team's agreed channels.

## Pre-release checklist

- [ ] Identify the tested artifact, environment, configuration and release owner. Verify applicable required checks and approvals on that revision.
- [ ] Test important success and failure paths, including security and access controls. Record skipped checks and unresolved risks rather than claiming unsupported coverage.
- [ ] Review dependency and security findings according to their applicability and the team's policy. Document accepted exceptions, owner and review date.
- [ ] Rehearse data changes against representative synthetic or properly authorized, sanitized data. Assess locking, compatibility, backup restoration and forward recovery. Do not copy production data without the appropriate permissions and controls.
- [ ] Verify monitoring and alert routes for the behavior being changed, and establish a baseline for comparison. Ensure the operator can identify the deployed version.
- [ ] Prepare user-facing migration notes when behavior or interfaces change. Ensure rollback or mitigation steps have an owner and are realistic for the data state.

## Recovery and hotfixes

A code rollback does not necessarily reverse a schema migration, external side effect or data loss. Determine whether disabling a feature, rolling back an artifact, rolling forward with a fix or restoring data is safest. Rehearse the chosen recovery where practical; verify application and data integrity after mitigation.

For a hotfix, branch from the correct supported release or default branch, keep scope narrow, obtain the reviews required by repository policy, and run checks proportionate to the risk and urgency. Escalate through the incident process if a required control cannot be satisfied; do not silently bypass protections. Record the source revision, deployment evidence, follow-up changes and incident review.

## Release notes

Record the version or artifact identifier and date, then describe relevant user-facing additions, fixes, breaking changes and required migration steps. Include security details only to the extent appropriate for responsible disclosure. Link operational details separately when the audience needs them. Avoid describing an item as compliant, certified, deployed or successful without evidence.
