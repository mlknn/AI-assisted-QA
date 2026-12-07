---
name: run-tests-for
description: "Discover and run native Playwright TypeScript tests for a Jira key, review fresh evidence, and save a Word run summary."
---

# Run Tests For

> **Source and adaptation:** Adapted from the detailed execution screenshots. Private runner/environment logic is removed. Native Playwright discovery, result formats, exact tag matching, Word reporting, and zero-test handling are editorial adaptations; cropped original scope/output sections are reconstructed.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

“Run tests for ABC-1234” in the consuming Playwright TypeScript framework, using an authorized test environment.

## Procedure

1. Inspect installed dependencies, `playwright.config.ts`, project names, test scripts, required environment configuration, and repository revision. This skills library itself is not a runnable test framework. Never print secret values or load a different environment over existing configuration silently.
2. Preserve prior reports. Select a fresh run ID and distinct artifact/report paths in the consuming project's configured reporters. Do not blindly clean `reports/`, `test-results/`, or an assumed directory.
3. List tests matching the exact ticket tag. Use tag boundaries so a longer ticket does not match. Native Playwright examples, with dependencies already installed:

```text
npx playwright test --grep "(^|\s)@ABC-1234(\s|$)" --list
npx playwright test --grep "(^|\s)@ABC-1234(\s|$)"
```

4. Read listing output and relevant source specs to confirm intended tests/projects. If no tagged tests exist, use a requirement-backed path scope only after explaining it. Never broaden silently to all tests. Zero matches or all-skipped scope means **not validated**, not passed.
5. Run the selected tests with the configured projects. Keep normal CI retries at the agreed setting; preserve first-attempt failures and retries. Use a JSON reporter or another machine-readable reporter already supported by the project, plus HTML/traces where configured. Do not assume Cucumber report fields.
6. Read only artifacts from this run. Record command, scope, environment label, start/end time, revision/dirty state, test/project counts, passed/failed/flaky/skipped outcomes, timeout/interrupted outcomes, attempts, exit code, and artifact paths. Separate test outcomes from attempts and expose `test.fixme` coverage gaps. Missing/malformed reports or setup errors cannot establish a pass.
7. Classify failures as product, automation, environment, data, intermittent, or unknown. A consistently failing test is not automatically flaky. Bound diagnostic reruns; keep all attempt evidence.
8. Save `docs/{team_key}/{ticket_key}/{ticket_key}-run-<run-id>.docx` from the run-summary template. Prepare a sanitized Jira comment and artifact references. Post/upload only within authorized scope and verify the result; otherwise report not posted.

## Output

Return the Word summary, run status/counts, skipped/quarantined and manual gaps, classifications, artifact locations, and separate Jira status. A passing run does not establish human QA sign-off or release approval.

## Word document output

Use the matching template in `docs/templates/`, when installed, and save a real Office Open XML `.docx` in `docs/{team_key}/{ticket_key}/`, with the actual ticket key prefixed to every output filename. Keep templates unchanged and preserve human edits in existing documents. Use a DOCX-capable library or document tool; never rename Markdown to `.docx`. Render and inspect every page before reporting completion. If generation/rendering is unavailable, state the blocker; do not claim a Word document was created or verified. Credentials, private URLs, personal data, and raw sensitive artifacts must not appear in shared documents.
