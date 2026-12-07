# Pull request review worksheet

Copy the applicable questions into the project's review record after confirming
reuse permission. Mark each item **pass**, **fail**, **not run** or **not
applicable**, with evidence or a reason. Avoid including secrets or sensitive
data in a public pull request.

- **Change / owner / reviewer:** [links and roles]
- **Intended behavior and scope:** [trigger and expected result]
- **Risk and compatibility:** [affected users, data, API, dependencies]
- **Correctness:** [main path, boundary cases and failure behavior reviewed]
- **Access and data:** [authentication, authorization, input handling and data
  flow as applicable]
- **Verification:** [commands or checks, actual result, and links; note skips]
- **Operations:** [configuration, monitoring and recovery needs, if relevant]
- **AI assistance:** [disclose as required by your project; verify generated
  changes and dependencies under the normal review process]
- **Open concerns and decision:** [blockers, owner, outcome and follow-up]

## Illustrative entry

```text
Change: API denies a user access to another user's document.
Risk: authorization regression could expose document content.
Evidence: [link to passing owner/non-owner and unauthenticated tests].
Not run: load test — no performance claim made; tracked in [issue].
Decision: pending reviewer approval and required repository checks.
```

The evidence links above are placeholders, not a claim that tests were run.
See [peer review guidance](../standards/peer-reviews.md).
