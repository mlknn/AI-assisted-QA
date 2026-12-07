---
name: create-test-plan
description: "Draft repository Gherkin scenarios from a Jira issue and planning decisions before automation is implemented."
argument-hint: "Jira key, for example SUM-1234"
user-invocable: true
---

# Create Test Plan

> **Reconstructed from roadmap:** No detailed skill screenshot was supplied. The roadmap establishes repository-first Gherkin, planning-note inputs, ticket/suite/severity tags, WIP, and human review. The detailed procedure and output contract below are a generic reconstruction, not a transcription.

## When to Use

“Create test plan for SUM-1234” after initial planning, before or alongside implementation.

## Procedure

1. Read the issue, acceptance criteria, planning risks, questions/answers, and agreed testing roadmap. Identify unresolved expected behavior without inventing requirements.
2. Inspect existing `features/` scenarios, shared steps, and tag conventions. Extend applicable coverage rather than duplicating scenarios.
3. Map each acceptance criterion to proposed positive, negative, boundary, and relevant regression cases. Record intentional omissions and manual coverage separately.
4. Write behavior-focused Gherkin in the appropriate generic `features/` location. Use existing vocabulary and Scenario Outlines when examples represent the same behavior.
5. Tag scenarios with the actual issue key (example `@story:SUM-1234`), suite, and severity. Mark unfinished automation `@suite:wip`; do not label it executed or passing. Use the consuming repository's supported manual/ignore convention rather than inventing skip semantics.
6. Validate Gherkin using the repository's installed tooling when available. Report unavailable validation. Leave unresolved expectations visibly pending for QA review.

## Example — illustrative, not an approved requirement

```gherkin
@story:SUM-1234 @suite:smoke @severity:critical @suite:wip
Feature: Example checkout
  Scenario: Reject an invalid input
    Given a customer is on the checkout page
    When the customer submits an invalid required value
    Then the customer sees the agreed validation message
```

Replace illustrative behavior with actual acceptance criteria before committing a real test plan. Do not embed credentials or real customer data.

## Output

List changed feature files, acceptance-criterion coverage, assumptions/questions, manual or missing coverage, and validation results. Repository files are the source of truth. Jira synchronization, automation implementation, and commits are separate actions unless already requested.
