---
name: start-planning
description: "Create or update a Word QA planning document from a Jira ticket, requirements, risks, and planning decisions."
---

# Start Planning

> **Source and adaptation:** The five-step planning workflow comes from the supplied detailed screenshots. This edition replaces the original note integration with folder-based Word documents at the user’s request. Missing-source handling and preservation rules are editorial additions.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

“Start planning ABC-1234” before or alongside feature development.

## Procedure

1. Read the authorized ticket, acceptance criteria, linked requirements, epic, and relevant related issues. Record inaccessible sources and distinguish requirements from assumptions.
2. Search `docs/{team_key}/{ticket_key}/` for existing planning and test-plan documents. Read the Word contents with a DOCX tool; do not treat the file as plain text. Preserve human answers, review status, and dated decisions.
3. Create `{ticket_key}-planning.docx` from `docs/templates/planning-template.docx`, or update the existing document. Include ticket, source references, scope, acceptance criteria, risks, questions, answers, testing roadmap, dependencies, and notes.
4. Propose UI/API coverage and priorities for native Playwright TypeScript tests. Link to existing `tests/ui/` and `tests/api/` coverage where relevant; flag unknown expected behavior for human resolution.
5. Save and verify the document for QA review before planning. Saving a file does not authorize messaging colleagues or updating Jira.

## Output

Return the document path, created/updated status, main risks and questions, missing evidence, and outstanding human decisions. Do not mark planning reviewed or approved without evidence.

## Word document output

Use the matching template in `docs/templates/`, when installed, and save a real Office Open XML `.docx` in `docs/{team_key}/{ticket_key}/`, with the actual ticket key prefixed to every output filename. Keep templates unchanged and preserve human edits in existing documents. Use a DOCX-capable library or document tool; never rename Markdown to `.docx`. Render and inspect every page before reporting completion. If generation/rendering is unavailable, state the blocker; do not claim a Word document was created or verified. Credentials, private URLs, personal data, and raw sensitive artifacts must not appear in shared documents.
