---
name: test-data-setup
description: "Build isolated typed test data with API creation and reliable per-test cleanup for Playwright UI and API tests."
---

# Test Data Setup

> **Source and adaptation:** New detailed skill requested in the pasted additions. It retains the data builder, API setup, and afterEach cleanup intent; test-scoped fixture teardown is the preferred equivalent because cleanup ownership follows each test.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

A test needs synthetic records, unique identities, or repeatable setup and cleanup.

## Procedure

1. Inspect existing builders, fixtures, API helpers, cleanup hooks, and environment constraints. Reuse them; never use real customer records or shared mutable production data.
2. Define request/response types in `types/`. Build typed defaults plus explicit overrides in `utils/` without `any`. Keep static non-sensitive fixtures in `test-data/`; use unique per-test/run identifiers for mutable records.
3. Create records through an authenticated API at test start. Validate the create response before using its ID. Fixtures own authentication and configuration; no credentials or service roots in builders/specs.
4. Register cleanup immediately after successful creation. Prefer test-scoped fixture `try/finally` around `await use(record)`; if using afterEach instead, maintain a per-test registry that includes partially completed setup. Cleanup must still run when the test assertion fails.
5. Delete only records created by this test and handle dependent records in reverse creation order. Treat documented already-deleted responses as safe where appropriate; surface unexpected cleanup failures. Attempt remaining cleanup even if one deletion fails, preserving the original test failure and reporting cleanup errors separately.
6. Keep if/else/loops in builders/helpers/fixtures, not test bodies. Do not swallow failures or issue broad delete-all operations. Verify isolated data with relevant parallel tests and an intentional failing assertion in a controlled check when warranted.

## Ownership pattern

```typescript
// Inside an existing typed, test-scoped fixture:
const record = await createRecord(request, buildRecord());
try {
  await use(record);
} finally {
  await deleteRecord(request, record.id);
}
```

This fragment assumes existing typed API helpers that validate responses. For multiple resources, use a cleanup registry that survives partial setup. A test runner/process crash can prevent teardown; record run IDs so an authorized, bounded stale-data cleanup can identify only that run's records.

## Output

Return changed builders/types/fixtures, resource ownership and cleanup strategy, validation results, and known cleanup limitations. Report any orphaned test IDs privately without exposing tokens or sensitive data.
