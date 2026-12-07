# Engineering standards governance

## Purpose

This handbook offers practices for teams to adapt. A proposal in this repository is not proof that a team has adopted a control or that GitHub enforces it. The relevant project owners decide which practices apply and record their decision in the [adoption worksheet](templates/adoption-decision.md).

## Lifecycle

1. **Propose:** Describe the problem, scope, proposed practice, alternatives and expected adoption effort. Use the repository's standards proposal issue template where available.
2. **Review:** Request reviewers with knowledge of the affected systems and risks. Include a security reviewer for security-sensitive changes. Check the repository's actual branch rules and review requirements.
3. **Decide and adopt:** The responsible owners decide whether and where the practice applies. Record the owner, effective date, exceptions, verification evidence and review date. Merging guidance alone does not establish implementation.
4. **Communicate:** Share changes and migration steps with affected teams through their normal channels.
5. **Measure and refine:** Use relevant evidence and feedback where available. Revisit or retire rules that no longer address their intended risk.

## Ownership and exceptions

A project should identify an engineering owner for its practices, a security contact for relevant risks and a maintainer for automation. Record time-limited exceptions with a reason, owner, compensating controls, expiry and review date; decide who is authorized to approve them. An exception does not waive applicable obligations.

The [CODEOWNERS file](.github/CODEOWNERS) contains historical team mappings that have not been verified in this pass. An administrator should verify team existence, visibility and repository access. CODEOWNERS can request reviews; requiring an approval depends on a separately configured branch rule or ruleset. See [GitHub's documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners).

## Versioning

The version in `package.json` tracks handbook revisions; material changes belong in [CHANGELOG.md](CHANGELOG.md). A version number is not evidence of compliance or deployment in any other project.
