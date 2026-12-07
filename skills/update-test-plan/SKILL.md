---
name: update-test-plan
description: "Synchronize repository Gherkin coverage to the appropriate Jira test-plan field or issue comments."
argument-hint: "Jira key, for example SUM-1234"
user-invocable: true
---

# Update Test Plan

> **Reconstructed from roadmap:** Story/epic scope, matching tags, Story Test Plan updates, and Bug/Task/Fix-plus comments come from the earlier roadmap. The Task/Bug continuation was cropped. Scope resolution, conflict handling, and duplicate prevention below are explicitly reconstructed rules.

## When to Use

“Update test plan SUM-1234” after reviewed feature files change. Repository scenarios remain authoritative; Jira is a published reflection.

## Procedure

1. Read the requested issue and repository state. Prefer the reviewed committed revision; if uncommitted scenarios are requested, disclose that fact and do not attach a misleading commit identifier.
2. Resolve scope: a Story maps to itself; an Epic maps to its confirmed linked stories. For Task/Bug/Fix-plus, inspect explicit links and matching tags; never guess a parent Story or update unrelated issues. Ask only if multiple plausible targets remain.
3. Parse `features/**/*.feature` for exact issue tags, including `@story:SUM-1234`, `@task:SUM-1234`, `@epic:SUM-1234`, `@bug:SUM-1234`, and `@fix-plus:SUM-1234`. Respect feature-level inherited tags. Include Background, Scenario Outline examples, and relevant tags so scenario meaning is preserved.
4. Assemble full matching Gherkin plus source paths and revision. Retain WIP/manual labels. With zero matches, report no coverage and do not erase an existing plan.
5. Resolve the configured Jira Test Plan field by metadata; no hardcoded custom-field ID. Preview the affected issues and changes. Preserve unrelated human content; flag conflicts instead of overwriting it silently.
6. Within the user's authorized sync scope, update Story Test Plan content and add or update the matching Bug/Task/Fix-plus summary comment. Identify the managed content by ticket and source revision/content, compare before writing, and make identical reruns a no-op. An epic is a scope selector, not permission to overwrite every child.
7. Read back changed fields/comments to verify. If access or authorization is missing, return a ready-to-apply draft and exact unsynchronized targets. Stop on conflicts or permission errors rather than repeatedly retrying writes.

## Output

Report source revision, matched files/scenarios, changed or unchanged issues, read-back verification, and pending conflicts. Use example links such as `https://example.com/browse/SUM-1234` only as placeholders. Redact sensitive data before any external write; do not invent successful synchronization.
