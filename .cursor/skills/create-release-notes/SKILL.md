---
name: create-release-notes
description: "Create a Word release-notes draft from a verified change range and Playwright QA evidence."
---

# Create Release Notes

> **Source and adaptation:** The original screenshots show only this skill’s name, not its body. This is a proposed generic implementation informed by the earlier roadmap, now adapted to native Playwright and Word deliverables.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## When to Use

Prepare release notes for an explicit version/change range. A ticket such as ABC-1234 can narrow scope but does not define the entire release boundary.

## Procedure

1. Establish version, audience, repository, and previous/current refs or confirmed issue list. Resolve unclear release boundaries rather than assuming recent work shipped.
2. Read actual changes and authorized issues. Distinguish merged, deployed, and planned work. Group user-visible improvements, fixes, compatibility/migration needs, and known limitations; deduplicate related entries.
3. Review relevant Word test plans/run summaries and native Playwright evidence for the release revision and environment. Include failed, flaky, quarantined, skipped, and manual coverage. Missing/stale reports mean unverified QA status.
4. Create `docs/{team_key}/releases/{version}/{team_key}-{version}-release-notes.docx` from the release-notes template. Include release scope/source refs, changes, evidence-backed ticket links, migration notes, known issues, QA limitations, and pending human decisions. Use a safe filename component for the version.
5. Remove private information and secrets, render and inspect the document, and label it Draft until actual approval/publication is established. Do not publish a release, create tags, send messages, or imply sign-off without task authorization.

## Output

Return the Word path, verified change range, notable changes, QA limitations, outstanding decisions, and separate publication status.

## Word document output

Use the matching template in `docs/templates/`, when installed, and save a real Office Open XML `.docx` at `docs/{team_key}/releases/{version}/{team_key}-{version}-release-notes.docx`, using the confirmed release team and version. Keep templates unchanged and preserve human edits in existing documents. Use a DOCX-capable library or document tool; never rename Markdown to `.docx`. Render and inspect every page before reporting completion. If generation/rendering is unavailable, state the blocker; do not claim a Word document was created or verified. Credentials, private URLs, personal data, and raw sensitive artifacts must not appear in shared documents.
