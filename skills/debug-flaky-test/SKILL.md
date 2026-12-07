---
name: debug-flaky-test
description: "Investigate intermittent Playwright failures with bounded reruns, traces, strict locators, and explicit quarantine tracking."
---

# Debug Flaky Test

> **Source and adaptation:** New detailed skill requested in the pasted additions. Trace inspection, removal of fixed waits, and strict locators come from its outline. Classification and bounded-rerun rules are editorial clarifications.

## When to Use

A test has mixed pass/fail evidence under comparable conditions, fails only in CI/parallel execution, or is explicitly submitted for intermittent-failure investigation.

## Procedure

1. Capture the original failure, revision, environment, project, seed/data, worker count, retries, and preceding setup. Distinguish deterministic product/automation failures from intermittent behavior before labeling a test flaky.
2. Reproduce the narrowest scope with a bounded diagnostic run, disabling retries so failures remain visible. Adapt file/project to existing configuration:

```text
npx playwright test tests/ui/login-flow.spec.ts --trace on --repeat-each=3 --retries=0
npx playwright show-trace test-results/example-run/trace.zip
```

Use the actual generated trace path, not the example path. Open the trace viewer when available and inspect actions, DOM snapshots, timing, and network activity. If it cannot be opened, report that limitation instead of claiming visual inspection.
3. Check fixed sleeps, unawaited promises, ambiguous locators, navigation races, stale state, shared records, order dependencies, external services, and resource limits. Use strict Page Object locators and web-first spec assertions; do not mask the issue with arbitrary sleeps or increased retries.
4. Fix an evidence-backed cause. Run type/lint checks and repeat the same bounded scope; include the previously failing parallel/CI conditions when relevant. Preserve before/after outcomes. More repetitions require a concrete unresolved hypothesis.
5. If confirmed flakiness remains, apply the user's quarantine policy with `test.fixme` and an actual issue key/reason, for example SUM-1234. Do not delete the test. Quarantine means skipped coverage, not resolved behavior or passing validation. A ticketless example is not permission to file an issue.
6. Write `docs/qa/SUM-1234/flaky-investigation-<run-id>.docx` using the run-summary template, adding cause evidence, changes, attempts, quarantine owner/ticket, and criteria to re-enable the test. Render and inspect it; do not claim a DOCX exists if creation fails.

## Output

Return classification, evidence, changes, bounded results, Word investigation path, and outstanding/quarantine status. Remove quarantine only after the fix is validated; do not infer stability from three passes alone.
