# AI-Assisted QA Roadmap: Skills-Based Test-First Workflow

By Mahir Alkan · Project: **SUM**

> **Source and adaptation note:** This English edition reproduces the readable content and section sequence of ten supplied screenshots, with project references replaced by `SUM` and `SUM-1234`. Employer-specific account references and browser/interface details are omitted. Missing or cropped text is explicitly marked **Reconstructed** below; it is not a verbatim transcription. The screenshots themselves are not included.
>
> **Implementation scope:** This is a workflow roadmap, not a bundled automation framework. Skills, commands, paths, Jira fields, and integrations described here must be implemented and configured in the SUM automation repo. Their presence or behavior is not established by this README.

## Overview

This page describes our **new test-first approach** to QA using **AI skills** in Cursor / GitHub Copilot. Instead of waiting for development to finish before writing tests, QA starts during planning: review requirements, define a testing roadmap, write Gherkin scenarios early, sync them to Jira, implement automation as the feature lands, and run tagged tests on demand.

Every step is driven by a **skill**: a version-controlled instruction file in `.github/skills/` that tells the AI exactly what to do, which tools to use, and what output to produce.

### The core loop

```text
Plan → Write tests first → Sync to Jira → Implement & run → Report back to Jira
```

### AI-Assisted Test-First Workflow — SUM-1234

```mermaid
flowchart TD
    A["Jira ticket SUM-1234 created"] --> B["Start Planing SUM-1234 (skill)"]
    B --> C["Obsidian planning note —<br/>Risks, Questions, Testing roadmap"]
    C --> D["Create test plan for SUM-1234 (skill)"]
    D --> E["Gherkin scenarios in features/ —<br/>@story:SUM-1234 @suite:wip"]
    E --> F["QA reviews and commits to branch"]
    F --> G["update test plan SUM-1234 (skill)"]
    G --> H["Jira Test Plan field updated"]
    F --> I["Implement step definitions —<br/>Remove @suite:wip"]
    H --> J["Run tests for SUM-1234 (skill)"]
    I --> J
    J --> K{"All pass?"}
    K -->|Yes| L["QA sign-off on ticket"]
    K -->|No| M["create bug /<br/>create bug from run"]
    M -->|Dev fixes → re-run| J
```

The diagram preserves the source flow. `Start Planing` retains the spelling of the visible skill trigger; confirm the actual trigger in the SUM skill implementation before use.

## Example: working on story SUM-1234

| Phase | What you do | Skill trigger |
| --- | --- | --- |
| 1. Plan | Review ticket, risks, and testing roadmap | `Start Planing SUM-1234` |
| 2. Test-first | Draft Gherkin scenarios before or alongside dev | `Create test plan for SUM-1234` |
| 3. Sync | Push scenarios from repo into Jira Test Plan field | `update test plan SUM-1234` |
| 4. Execute | Run all tests tagged for the ticket | `Run tests for SUM-1234` |

The source quick-reference table has four phases; the detailed sections below separate implementation (Phase 4) from execution/reporting (Phase 5).

## Why test-first with AI skills?

| Traditional approach | New AI-assisted test-first approach |
| --- | --- |
| Tests written after dev is done | Scenarios drafted during or before implementation |
| Test plan lives only in Jira | Test plan lives in **repo + Jira** (repo is source of truth) |
| Manual Jira updates after each change | `update-test-plan` syncs scenarios automatically |
| Ad-hoc test runs | `run-tests-for` runs tagged tests and posts results to Jira |
| Inconsistent planning notes | `start-planning` creates structured Obsidian notes from Jira |

**Benefits:**

- Requirements gaps surface earlier (during planning, not at the end of the sprint)
- Scenarios are traceable via `@story:SUM-1234` tags
- Jira Test Plan field stays in sync with the repo
- Test runs are repeatable and documented on the ticket

## Prerequisites

Before using this workflow, each team member needs:

### 1. IDE with AI agent (Cursor or VS Code + Copilot)

- Copilot Chat / Cursor Agent enabled
- Signed in with an authorized project account *(employer-specific wording removed)*

### 2. MCP servers configured (`.vscode/mcp.json`)

| MCP | Purpose | Required for |
| --- | --- | --- |
| **Atlassian** | Jira read/write | All skills that touch Jira |
| **Playwright** | Live browser interaction | Locator discovery, UI exploration during test writing |
| **Obsidian** | QA Quick Notes vault | `start-planning` skill |
| **ReportPortal** (optional) | Query past test failures | Debugging and failure analysis |

