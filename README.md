# AI-Assisted QA — Playwright TypeScript and Cursor

By Mahir Alkan. Works with any team’s tickets; **ABC-1234** and **XYZ-5678** are examples, not defaults.

Reusable QA skills, always-on Cursor standards, and editable Word templates for a native Playwright Test + TypeScript framework. This repository is an instruction library: it does not bundle an application, Playwright dependencies, or executable application tests.

## What changed

The original screenshot-based roadmap has been adapted at the user's request to native `.spec.ts` tests and folder-based `.docx` deliverables. The eight existing skill names are retained; five task-specific skills from the supplied standards are added. Each skill labels screenshot-derived, reconstructed, or newly proposed content. Private source details and original screenshots are not published.

## Team-aware tickets and document naming

The same rules and skills work across teams. Resolve the actual ticket from the request or a confirmed tracker, branch, or run reference. Use its canonical project prefix as `team_key` and its full key as `ticket_key`. A team's display name may differ from its tracker prefix: confirm that mapping rather than inventing an issue key. If the ticket is missing or ambiguous, ask for it; never fall back to ABC or another example.

- **ABC-1234:** tag `@ABC-1234`; planning document `docs/ABC/ABC-1234/ABC-1234-planning.docx`.
- **XYZ-5678:** tag `@XYZ-5678`; planning document `docs/XYZ/XYZ-5678/XYZ-5678-planning.docx`.
- **General convention:** `docs/{team_key}/{ticket_key}/{ticket_key}-<document-type>.docx`. Keep run IDs in run summaries, bug drafts, and investigations.
- **Release notes:** `docs/{team_key}/releases/{version}/{team_key}-{version}-release-notes.docx`. Confirm the release's team and refs; for a cross-team release, keep per-team outputs unless the user explicitly chooses a shared destination.

Replace placeholders in paths and the example keys in commands, templates, titles, tags, and prompts with the resolved values. Braced placeholders are not literal folder names. Use exact ticket matching, escape keys in regexes, validate path components, and never reinterpret ticket text as shell code. Keep different teams and tickets in separate folders; updating one must not overwrite another's documents. The `docs/` root can be changed to an explicitly configured location such as `doc/`, while preserving the team/ticket/filename convention.

## Install in Cursor

1. Copy `.cursor/rules/playwright-typescript.mdc` and the desired `.cursor/skills/<skill-name>/` folders into your consuming framework, merging with existing files rather than overwriting unrelated configuration.
2. Copy `docs/templates/` into that project's `docs/templates/`. Create generated QA documents under `docs/{team_key}/` as described below. Keep credentials and run evidence out of public commits.
3. Open the framework in Cursor and confirm the rule/skills are discovered in your installed version. The rule uses `alwaysApply: true`; individual skills are selected for relevant tasks. Ask, for example, “Start planning ABC-1234” or “Write a UI test for ABC-1234.”
4. Configure the real test environment, Jira access when needed, installed runner, fixtures, and DOCX creation/rendering tools. No integration is claimed installed merely because a skill exists.

Root `skills/` remains canonical as originally requested. Committed `.cursor/skills/` copies are generated for Cursor; edit source files and run these cross-platform commands from this repository:

```text
node scripts/sync-cursor-skills.mjs
node scripts/sync-cursor-skills.mjs --check
```

The synchronizer preserves bodies and portable metadata, including the PR skill's explicit-invocation setting. It omits source-only UI hints and never deletes unmanaged skill folders. Long templates belong in skills; always-on standards remain short. The pasted Claude-specific layout is converted to Cursor's `.mdc` rules and `.cursor/skills/`; no Claude installation is required.

