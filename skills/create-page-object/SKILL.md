---
name: create-page-object
description: "Create or extend a typed Playwright Page Object and register it as a reusable fixture."
---

# Create Page Object

> **Source and adaptation:** Adapted from the user’s supplied create-page-object rules and template. The fixture example is added guidance. Spec filenames use kebab-case; Page Object filenames intentionally use PascalCase.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

A page/component lacks a reusable Page Object or an existing object needs new user-facing behavior.

## Procedure

1. Inspect `pages/`, `fixtures/base.ts`, and existing shared objects. Extend existing behavior before adding another class.
2. Use `pages/LoginPage.ts` and class `LoginPage` as the naming pattern. Define readonly Locator properties in the constructor, preferring role, label, text, then test ID. Avoid XPath and long CSS chains; confirm locators are strict for the intended element.
3. Use camelCase action methods such as `login`, with explicit return types and awaited operations. Keep UI assertions in specs, which may assert on exposed readonly locators. Do not hide assertions or test control flow in actions.
4. Register the object in the existing typed base fixture without replacing other fixtures or authentication setup. Put fixture interfaces in `types/` and avoid `any`.
5. Run type/lint checks and an affected spec. Report whether selectors were actually verified against the application.

## Page Object template

```typescript
import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

`baseURL` belongs in configuration. The locator examples require matching accessible labels in the real application.

## Fixture registration example

In `types/fixtures.ts` (merge with existing types):

```typescript
import type { LoginPage } from '../pages/LoginPage';
export interface AppFixtures {
  loginPage: LoginPage;
}
```

In `fixtures/base.ts` (merge with existing extensions):

```typescript
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import type { AppFixtures } from '../types/fixtures';

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});
export { expect };
```

## Output

Return the class and fixture/type paths, reused behavior, affected specs, and actual validation results. Do not claim browser validation from type checking alone.