Setup reference from the source, adapted for SUM: `docs/ai-skills.md` in the **SUM repo**. This path is a setup-document convention, not a file supplied with this README; no internal document is reproduced or linked.

### 3. Repository access

- Clone **SUM**
- Local env files in `envs-local/` (not committed)
- Playwright browsers installed

---

## Phase 1: Plan and define the testing roadmap

> **Reconstructed section:** The detailed Phase 1 screenshot is missing. The heading and prose below are reconstructed from the visible overview, diagram, example table, and checklist.

**When:** During planning, before or alongside development.

**Skill:** `Start Planing SUM-1234`

**What the AI does:**

1. Reads the Jira ticket and available requirements.
2. Creates a structured Obsidian planning note with risks, questions, and a testing roadmap.

**What QA does:**

- Reviews the ticket and planning note for accuracy.
- Adds domain knowledge and defines the testing roadmap.
- Fills in **Answers** in Obsidian after the planning meeting.
- Updates **Risks** and **Notes** with decisions from the session.

## Phase 2: Write tests first

> **Reconstructed section:** The detailed Phase 2 content is not visible. The actions below are reconstructed from the overview, workflow diagram, phase table, and checklist. Only the headers of the planning-note mapping table are visible; its rows below are reconstructed.

**When:** Before or alongside feature implementation.

**Skill:** `Create test plan for SUM-1234`

**What the AI does:**

1. Drafts Gherkin scenarios in `features/` using the requirements and planning decisions.
2. Links scenarios to `@story:SUM-1234` and applies suite and severity tags.
3. Marks incomplete work with `@suite:wip`.

**What QA does:**

- Reviews, edits, and approves scenarios.
- Checks that scenarios reflect the agreed requirements and testing roadmap.
- Commits feature files to a branch.

| Planning note field | How it drives tests |
| --- | --- |
| Risks *(reconstructed)* | Identify negative cases and areas needing additional coverage. |
| Questions / Answers *(reconstructed)* | Resolve ambiguity before finalizing expected behavior. |
| Testing roadmap *(reconstructed)* | Guide scenario scope and implementation order. |
| Notes *(reconstructed)* | Capture decisions that affect scenario expectations. |

## Phase 3: Sync tests to Jira

**When:** After feature files are committed: run any time scenarios change.

**Skill:** `update test plan SUM-1234`

**What the AI does:**

1. Resolves scope (Story → that story; Epic → all linked stories; Task/Bug → **source continuation cropped; exact scope rule unavailable**).
2. Searches `features/**/*.feature` for matching tags:
   - `@story:SUM-1234`
   - `@task:SUM-1234`
   - `@bug:SUM-1234`
   - `@fix-plus:SUM-1234`
3. Updates the Jira **Test Plan** field on Story issues with full Gherkin scenario content. *(The final word “content” is reconstructed from the cropped line.)*
4. Adds comments on matched Bug / Task / Fix-plus issues.

**What QA does:**

- Verify the Jira Test Plan field matches the repo
- Confirm no duplicate or stale scenarios were synced

**Important:** The repository is the **source of truth**. Jira reflects what is in `features/`. Re-run synchronization after meaningful scenario changes. *(The final sentence is reconstructed from a cropped line.)*

---

## Phase 4: Implement automation and finalize steps

**When:** As development delivers the feature (or in parallel if APIs/UI are available in test). *(The end of the parenthetical is cropped; its completion is reconstructed.)*

**What QA / AI does (no dedicated skill: use Copilot Chat):**

- Fill in `@suite:wip` step definitions
- Use Playwright MCP to discover stable selectors (`getByTestId` → `getByRole` → **remaining selector preference cropped and not reconstructed**)
- Prefer API setup over long UI flows where possible
- Run locally to validate:

```bash
npm run bdd:gen && \
PLAYWRIGHT_BROWSERS_PATH="$HOME/Library/Caches/ms-playwright" \
ENV=test-us GREP="@story:SUM-1234" PROJECT="chromium api" WORKERS=2 \
node scripts/run-playwright.mjs
```

This command is transcribed from the source with the ticket renamed. The browser-cache path is macOS-specific; `test-us` is an example environment label. Confirm the scripts, environment, and project names in SUM before running it. No environment values or credentials are included.

**What QA does:**

- Review step definitions for flakiness (no hardcoded waits)
- Ensure tests are parallel-safe and independent
- Open PR with `create pr` skill when ready

## Phase 5: Run tests and report to Jira

**When:** Feature is ready for QA sign-off, or on demand during development.

**Skill:** `Run tests for SUM-1234`

