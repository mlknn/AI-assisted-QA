---
name: create-pr
description: "Prepare concise pull-request titles and descriptions from the current branch and final diff, and push within the requested scope."
argument-hint: "Optional context: test vs feat, ticket ABC-1234, extra scope"
user-invocable: true
disable-model-invocation: true
---

# PR Description

> **Source:** Adapted from four latest PR screenshots. Preserves visible invocation metadata, test/feat title convention, formatting/review, concise body, test deduplication, push, and PR-form handoff. **Editorial corrections:** validate actual repository scripts, stage only intended files, distinguish a creation-form URL from an existing PR, and verify remote state.

## Ticket and team binding

Resolve `ticket_key` from the user's request or a confirmed issue/branch/run reference; obtain the canonical key from the tracker when available. Derive `team_key` from that ticket's project prefix, not a guessed team display name. `ABC-1234` is an example only: use the actual key in every prompt, tag, query, branch/PR reference, document field, folder, and filename. If the key is missing or multiple keys could apply, resolve the ambiguity before ticket-scoped work; never default to an example. Keep separate ticket folders for multi-team work.

Save ticket documents as `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`, retaining run IDs for run/bug/investigation files. For example, ABC-1234 produces `docs/ABC/ABC-1234/ABC-1234-planning.docx`; XYZ-5678 produces `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`. Braced names are substitution placeholders, never literal directories. Validate ticket/version/run components and reject path separators or traversal. Escape the actual ticket when building regex filters and pass it as an argument, not shell code. Use the full exact `@{ticket_key}` tag without prefix matching. For releases, confirm the team/project scope separately; never infer it from the example or mix unrelated teams.

## Framework checks

Apply the Playwright TypeScript project standards. Run `npx tsc --noEmit`, `npm run lint`, and relevant installed Playwright tests when code changes warrant them; report unavailable checks honestly. Review changed DOCX files by extracting their content and rendering them, because a Git binary diff cannot establish document quality. Keep the PR title/body in Markdown for the host; Word QA deliverables remain in `docs/{team_key}/`.

## When to Use

Prepare a PR for reviewed changes. Follow an existing user restriction such as “draft only” or “do not push.” Loading this skill does not itself authorize publishing unrelated work.

## Procedure

1. Inspect repository instructions, status, current branch, remote, and intended base branch. Run configured formatting/checks (for example `npm run prettier:fix` only when that script exists). Review formatter changes and fix relevant failures without sweeping in unrelated edits.
2. Derive the ticket from the branch or user context, for example ABC-1234. Ask if the required real key is missing; do not invent one from the example.
3. Review staged, unstaged, and untracked changes plus the complete branch diff from the merge base with the intended target. Stage only intended files. When committing is within scope, commit reviewed changes before finalizing the description.
4. Use `test: ABC-1234 - Improve checkout coverage` for primarily test changes, or `feat: ABC-1234 - Add checkout validation` for product/framework behavior. Keep the summary imperative, short, and without a final period.
5. Write a specific body: Summary/context (one or two sentences), Changes (concrete edits), Tests (actual validation and results), and optional Notes/out-of-scope. Avoid repeating the title or change list in every section.
6. Review native TypeScript specs, Page Objects, fixtures, and data builders for duplication. Explain meaningful reuse or justified duplication in Tests without pasting entire specs. If tests were not run, say so and why; never turn a suggested check into a completed one.
7. Before an authorized push, inspect the final diff for secrets, private data, accidental files, and scope. Push normally to the verified remote/branch; never force-push to bypass divergence. Example after confirming the branch name:

```text
git push -u origin ABC-1234-test-coverage
```

8. Verify the remote branch tip equals the intended local commit. Return the title/body and actual PR creation-form link if handing off to the user. A push hint or form link does **not** mean a PR exists. If the user requests actual PR creation and a suitable tool is available, create it and verify its URL. Do not create a draft PR unless requested; do not merge automatically.

## Output

Return title/body, branch/base, validation results, commit hash, exact push status, and either the verified PR URL or an explicitly labeled form link/pending creation status. Report blocked publishing without claiming completion.
