# AI-assisted engineering and model-backed applications

This guide is a starting point for a team to adapt. A responsible owner should record which controls apply, who maintains them and what evidence supports a release. Its checklists are not a certification or a guarantee of model behavior. See the [adoption guide](../ADOPTION.md) and [evaluation template](../templates/ai-evaluation.md).

## When using an AI coding assistant

1. **Keep a human accountable.** The author owns the behavior, review, tests and dependencies in the resulting change. A generated explanation is not verification.
2. **Choose approved context.** Before sending code, logs, data or files to a provider, check their sensitivity, authorization, retention and provider terms. Minimize the data shared; use synthetic or approved redacted examples. Pattern-based redaction can miss sensitive information.
3. **Limit tools and permissions.** Give an assistant only the access needed for the task. Require explicit authorization for consequential external actions, and independently inspect proposed shell commands, dependency changes and generated links before running them.
4. **Verify the change.** Review correctness, security boundaries, license provenance, edge cases and meaningful tests. Check generated library names and APIs against primary documentation. Report what was tested and what could not be verified.
5. **Keep review independent.** Follow the actual repository review requirements; disclose use when the team's policy or risk assessment calls for it. Do not treat a model's self-review as an independent approval.

## Designing a model-backed feature

### Define the task and trust boundaries

Document the intended user, permitted actions, data sources, expected answer and what happens when evidence is missing. Identify who can access each document, which data is sent to which provider, where data is retained and who can inspect outputs. Apply authorization before retrieval and again when a tool performs an action; caller-supplied metadata filters do not establish identity or access rights.

Treat user input, retrieved documents, tool output, images and other external content as **untrusted data**. Prompt injection can come from any of these sources. Separate instructions and data to make the application understandable, but do not rely on prompt wording or input sanitization as a complete defense. Restrict tool permissions, validate arguments and outputs in ordinary code, enforce access outside the model and use a human approval step for actions whose consequences warrant it. Avoid exposing secrets in prompts, context, tools, logs or error messages. See [OWASP's prompt injection guidance](https://genai.owasp.org/llm2026/llm012026-prompt-injection/).

### Protect data and provider boundaries

Use the minimum data necessary for the task. Review provider contracts and configuration, data residency, retention, logging and access requirements before use. Data masking is one layer: evaluate its detection and failure behavior with representative, permissioned examples, and do not assume it removes all personal or sensitive data. Do not restore sensitive values into output unless the recipient is authorized and the workflow explicitly requires it.

Set bounded request sizes, context, output, timeouts and retries. Limit concurrency and spending. Retry only errors and actions that are safe to retry; protect state-changing tools against duplicate effects. Select fallback behavior deliberately: a different model or provider can change data handling, permissions, cost and answer quality. Make dependency outages visible, and fail safely when an action cannot be verified.

### Evaluate before changing a model or retrieval pipeline

Maintain a versioned, permissioned dataset that represents the intended use and relevant failure cases. Record the dataset version, configuration, model and prompt versions, retrieval settings, test run date, thresholds and owner. Use synthetic or otherwise authorized data, access controls and a defined retention policy.

Measure retrieval and answer generation separately. For RAG, consider source access/filter correctness, retrieval recall at a chosen `k`, citation accuracy, abstention when evidence is insufficient, unsupported claims, privacy leakage and prompt-injection resistance. For any agent, include tool authorization, malformed arguments, duplicate execution, outages and recovery. Track latency and cost with the evaluation context. Aggregate scores do not prove safety; inspect individual failures and test slices, and report sample size and limitations. Set thresholds for the actual use case rather than copying a universal score.

Include cases where the correct outcome is **do not answer** or **do not act**. For consequential decisions, define when a person must review and what evidence they need. Re-run the relevant baseline after changes to models, prompts, indexes, chunking, permissions, providers or data; investigate regressions before release.

### Operate and respond

Monitor privacy-preserving measures relevant to the service, such as dependency failures, refusal or escalation rates, latency, cost and user-reported errors. Avoid storing prompts and outputs by default when they may contain sensitive information; document any collection and access. Set an owner, incident channel, rollback or disable mechanism, and response plan before deployment. Investigate incidents without exposing additional sensitive content. Review access, provider changes, data retention and evaluation results periodically.

## References

- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/).
- [NIST Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), a voluntary risk-management resource.
- [Peer review guidance](peer-reviews.md), [coding and security practices](coding-practices.md), and [release management](release-management.md).
