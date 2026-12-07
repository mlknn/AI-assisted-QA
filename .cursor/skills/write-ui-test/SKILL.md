---
name: write-ui-test
description: "Write or update native Playwright TypeScript UI tests using typed Page Object fixtures and web-first assertions."
---

# Write Ui Test

> **Source and adaptation:** Adapted from the user’s pasted write-ui-test instructions. Three bounded executions are retained as a stability check, not proof of non-flakiness. Repeated failure alone is not classified as flaky; credentials and example addresses are generic.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

Write or update a UI test for a reviewed requirement, for example ABC-1234.

## Procedure

1. Read the Word plan and existing `pages/` and `fixtures/`. Reuse a Page Object; use create-page-object for missing behavior. Verify fixture names instead of assuming a pasted template exists.
2. Create a kebab-case `tests/ui/<feature>.spec.ts`. Arrange data through API-backed fixtures, act through Page Object methods, and assert in the spec. Define no locators in the spec.
3. Use storageState for ordinary authenticated workflows. A dedicated login test is an explicit exception: it must exercise the login flow with fixture-provided credentials validated at setup.
4. Add `@ABC-1234`, `@ui`, and an appropriate `@smoke` or `@regression` tag. Keep assertions meaningful, web-first, and independent of execution order. Do not place if/else or loop logic inside test bodies.
5. Run type/lint checks and the targeted spec. Inspect configured project names first. For a project actually named chromium, use:

```text
npx tsc --noEmit
npm run lint
npx playwright test tests/ui/login-flow.spec.ts --project=chromium --repeat-each=3 --retries=0
```

6. Retain all three results. Mixed pass/fail outcomes warrant debug-flaky-test; consistent failure needs diagnosis before being called flaky. Three passes are a bounded check, not a guarantee. Do not automatically quarantine an unclassified product failure.

## Adaptable template

Requires existing typed `loginPage`, `credentials`, and `page` fixtures in `fixtures/base.ts`. Credentials come from validated secret configuration, never literals or unchecked non-null assertions.

```typescript
import { test, expect } from '../../fixtures/base';

test('user should reach the dashboard after valid login', {
  tag: ['@ABC-1234', '@ui', '@regression'],
}, async ({ loginPage, credentials, page }) => {
  await loginPage.goto();
  await loginPage.login(credentials.email, credentials.password);
  await expect(page).toHaveURL(/\/dashboard(?:[/?#]|$)/);
});
```

## Output

Return changed files, requirement/case mapping, actual checks and three-execution results, remaining gaps, and whether debugging is needed. Record run evidence in a Word summary under `docs/{team_key}/{ticket_key}/` when a QA report is requested.
