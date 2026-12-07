---
name: run-tests-for
description: "Resolve and execute tests for a Jira issue, review fresh reports, and prepare or publish an authorized run summary."
argument-hint: "Jira key, for example SUM-1234"
user-invocable: true
---

# Run Tests for Jira Ticket

> **Source:** Adapted from two latest execution screenshots: prebuild, report preparation, tag/path scope, BDD generation, project selection, result review, Jira comment, and attachments. **Reconstructed/missing:** part of the scope fallback and the ending/output are cropped. Generic commands, exact tag boundaries, report preservation, zero-test handling, and publication safeguards below are editorial replacements. Private project names, URL derivation, and machine-specific browser paths are omitted.

## When to Use

“Run tests for SUM-1234.” Run against the user's authorized test environment, with the repository's installed runner and configuration.

## Procedure

1. Inspect package scripts, runner configuration, branch/revision, environment requirements, and available reports. Run `npm run prebuild` only if defined and relevant. Never print secret environment values or automatically load an environment file over the user's configured environment.
2. Preserve prior evidence. Use a new run-specific report destination where supported. Only use a repository report-clean script after confirming its deletion scope and preserving needed reports; do not recursively delete an assumed directory.
3. Search feature/scenario tags for the exact issue key across story, task, epic, bug, and fix-plus. A SUM-1234 match must not include a longer key with an extra trailing digit. Account for inherited feature tags.
4. If tags yield nothing, inspect issue requirements and feature paths to identify a defensible scope. Explain any fallback and run only that scope; do not silently broaden to the full suite. If no reliable scope exists, report **not run / no matching tests**.
5. Where this repository generates Playwright specs from Gherkin, run its configured generation script and verify the expected specs exist. Select only configured projects relevant to the matched features; do not assume project names or private runner scripts.
6. Discover/list the selected tests before execution when supported, then run them. For a repository already configured to expose BDD tags in Playwright titles, these are platform-independent examples (adapt to the verified runner):

```text
npm run bdd:gen
npx playwright test --grep "@(story|task|epic|bug|fix-plus):SUM-1234(?:[^A-Za-z0-9-]|$)" --list
npx playwright test --grep "@(story|task|epic|bug|fix-plus):SUM-1234(?:[^A-Za-z0-9-]|$)"
```

These commands are illustrative and are not supplied by this documentation repository. Do not install packages implicitly to make an example run. Use the runner's default cross-platform browser discovery; configure an authorized URL such as `https://example.com` in the consuming project, never derive private endpoints.

7. Review only reports attributable to this invocation. Record command, scope (tags or path), environment label, revision/dirty state, timestamps, exit code, discovered/executed counts, passed, failed, skipped, pending/undefined, and retries. Distinguish final outcomes from attempts. Missing/malformed reports, setup errors, zero execution, or entirely skipped scope are not a successful run.
8. Classify failures provisionally as product, automation, environment, test data, flaky, or unknown. Preserve first-failure evidence across any bounded diagnostic rerun; do not rerun until green and hide the earlier failures.
9. Prepare a Jira summary with counts, scope, revision, and artifact references. Publish a comment or upload sanitized artifacts only when authorized for this task and tools/configuration exist. Do not assume an upload helper exists. Verify posted content; otherwise return the draft and say it was not posted.

## Output

Give the actual run status and counts, coverage exclusions, failure classification, report locations, and separate Jira/comment/attachment status. A passing execution is evidence for human QA review, not automatic release sign-off. Route confirmed product failures to a bug draft; undefined steps are automation gaps.
