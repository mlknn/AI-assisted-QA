---
name: create-test-plan
description: "Create a Word test plan mapping acceptance criteria to planned native Playwright TypeScript UI and API tests."
---

# Create Test Plan

> **Source and adaptation:** Reconstructed from the earlier test-first roadmap; no detailed original skill body was supplied. The Word output and native Playwright mapping are the user-requested adaptation.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

“Create test plan for ABC-1234” after initial planning and before or alongside automation.

## Procedure

1. Read the issue and `docs/{team_key}/{ticket_key}/{ticket_key}-planning.docx`, including answered questions and agreed scope. Leave unresolved expected behavior explicit.
2. Inspect existing specs, Page Objects, fixtures, data builders, and project configuration. Reuse existing coverage instead of proposing duplicates.
3. Create `docs/{team_key}/{ticket_key}/{ticket_key}-test-plan.docx` from the test-plan template. For each case, record a stable case ID, acceptance criterion, risk/priority, UI or API layer, preconditions/data, action, expected outcome, proposed spec/test title, tags, and automation/manual status.
4. Include positive, negative, boundary, and relevant regression coverage. Mark proposed paths as planned rather than claiming those files exist. Use `@ABC-1234` with the applicable `@smoke`, `@regression`, `@ui`, or `@api` tags. Keep severity as a plan field unless the consuming project defines an additional severity tag.
5. Identify gaps and manual checks. Do not generate empty passing tests or equate a plan with execution. If skeleton specs are explicitly requested, use native Playwright syntax and clearly pending behavior; never carry over a separate feature-file compilation pipeline.
6. Review the criterion-to-case mapping and save/render the Word plan. Human review determines approved expectations; implement-automation handles executable code separately.

## Output

Return the Word path, case/criterion coverage, existing versus planned spec links, unresolved requirements, manual checks, and review status. This Word plan is the source of truth for intended coverage; committed specs establish implemented coverage and run artifacts establish execution.

## Word document output

Use the matching template in `docs/templates/`, when installed, and save a real Office Open XML `.docx` in `docs/{team_key}/{ticket_key}/`, with the actual ticket key prefixed to every output filename. Keep templates unchanged and preserve human edits in existing documents. Use a DOCX-capable library or document tool; never rename Markdown to `.docx`. Render and inspect every page before reporting completion. If generation/rendering is unavailable, state the blocker; do not claim a Word document was created or verified. Credentials, private URLs, personal data, and raw sensitive artifacts must not appear in shared documents.
