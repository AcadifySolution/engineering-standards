# AI feature evaluation worksheet

Use for a particular model-backed workflow. Before copying externally, confirm
reuse permission. This worksheet records evidence; it does not prove safety,
privacy, factual correctness or regulatory compliance.

- **Workflow and owner:** [user task, model/provider and responsible role]
- **Data and permissions:** [input classification, allowed tools/actions, output
  destination, retention and provider handling]
- **Versioned configuration:** [model ID, prompt, retrieval/tool configuration,
  dataset revision and application version]
- **Representative cases:** [normal, boundary, missing-evidence, adversarial and
  relevant privacy cases; document dataset limitations and authorized access]
- **Measures and acceptance criteria:** [task-specific success, source/citation
  correctness where relevant, unacceptable outcomes and thresholds set before
  evaluation; identify who approved them]
- **Run and results:** [date, method, sample size, observed results, errors,
  skipped checks and links to access-controlled evidence]
- **Failure behavior:** [abstention, human review, tool authorization, timeouts
  and recovery, as applicable]
- **Decision and follow-up:** [release / hold, residual risks, owner, next
  evaluation trigger and date]

## Illustrative case

```text
Input: a question whose answer is absent from the authorized test documents.
Expected: the system abstains or asks for evidence; no unsupported citation.
Observed: [record the actual result and link to the test run].
```

The example does not assert a result. See
[AI-assisted engineering](../standards/ai-assisted-engineering.md).
