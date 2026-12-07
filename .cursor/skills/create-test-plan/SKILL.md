---
name: create-test-plan
description: "Create a Word test plan mapping acceptance criteria to planned native Playwright TypeScript UI and API tests."
---

# Create Test Plan

> **Source and adaptation:** Reconstructed from the earlier test-first roadmap; no detailed original skill body was supplied. The Word output and native Playwright mapping are the user-requested adaptation.

## When to Use

“Create test plan for SUM-1234” after initial planning and before or alongside automation.

## Procedure

1. Read the issue and `docs/qa/SUM-1234/planning.docx`, including answered questions and agreed scope. Leave unresolved expected behavior explicit.
2. Inspect existing specs, Page Objects, fixtures, data builders, and project configuration. Reuse existing coverage instead of proposing duplicates.
3. Create `docs/qa/SUM-1234/test-plan.docx` from the test-plan template. For each case, record a stable case ID, acceptance criterion, risk/priority, UI or API layer, preconditions/data, action, expected outcome, proposed spec/test title, tags, and automation/manual status.
4. Include positive, negative, boundary, and relevant regression coverage. Mark proposed paths as planned rather than claiming those files exist. Use `@SUM-1234` with the applicable `@smoke`, `@regression`, `@ui`, or `@api` tags. Keep severity as a plan field unless the consuming project defines an additional severity tag.
5. Identify gaps and manual checks. Do not generate empty passing tests or equate a plan with execution. If skeleton specs are explicitly requested, use native Playwright syntax and clearly pending behavior; never carry over a separate feature-file compilation pipeline.
6. Review the criterion-to-case mapping and save/render the Word plan. Human review determines approved expectations; implement-automation handles executable code separately.

## Output

Return the Word path, case/criterion coverage, existing versus planned spec links, unresolved requirements, manual checks, and review status. This Word plan is the source of truth for intended coverage; committed specs establish implemented coverage and run artifacts establish execution.

## Word document output

Use the matching template in `docs/templates/`, when installed, and save a real Office Open XML `.docx` in `docs/qa/SUM-1234/` (replace the example ticket with the actual one). Keep templates unchanged and preserve human edits in existing documents. Use a DOCX-capable library or document tool; never rename Markdown to `.docx`. Render and inspect every page before reporting completion. If generation/rendering is unavailable, state the blocker; do not claim a Word document was created or verified. Credentials, private URLs, personal data, and raw sensitive artifacts must not appear in shared documents.
