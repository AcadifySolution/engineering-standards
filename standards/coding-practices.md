# Coding and security practices

Use these practices as a starting point for project-specific engineering standards. Identify the application's assets, users, trust boundaries and applicable obligations before choosing controls. Document the owner, expected behavior, evidence and exceptions; this handbook alone does not establish regulatory compliance or certification.

## Data and secrets

- Collect, retain and transmit only the data needed for the task. Classify data and confirm permitted uses and destinations before sending it to a third-party service. Use synthetic or appropriately de-identified test data where possible.
- Keep secrets out of source control, logs, examples and error responses. Use the deployment's approved secret store and rotate exposed credentials through the incident process.
- Masking and detection can reduce exposure, but patterns and recognizers miss some identifiers and can produce false positives. Test on representative data, limit access to any reversible mapping, and avoid re-identification unless explicitly required and authorized. Do not represent masking as a guarantee that personal or health information is absent.
- Encrypt data in transit and at rest according to the system's threat model and applicable requirements. Prefer current, supported TLS configurations; decide whether TLS 1.2 is needed for compatibility and document the decision. Manage certificates and keys separately from the data they protect.
- Enforce authorization on the server for every requested resource. Database row-level security can be an additional control; validate tenant context and test cross-tenant access, including background jobs and administrative paths.

## AI and model integrations

- Treat user input, uploaded files, retrieved passages, tool results and model output as untrusted. Put trusted instructions and external content in distinct fields where supported, but do not treat message formatting, input sanitization or a prompt as a security boundary against injection.
- Give model tools the minimum permissions and data needed. Require an appropriate independent authorization or human approval before consequential actions. Validate and encode generated output for the destination; never execute generated SQL, shell commands or markup solely because a model produced it.
- Use a schema for structured output where available and validate the result on the server. Define safe behavior for refusals, invalid output and insufficient evidence. Evaluate groundedness and citations on representative cases; do not equate a lexical score with factual correctness.
- Configure timeouts, bounded retries with jitter for retryable errors, and resource budgets. Use fallbacks only after checking privacy, authorization, output compatibility and quality; surface a clear failure when a safe fallback is unavailable.
- Record the selected provider, model, prompt and evaluation version without logging sensitive payloads. Re-evaluate changes to those inputs. For threat examples and defenses, see [OWASP's prompt injection guidance](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) and [improper output handling guidance](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/).

## Databases and external calls

- Bound connection pools across all workers and services according to database capacity. Measure queueing and load; no single CPU-based formula fits all workloads.
- Set connection acquisition, query and transaction timeouts based on the operation's service objectives. Keep transactions short; avoid outbound network calls while holding locks unless the design explicitly handles the resulting failure and contention modes.
- Use parameterized queries, least-privilege database roles and reviewed migrations. Test transaction failure, concurrency and recovery for consequential operations.

## API errors, logging and tests

Return an appropriate status and a stable, documented error code. Show callers a useful message and correlation identifier without exposing secrets, stack traces or internal connection details. Log enough context to investigate while applying access controls, retention limits and data minimization; test logs for leaks using synthetic values.

```json
{
  "error": {
    "code": "SERVICE_UNAVAILABLE",
    "message": "The requested service is temporarily unavailable.",
    "request_id": "example-request-id"
  }
}
```

Test behavior at the boundary where failures matter. Unit tests can use fakes for speed; add integration tests for real database, provider SDK or browser contracts where mocks would hide important differences. Use state-driven waits in browser tests rather than arbitrary sleeps. Document skipped tests, dependencies and unverified production behavior in the change description.
