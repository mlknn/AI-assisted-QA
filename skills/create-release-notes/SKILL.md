---
name: create-release-notes
description: "Draft release notes from a verified change range and QA evidence without publishing or implying release approval."
argument-hint: "Release/version range and optional Jira key, for example SUM-1234"
user-invocable: true
---

# Create Release Notes

> **Reconstructed/proposed implementation:** The latest screenshots show this skill's tab name but no body. The earlier roadmap provides the surrounding QA workflow, not a detailed release-notes procedure. All instructions below are newly authored generic guidance; they are not a recovered original skill.

## When to Use

Draft release notes for a specified version or change range. A ticket such as SUM-1234 may narrow the scope but does not by itself establish the full release boundary.

## Procedure

1. Establish the release version, audience, repository, and previous/current refs or explicit issue list. Ask for an unresolved boundary instead of assuming all recent work shipped.
2. Read the actual commits/merged PRs and linked authorized issue details in scope. Separate merged, deployed, and planned work; cite available evidence for each claim.
3. Group user-visible additions, fixes, compatibility/breaking changes, migration steps, and known limitations. Describe behavior and impact rather than copying commit messages. Include technical maintenance only where useful to the audience.
4. Summarize QA evidence for the relevant revision/environment: executed scope, failures, skipped/manual/WIP coverage, and open defects. If reports are absent or stale, mark QA status unverified. Passing tests alone do not establish release approval.
5. Deduplicate related changes, verify issue references and dates, and remove internal-only details, private links, secrets, and customer identifiers. Use `https://example.com/browse/SUM-1234` for illustrative links only.
6. Produce a reviewable draft in the user's requested destination. Do not create a release/tag, publish notes, notify others, or claim human sign-off unless those actions are explicitly part of the authorized task.

## Output

Provide release scope and source refs, change summary, fixes, compatibility/migration notes when relevant, known issues, QA evidence/limitations, and unresolved decisions. Label the artifact Draft until actual approval/publication is established; report publication status separately.
