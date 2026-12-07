---
name: write-api-test
description: "Write native Playwright TypeScript API tests validating response status, body, and runtime schema with fixture-provided authentication."
---

# Write Api Test

> **Source and adaptation:** New detailed skill requested in the pasted additions. The supplied outline establishes request fixtures, status/body/schema validation, and fixture-provided tokens; the procedure and example are newly authored.

## When to Use

Add or update API coverage for a reviewed acceptance criterion such as SUM-1234.

## Procedure

1. Inspect `tests/api/`, typed API helpers, authentication fixtures, schemas, and planned coverage. Reuse existing request/data setup and runtime schema validation.
2. Place specs in `tests/api/<feature>.spec.ts`. Use Playwright's request fixture and a typed token fixture; validate required configuration at setup without printing secrets. Keep URL roots in config; paths in tests may be relative.
3. Arrange independent synthetic data through builders and cleanup fixtures. Add positive, negative, authorization, and boundary cases justified by requirements; do not share mutable records between parallel tests.
4. Assert the expected status first, then parse JSON as `unknown`, validate it against the actual runtime schema, and assert meaningful field values. A TypeScript type assertion is not runtime schema validation. Do not install a new validator if the project already provides one.
5. Tag with `@SUM-1234`, `@api`, and the applicable suite. Keep if/else and loops outside test bodies; model distinct cases as separate tests or declaration-time parameterization.
6. Run `npx tsc --noEmit`, `npm run lint`, and the targeted API spec using configured projects. Record setup/cleanup failures and actual outcomes.

## Adaptable template

Requires typed `apiToken` and `createdUser` fixtures, a configured request baseURL, and a runtime `userSchema` exposing `parse` (for example the project's existing schema library). The created-user fixture owns cleanup even after assertion failures.

```typescript
import { test, expect } from '../../fixtures/base';
import { userSchema } from '../../schemas/user-schema';

test('user should receive their requested profile', {
  tag: ['@SUM-1234', '@api', '@regression'],
}, async ({ request, apiToken, createdUser }) => {
  const response = await request.get(`/users/${createdUser.id}`, {
    headers: { Authorization: `Bearer ${apiToken}` },
  });
  expect(response.status()).toBe(200);
  const body: unknown = await response.json();
  const user = userSchema.parse(body);
  expect(user.id).toBe(createdUser.id);
  expect(user.email).toBe(createdUser.email);
});
```

## Output

Return changed specs/fixtures/schemas, covered cases, real type/lint/test outcomes, and cleanup or contract gaps. Redact tokens and sensitive response fields from evidence.
