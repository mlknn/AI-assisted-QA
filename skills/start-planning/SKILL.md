---
name: start-planning
description: "Prepare a Jira-based QA planning note with risks, questions, and related context in Obsidian or Markdown."
argument-hint: "Jira key, for example SUM-1234"
user-invocable: true
---

# Start Planning Automation

> **Source:** Adapted from the latest three planning screenshots. The five-step workflow and note fields are visible. **Editorial additions:** safe handling of existing notes, unavailable integrations, and a generic template fallback. Vault names and locations are configurable rather than copied from the source.

## When to Use

“Start Planning SUM-1234” for a new feature, story, or epic. This prepares planning material; it does not approve requirements or create executable tests.

## Procedure

1. Read SUM-1234 and relevant linked epics, tickets, and requirements through authorized Jira/Confluence access. Separate acceptance criteria from assumptions; record inaccessible sources.
2. Search the configured Obsidian vault for existing notes about the issue and its links. Reuse or update the relevant note without overwriting human answers or creating a duplicate.
3. Use the user's configured planning template and destination. Name a new note `Planning SUM-1234.md`. If Obsidian or its template is unavailable, produce the Markdown below in the agreed workspace and explicitly report the fallback.
4. Populate Jira Number, Risks, Questions, and Notes from evidence. Keep unresolved questions open. Add a proposed testing roadmap based on risks, clearly distinguished from approved decisions.
5. Save the note and return its location and populated fields for QA review before the planning meeting. Saving does not authorize sending messages or changing Jira.

## Generic fallback template — editorial addition

```markdown
# Planning SUM-1234
- Jira Number: SUM-1234
- Source: https://example.com/browse/SUM-1234

## Requirements and acceptance criteria
Summarize retrieved requirements with source references.
## Risks
Record impact, likelihood, and affected areas.
## Questions
List unresolved decisions for planning.
## Answers
Preserve human decisions and their dates.
## Testing roadmap
Propose coverage and implementation order.
## Notes
Record dependencies, assumptions, and missing evidence.
```

## Output

Report whether the note was created, updated, or only drafted; include its actual location, key risks/questions, unavailable sources, and outstanding QA decisions. Do not claim it was saved when only text was produced.

## Customization

Configure the vault, template, and destination in the consuming project. Use authorized source material only; redact customer details and secrets before sharing. Example URLs are placeholders, not endpoints to contact.
