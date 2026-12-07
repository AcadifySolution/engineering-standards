# Contributing

Thank you for helping improve this handbook. Read the [README](README.md),
[governance guide](GOVERNANCE.md) and the relevant document in [standards/](standards/)
before proposing a change.

## Set up the checks

Install a Node.js version matching the `engines.node` range in
[`package.json`](package.json), then install the committed lockfile and run:

```bash
npm ci
npm run lint
```

`npm run lint` runs Markdown lint, formatting, local Markdown link checks and link-checker tests. The link checker does not fetch external links or validate links in HTML and image tags; review those separately. Read the
current [workflow](.github/workflows/lint.yml) for CI details. If a command
fails, report its output and environment without including secrets. Changes to
check scripts or dependency versions should be reflected in this guide.

## Propose and review a change

1. Open an issue for a new rule or meaningful policy change. Explain the
   problem, affected teams, risk and adoption impact.
2. Create a short-lived branch from the current default branch. Review the
   [Git guidance](standards/branching-git.md) and actual repository protections.
3. Make a focused change. Include examples, scope, ownership, exceptions and
   verification when they help readers apply a practice.
4. Run `npm run lint`; check modified examples and links. Record what was
   tested and what was not.
5. Open a pull request with the repository template. Explain migration impact,
   link evidence, address feedback and follow the actual review requirements.
6. Record material guidance changes in [CHANGELOG.md](CHANGELOG.md).

## Writing guidance

Prefer concrete, testable recommendations and clear limitations. Distinguish
proposed practices from controls verified in a particular repository or system.
Cite authoritative sources for substantive external technical claims and check
that links support the associated guidance. Avoid unverified customer,
compliance and certification claims; private incident details; credentials;
and rules that exist only because they sound professional.

A useful standard identifies the practice, why and when it applies, an example,
how to verify it, an owner and how to record exceptions. Templates are starting
points; use real evidence before marking a check complete.