**What the AI does:**

1. Runs `npm run prebuild` and `npm run reports:clean`
2. Executes all tests tagged with SUM-1234
3. Reviews results in `/reports`
4. Posts a summary comment on the Jira ticket
5. Uploads report attachments via `scripts/upload-report-to-jira.mjs`

**What QA does:**

- Review pass/fail results
- For failures: use `create bug` or `create bug from run` to draft Jira bugs
- Re-run after fixes

## Human vs AI responsibilities

| Activity | AI | QA (human) |
| --- | --- | --- |
| Read Jira / Confluence | ✅ Drafts summary | ✅ Validates accuracy |
| Identify risks and questions | ✅ Proposes list | ✅ Adds domain knowledge |
| Write Gherkin scenarios | ✅ Drafts | ✅ Reviews, edits, approves |
| Write step definitions | ✅ Drafts | ✅ Reviews selectors, waits, data |

> **Source limitation:** The right edges of the last three human-responsibility cells are partially cropped; the endings above are reconstructed from readable fragments. Any rows below “Write step definitions” are not visible and are not claimed as transcribed.

## Tag conventions (required)

Every scenario must include:

| Tag | Example | Purpose |
| --- | --- | --- |
| Jira link | `@story:SUM-1234` | Traceability: enables `run-tests-for` and `update-test-plan` |
| Suite | `@suite:sanity` or `@suite:smoke` | CI suite membership |
| Severity | `@severity:critical` | ReportPortal / prioritization |
| WIP (temporary) | `@suite:wip` | Marks incomplete scenarios: removed before release |

**Never use:** `@fixme` or `@skip` (breaks playwright-bdd compilation). Use `@ignore` or `@suite:manual` instead.

*The preceding rule is preserved as a source-project convention; compatibility has not been verified against a SUM implementation. WIP is temporary, not required on completed scenarios.*

---

## Supporting skills (use when needed)

> **Reconstructed table:** Only the heading and column headers are visible. These rows use triggers explicitly visible elsewhere in the screenshots; the original table rows and any additional skills are unavailable.

| Situation | Skill trigger |
| --- | --- |
| Automation changes are ready for review | `create pr` |
| A failure needs a Jira bug draft | `create bug` |
| A test run provides evidence for a Jira bug draft | `create bug from run` |

## Checklist

*The checklist section title is reconstructed; the following subsection headings and items are visible in the source.*

### Before planning

- [ ] Jira ticket SUM-1234 is accessible
- [ ] MCP servers connected (Atlassian, Obsidian)
- [ ] Obsidian vault open if using planning skill

### Test-first authoring

- [ ] Ran `Start Planing SUM-1234`
- [ ] Reviewed planning note and defined testing roadmap
- [ ] Planning note **Answers** filled in Obsidian after planning meeting
- [ ] **Risks** and **Notes** updated with decisions from the session
- [ ] Ran `Create test plan for SUM-1234`
- [ ] Scenarios tagged with `@story:SUM-1234`, `@severity:*`, `@suite:*`
- [ ] Incomplete work marked `@suite:wip`
- [ ] Feature files committed to branch

### Sync and execution

- [ ] Ran `update test plan SUM-1234`
- [ ] Jira Test Plan field matches repo scenarios
- [ ] Step definitions implemented; `@suite:wip` removed
- [ ] Ran `Run tests for SUM-1234`
- [ ] Results reviewed; bugs filed if needed
- [ ] PR opened and merged

---

## Public-use notes and source gaps

*Editorial additions for this public SUM edition; not part of the transcribed source.*

- SUM and SUM-1234 are illustrative project references. No private ticket contents, internal service URLs, credentials, environment files, customer data, or proprietary implementation code are included.
- Use authorized integrations and review generated scenarios, reports, and attachments before sharing them. Keep secrets and sensitive test data out of commits and reports.
- The source diagram's “All pass?” decision is a simplified workflow. Human QA sign-off should also consider coverage, incomplete or skipped scenarios, unresolved defects, and release requirements. Classify failures before filing product bugs.
- The source's detailed Phase 1–2 text, planning-note table rows, supporting-skill rows, and possible additional responsibility rows were not captured. Reconstructions are labeled at their locations; unavailable scope and selector rules remain explicitly unspecified.
- Trigger spelling/capitalization and the four-phase summary versus five-phase detail are preserved rather than silently changed. The Mermaid diagram reproduces the visible branches and feedback loop.
- This README describes an intended workflow. It does not claim that the referenced skill files, scripts, or integrations have been installed, tested, or published with it.