For GitHub Copilot, copy the canonical skill folders into `.github/skills/` in the consuming project and configure equivalent project-wide standards there. Root `skills/` alone is not an installation location. See [Copilot skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills), [Cursor rules](https://cursor.com/docs/context/rules), and [Cursor skills](https://cursor.com/docs/context/skills).

## Skills

### QA lifecycle — eight adapted skills

- [start-planning](skills/start-planning/SKILL.md): requirements, risks, questions, and decisions in `{ticket_key}-planning.docx`; detailed screenshot workflow adapted to Word.
- [create-test-plan](skills/create-test-plan/SKILL.md): acceptance-criterion and case mapping in `{ticket_key}-test-plan.docx`; reconstructed from the roadmap.
- [update-test-plan](skills/update-test-plan/SKILL.md): reconcile the Word plan with native test coverage and synchronize authorized Jira content; reconstructed scope rules are labeled.
- [implement-automation](skills/implement-automation/SKILL.md): implement reviewed cases with typed tests, Page Objects, and fixtures; previously proposed skill.
- [run-tests-for](skills/run-tests-for/SKILL.md): discover exact ticket scope, execute native tests, and produce a Word summary; screenshot-derived with generic replacements.
- [create-bug-from-run](skills/create-bug-from-run/SKILL.md): triage native run evidence and write Word bug drafts; missing source continuation is reconstructed.
- [create-pr](skills/create-pr/SKILL.md): final-diff review, concise Markdown PR content, and verified publishing status; detailed screenshot workflow adapted to TypeScript checks.
- [create-release-notes](skills/create-release-notes/SKILL.md): Word release notes for a verified change range; only the name was visible, so its implementation is proposed rather than transcribed.

### Framework tasks — five additions

- [write-ui-test](skills/write-ui-test/SKILL.md): Page Object fixtures, Arrange/Act/Assert, web-first assertions, and bounded stability checks.
- [create-page-object](skills/create-page-object/SKILL.md): readonly locators, action methods, typed fixtures, and assertions in specs.
- [write-api-test](skills/write-api-test/SKILL.md): request fixtures, authentication fixtures, status/body/runtime-schema checks.
- [debug-flaky-test](skills/debug-flaky-test/SKILL.md): trace evidence, bounded reproduction, diagnosis, fixes, and ticketed quarantine.
- [test-data-setup](skills/test-data-setup/SKILL.md): typed builders, isolated API setup, and failure-safe cleanup.

The first two additions adapt the pasted detailed templates; the final three expand its requested outlines. Repeated deterministic failure is not called flaky. Three passing attempts are a limited stability check, not proof of reliability. Fixture teardown implements the supplied per-test cleanup intent more reliably than a shared cleanup registry.

## Word documents and folders

Reusable blank templates are real DOCX files with editable fields, not Markdown files with a different extension:

- [Planning template](docs/templates/planning-template.docx)
- [Test-plan template](docs/templates/test-plan-template.docx)
- [Run-summary template](docs/templates/run-summary-template.docx)
- [Bug-report template](docs/templates/bug-report-template.docx)
- [Release-notes template](docs/templates/release-notes-template.docx)

```text
docs/
  templates/                         Reusable, team-neutral Word templates
  ABC/
    ABC-1234/
      ABC-1234-planning.docx
      ABC-1234-test-plan.docx
      ABC-1234-run-<run-id>.docx
      ABC-1234-bug-<run-id>-<number>.docx
      ABC-1234-flaky-investigation-<run-id>.docx
    releases/<version>/
      ABC-<version>-release-notes.docx
  XYZ/
    XYZ-5678/
      XYZ-5678-planning.docx
      XYZ-5678-test-plan.docx
```

This tree illustrates generated outputs; it does not claim a ticket was planned or tested. Create documents with a DOCX-aware tool/library, preserve human edits, and render/inspect every page. If those tools are unavailable, report the limitation. Do not silently substitute Markdown. Generated team document folders and raw reports are ignored by default; share only deliberately reviewed, authorized content. Templates are tracked. PR descriptions and machine-readable run artifacts keep their native formats.

## Native Playwright workflow

1. **Plan:** read authorized Jira/requirements and create a Word planning document. QA resolves questions and records decisions.
2. **Design:** create the Word test plan with stable case IDs, acceptance-criterion links, expected results, priority, planned UI/API specs, and manual gaps.
3. **Implement:** write typed native tests, Page Objects, fixtures, and data builders. Update the plan to distinguish planned and implemented coverage.
4. **Sync:** synchronize a reviewed Word-plan summary and code references to Jira only when authorized. Keep human content and avoid duplicate updates.
5. **Run:** execute exact ticket scope, inspect fresh reports, and save a Word run summary. Classify failures before drafting bugs.
6. **Review:** prepare a PR and release-notes draft. Human QA sign-off considers requirements coverage, manual checks, skipped/quarantined tests, open defects, and release needs.

The Word test plan defines intended coverage; native repository specs define implemented behavior; run artifacts establish execution evidence. Jira is a synchronized view, not a replacement for those sources.

## Skill usage timeline

Follow this sequence for your resolved ticket (**ABC-1234** is the example below). The stages show order, not fixed dates or durations; planning, implementation, and review can overlap. Use the supporting skills only when the task needs them. Cursor's always-on framework rule applies throughout.

```mermaid
timeline
    title Example ticket ABC-1234 — substitute your actual team ticket
    section Before implementation
        1. Plan : start-planning
                : Ticket-prefixed planning DOCX
                : QA resolves risks and questions
        2. Design : create-test-plan
                  : Ticket-prefixed test-plan DOCX
                  : QA reviews expected outcomes
    section Build and validate
        3. Implement : implement-automation
                     : create-page-object and test-data-setup as needed
                     : write-ui-test and write-api-test
                     : Native TypeScript specs and fixtures
        4. Reconcile : update-test-plan
                     : Refresh Word coverage mapping
                     : Sync Jira only when authorized
        5. Execute : run-tests-for
                   : Fresh reports and run summary DOCX
        6. Triage if needed : create-bug-from-run for supported product defects
                            : debug-flaky-test for intermittent failures
                            : Fix the cause and return to execution
    section Review and release
        7. Review : create-pr
                  : Verified changes and validation evidence
                  : Human code review and QA decision
        8. Release draft : create-release-notes
                         : Team-prefixed release-notes DOCX for a verified change range
                         : Human release approval remains separate
```

### Example prompts at each stage

1. **Planning:** “Use start-planning for ABC-1234.” Review `docs/{team_key}/{ticket_key}/{ticket_key}-planning.docx`, answer open questions, and record decisions before finalizing expected behavior.
2. **Test design:** “Use create-test-plan for ABC-1234.” Review `docs/{team_key}/{ticket_key}/{ticket_key}-test-plan.docx` for acceptance-criterion coverage, expected results, manual checks, and planned UI/API cases.
3. **Implementation:** “Use implement-automation for the reviewed ABC-1234 cases.” Use **create-page-object** for missing page behavior, **test-data-setup** for owned data and cleanup, and **write-ui-test** / **write-api-test** for the relevant test layer. Reuse existing objects and fixtures first.
4. **Coverage update:** “Use update-test-plan for ABC-1234.” Reconcile planned and implemented coverage in the Word plan; include Jira synchronization only within the authorized scope. Repeat this step whenever requirements or coverage change.
5. **Execution:** “Use run-tests-for for ABC-1234.” Verify the exact selected tests and inspect `docs/{team_key}/{ticket_key}/{ticket_key}-run-<run-id>.docx` plus the original run artifacts. Zero execution or all-skipped scope is not a pass.
6. **Failure handling, when needed:** “Use create-bug-from-run for ABC-1234” produces evidence-backed product-bug drafts. “Use debug-flaky-test for the intermittent ABC-1234 failure” investigates mixed outcomes. For automation, environment, data, or unknown failures, diagnose the cause instead of automatically filing a product bug. After a fix, update the plan if coverage changed and repeat execution; retain earlier evidence.
7. **PR and QA review:** “Use create-pr for the ABC-1234 changes.” Review the final diff and actual validation results. Human QA considers manual coverage, skipped/quarantined tests, unresolved defects, and acceptance criteria; a green run alone does not establish sign-off. PR preparation can happen earlier when iterative review is useful.
8. **Release notes:** “Use create-release-notes for the confirmed release range, including ABC-1234.” Save the draft to `docs/{team_key}/releases/{version}/{team_key}-{version}-release-notes.docx`. Confirm the actual version and refs; drafting notes does not publish a release or imply approval.

Bug drafts use `docs/{team_key}/{ticket_key}/{ticket_key}-bug-<run-id>-<number>.docx`; intermittent-failure investigations use `docs/{team_key}/{ticket_key}/{ticket_key}-flaky-investigation-<run-id>.docx`. Skip the triage stage when no failures need investigation, but still review coverage gaps. All example prompts refer to the linked skills above; replace the example ticket, paths, and release range with the real authorized scope.

## Framework conventions

See the concise [always-on Cursor rule](.cursor/rules/playwright-typescript.mdc). Expected consuming-project structure:

```text
tests/ui/       UI .spec.ts tests
tests/api/      API .spec.ts tests
pages/          PascalCase Page Objects
fixtures/       Typed custom fixtures and authentication
types/          Interfaces and types
utils/          Helpers and data builders
test-data/      Static synthetic data
schemas/        Runtime API response schemas
config/         Environment configuration
```

Use strict TypeScript, awaited operations, meaningful assertions, isolated data, and secrets supplied through validated configuration. Locator priority is role → label → text → test ID. Locators live in Page Objects; specs assert on them. Fixed sleeps, XPath/long CSS chains, `any`, floating promises, and branching/loop logic inside test bodies are prohibited by the supplied standards. Declaration-time parameterization is allowed.

Use native tags `@ABC-1234` plus `@smoke` or `@regression` and `@ui` or `@api` as applicable. Confirmed flaky tests use ticketed `test.fixme` quarantine and count as skipped coverage. This replaces the original test-generation/tag conventions; no Gherkin compilation is required.

For a consuming framework with Playwright and scripts already installed:

```text
npx tsc --noEmit
npm run lint
npx playwright test
npx playwright test tests/ui/login-flow.spec.ts
npx playwright test --grep "(^|\s)@ABC-1234(\s|$)" --list
npx playwright test --grep "(^|\s)@ABC-1234(\s|$)"
```

Project names and paths must match actual configuration. Use default browser discovery and config-based service URLs. Suggested policy: traces on first retry, failure-only screenshots, two CI retries, and resource-appropriate limited workers. Diagnostic runs can override retries and traces while retaining evidence. See Playwright's [annotations](https://playwright.dev/docs/test-annotations), [retries](https://playwright.dev/docs/test-retries), and [reporters](https://playwright.dev/docs/test-reporters).

## Review and sharing

- Verify sources, permissions, and test environment before acting. Public URLs use `example.com`; ticket examples are illustrative. Bind all real actions and document names to the actual team/ticket.
- Preserve unknown or cropped source material as explicitly reconstructed guidance; do not claim exact transcription or ownership rights from screenshots.
- Keep credentials, authentication state, private endpoints, proprietary details, and real customer data out of documents, traces, commits, and uploads.
- Drafting, saving, posting Jira content, pushing commits, creating PRs, and publishing releases have separate observable statuses. Never claim an external action succeeded without verification.
- This library's structural checks and template review do not establish live application coverage or integration success.
