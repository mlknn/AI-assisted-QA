---
name: implement-automation
description: "Implement reviewed Gherkin scenarios with reusable automation steps and validate targeted behavior."
argument-hint: "Jira key or feature scope, for example SUM-1234"
user-invocable: true
---

# Implement Automation

> **Newly proposed skill:** Suggested in the earlier discussion to fill roadmap Phase 4, which previously used general Copilot Chat without a dedicated skill. This file is a new implementation proposal, not a screenshot transcription.

## When to Use

Implement automation for reviewed scenarios such as SUM-1234 when the required UI/API is available in an authorized test environment.

## Procedure

1. Read the agreed requirements, feature files, planning decisions, repository instructions, existing steps/fixtures, and runner configuration. Keep unresolved expectations pending rather than coding assumptions into assertions.
2. Map missing steps to existing helpers before adding new code. Reuse domain-level steps; do not duplicate scenarios or weaken assertions just to make tests pass.
3. Inspect the authorized application or API to discover stable contracts. Prefer stable test IDs, accessible role/name locators, or documented APIs. Use runner-managed browser configuration, not machine-specific executable/cache paths.
4. Implement deterministic setup, actions, meaningful assertions, and cleanup. Prefer API setup when appropriate, isolate test data for parallel runs, and use synthetic data. Avoid fixed sleeps, shared mutable state, and embedded credentials. Example URLs such as `https://example.com` are placeholders, not production targets.
5. Preserve ticket/suite/severity tags. Keep `@suite:wip` until all relevant steps and assertions are implemented and validated. Do not remove WIP or add ignore tags merely to obtain a green result.
6. Run the configured generation/type/lint checks and targeted tests as applicable. Use the consuming repository's actual scripts; this library supplies no runner. Record environment, revision/dirty state, scope, counts, and failures. Zero tests or undefined steps cannot validate implementation.
7. Diagnose failures as product, automation, data, environment, flaky, or unknown. Keep unresolved product behavior visible; do not change expected behavior without requirement evidence. Retain diagnostic evidence and stop when required access or decisions are missing.
8. Review the final diff for duplication, fragile selectors, data leakage, and unrelated changes. Summarize remaining manual coverage and QA review needs. Use a separate authorized PR workflow for publishing changes.

## Output

List implemented scenarios, changed files, reused/new steps, validation commands/results, WIP status, remaining gaps, and failure classifications. Do not claim release readiness or human approval from automation completion alone.
