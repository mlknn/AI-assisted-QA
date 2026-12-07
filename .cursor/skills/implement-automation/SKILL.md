---
name: implement-automation
description: "Implement reviewed Word test-plan cases as native Playwright TypeScript tests with reusable Page Objects and fixtures."
---

# Implement Automation

> **Source and adaptation:** Newly proposed in the earlier discussion to fill the implementation phase. The current user-provided Playwright TypeScript standards now govern this workflow; this is not a screenshot transcription.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

Implement reviewed cases for ABC-1234 when the application/API is available in an authorized test environment.

## Procedure

1. Read the planning and test-plan DOCX files, repository standards, installed configuration, existing specs, Page Objects, fixtures, and builders. Keep unresolved expectations pending.
2. Map stable plan case IDs to readable test titles or annotations and tag tests `@ABC-1234` plus the appropriate layer/suite tags. Create UI specs under `tests/ui/` and API specs under `tests/api/`; do not introduce a feature-file compilation pipeline.
3. Apply write-ui-test, write-api-test, create-page-object, and test-data-setup when relevant and installed. If unavailable, follow equivalent project conventions directly; do not claim those skills executed.
4. Reuse action-oriented Page Objects and typed fixtures. Locators belong only in Page Objects, with the supplied priority: role, label, text, test ID. Assertions stay in specs and use web-first locator assertions; API tests check status, body, and runtime schema.
5. Create and clean isolated synthetic data through API fixtures/builders. Use storageState for ordinary authenticated UI tests, while dedicated authentication-flow tests may exercise login. Do not embed URLs/credentials, fixed sleeps, floating promises, or conditional/loop logic inside test bodies.
6. Run `npx tsc --noEmit`, `npm run lint`, and targeted tests using verified installed tools/configuration. For newly changed UI behavior, use the bounded three-execution check from write-ui-test. Report actual results and blockers; zero tests does not validate implementation.
7. Diagnose consistent failures separately from intermittent failures. Quarantine confirmed flaky tests with a ticket and `test.fixme` only according to the project policy; expose the resulting coverage gap. Do not weaken assertions, silently skip, or delete failures to make results green.
8. Refresh the Word test-plan implementation mapping without inventing approval. Review duplication, locators, setup/cleanup, parallel isolation, and sensitive data. Publish changes through a separately authorized PR workflow.

## Output

Return changed specs/Page Objects/fixtures, implemented plan cases, Word plan updates, validation commands/results, missing/manual coverage, and review needs. Automation completion does not establish release approval.
