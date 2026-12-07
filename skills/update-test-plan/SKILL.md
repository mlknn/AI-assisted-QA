---
name: update-test-plan
description: "Refresh a Word test plan against current Playwright TypeScript coverage and synchronize authorized Jira test-plan content."
---

# Update Test Plan

> **Source and adaptation:** Reconstructed from the earlier roadmap. Story/epic selection and Jira synchronization are retained; previously cropped Task/Bug scope rules remain an explicit generic reconstruction. Native specs and Word documents replace the prior test representation.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

“Update test plan ABC-1234” after requirements, reviewed test cases, or native specs change.

## Procedure

1. Read the existing Word plan, current requirements, repository revision/dirty state, and relevant native specs. Preserve manual coverage, questions, review decisions, and stable case IDs.
2. Resolve scope from explicit issue links: Story means that story; Epic means confirmed linked stories. For Task/Bug, use explicit relationships and exact ticket tags; do not guess parent issues or update unrelated children.
3. Discover matching Playwright tests tagged `@ABC-1234`, including inherited describe tags. Use runner listing where available and inspect sources; naive text matching alone may miss parameterized or inherited coverage. Compare plan cases with implemented assertions, not just test titles.
4. Update `docs/{team_key}/{ticket_key}/{ticket_key}-test-plan.docx` with the actual revision, files/titles, implemented/planned/manual/quarantined states, changed requirements, gaps, and dated review notes. Never remove manual cases or erase a plan because discovery returned zero tests.
5. Prepare a human-readable Jira summary from the Word plan and actual code references. Resolve the configured Test Plan field; do not assume a custom-field ID. Preserve unrelated human text. Story fields and Task/Bug comments must reflect confirmed scope; an epic selector is not blanket write permission.
6. If Jira synchronization is authorized, compare the managed content first and make identical reruns a no-op. Preview meaningful conflicts, write only authorized targets, and read back to verify. Attaching the sanitized DOCX requires authorized upload scope. Otherwise return a draft and say Jira was not changed.

## Output

Report the updated Word path, source revision, coverage changes/gaps, conflicts, and separate Jira field/comment/attachment status. A Word update and a Jira update are different outcomes.

## Word document output

Use the matching template in `docs/templates/`, when installed, and save a real Office Open XML `.docx` in `docs/{team_key}/{ticket_key}/`, with the actual ticket key prefixed to every output filename. Keep templates unchanged and preserve human edits in existing documents. Use a DOCX-capable library or document tool; never rename Markdown to `.docx`. Render and inspect every page before reporting completion. If generation/rendering is unavailable, state the blocker; do not claim a Word document was created or verified. Credentials, private URLs, personal data, and raw sensitive artifacts must not appear in shared documents.
