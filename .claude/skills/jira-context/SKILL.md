---
name: jira-context
description: >-
  Analyzes a Jira ticket and produces a documentation brief: fetches the ticket
  and linked dev or Confluence pages, classifies whether the change is customer-facing (PUBLIC_PRODUCT_DOC, PUBLIC_TROUBLESHOOTING, BUG_FIX, INTERNAL_DOC,
  NOT_DOCUMENTABLE, INCIDENT_POSTMORTEM), finds the affected article, scores
  update complexity, and recommends the next skill. Use when the user gives a
  Jira ticket ID or URL (especially DOC-####) and asks what work it needs,
  whether it is documentable, or to triage it. Use before writing or editing any
  article. It does not write or update docs. A CANCEL decision is applied in
  Jira in the same run: the ticket is moved to Cancelled and the decision is
  posted as a comment. Do not wait for a separate cancel request.
---

Fetch a Jira ticket, determine whether documentation work is needed, classify
the type of change, find the affected article, and produce a clear brief.

## Scope — read exactly these files

1. This SKILL.md
2. `.agents/references/mcp-tools/setup.md` — verify Jira MCP is available first
3. `.agents/references/mcp-tools/jira.md` — Jira operations and status reference
4. `.agents/references/mcp-tools/confluence.md` — only if Jira ticket links to Confluence pages
5. The scanner precedent base — before Phase 3. Recall it with the command in "Record the run". A matching situation is the check that was done. Run those steps on this ticket. The verdict stands only when the steps come back the same way. Do not copy a verdict whose steps you did not run. Do not invent a situation the recall did not return.

This skill produces a brief. It does not make changes to documentation. When the decision is `CANCEL`, it does change the Jira ticket: status Cancelled, and one comment with the decision.

Phase 2c may search the published OpenAPI files and search `.mdx` files for a path or a behavior name. Open an article only when a search hit shows a sentence that states the old fact. Do not read articles to draft content.

## The decision is the public articles

Two kinds of ticket text. Decide which one this ticket is before reading the articles.

An agent created the DOC ticket when it has the label `docops-agent-v2` or `ai-enhanced`, or the description says an agent requested or drafted it. The description and every agent comment on that ticket are a claim. Do not copy the claim into an article. A developer ticket is not a person asking for the change. Acceptance criteria, a description, or a comment on the developer ticket do not make a missing sentence into work.

A person asks for the work only when both are true. A human wrote the request in the DOC ticket description or in a DOC ticket comment, and an agent did not create the DOC ticket. The request names the article and the customer fact to state. That request is the work.

Then read the `.mdx` articles the ticket names:

- An article that already states that fact needs no edit.
- An article that states a different fact is updated on that sentence.
- For a person's request, articles that do not state the fact are the work. The decision is `PROCEED`, and the brief names the article and the missing sentence.
- For an agent-created DOC ticket, `PROCEED` only when a published sentence is false. The developer ticket or a live check supplies the correct fact for that sentence. If no published sentence is false, `CANCEL`. Do not add a sentence because the developer ticket states a fact the article does not state.

A readiness comment that says the change is on preproduction, or not yet in production, is not a stop. Read the articles anyway. For an agent-created DOC ticket, production does not change the decision. If no published sentence is false now, none becomes false after the deploy. A missing sentence stays missing. The decision is `CANCEL`. Do not leave the ticket open until the deploy.

A developer ticket that adds or changes an OpenAPI file, a Swagger page, or a route the service serves is that team's work. Do not request that page. Do not report its status code. Do not write that the page is open, missing, or already the documentation. The customer documentation in this repository is the `.mdx` articles. Phase 2c still searches the mounted spec only to decide whether a new article would publish an API the docs site does not show. That search is not a sentence in the brief.

---

## Record the run

The decision is a row in the scanner precedent base, not a local table. `_private/` stays the investigation log only. Do not append the decision to `_private/ticket-precedents.md` or `_private/jira-context-decisions.md`.

Before Phase 3, recall what is already stored. From `C:\doc_writer\ai-docops`:

```powershell
.\.venv\Scripts\python.exe -m docops triage recall --question "the reusable fact of this ticket"
```

`NO MATCH` means no stored situation shares those words. A printed row is the check, not the decision. Run the steps it prints on this ticket. Verdict `no` is `CANCEL`, and verdict `yes` is `PROCEED`, only when those steps come back the same way. When a step comes back different, decide from that result. Do not record a second row when the steps come back the same.

A stored check that cancels because no published sentence is false does not apply when a person asked, in a DOC ticket an agent did not create, to state a fact the articles do not state. That result is the missing sentence. The decision is `PROCEED`. Do not copy that cancel.

An agent-created DOC ticket is a claim. The developer ticket stating the same fact is not that request. If no published sentence is false, the decision is `CANCEL`. Do not copy the claim into the article.

After the decision and before the chat brief:

1. Write `_private/jira-context/{TICKET}.md`. One file per ticket. Replace it if the same ticket is classified again. This file is the check, in the shape of `_private/jira-context/DOC-3086.md`. Each step has four lines: why this step, where you went, how you looked, and what came back. End with the rule that fired and the rules that were in reach and did not fire. Do not write a step you did not run.
2. When the decision is `CANCEL`, `PROCEED`, or `NOT_PORTAL`, and the repeated check did not already come back the same, write one JSON file and record it. `BLOCKED` is not a precedent: do not record it. Verdict is `no` for `CANCEL` and `NOT_PORTAL`, and `yes` for `PROCEED`. `situation` is a fact a later ticket can hit again. Do not name today's ticket, a product, or a flavor string as the situation. `reason` is why the article changes or does not. `trace` is the same check as the investigation file, not a summary of the verdict. `doc_key` is the ticket that was classified. `dev_key` is the linked developer ticket, or empty. A record without `trace` is refused.

```powershell
.\.venv\Scripts\python.exe -m docops triage record --file C:\path\to\precedent.json
```

The file is UTF-8 JSON: `doc_key`, `dev_key`, `verdict`, `situation`, `reason`, `trace`. The command prints `STORED`. If it prints `NOT DONE` or `the index was not updated`, say so in the brief and do not claim the scanner can see the row. Recall prints the trace under the verdict. A row whose recall does not print the steps is not a check.

3. When the decision is `PROCEED`, run the What's new triage in `.claude/skills/product-whats-new/SKILL.md`. Read `_private/whats-new-precedents.md` first. `Include` is the mark for the weekly report to managers, marketing, sales, and customers: record it and say one line in the brief. `Skip` is not news: record nothing and say nothing. `CANCEL` and `NOT_PORTAL` are `Skip`. This mark is not a row in the scanner precedent base.

4. When the decision is `CANCEL`, cancel the ticket in Jira and post the decision there. Do not wait for the user to ask. `PROCEED`, `BLOCKED`, and `NOT_PORTAL` do not change the Jira status.

   If the ticket is already Cancelled, do nothing. Do not post a second comment.

   Comment first, with `jira_comment_add_tool`. The body is the cancel block and nothing else:

   ```
   Decision: CANCEL
   Reason: [the same 1-2 sentences as the brief]
   ```

   Then move it to Cancelled. Read the transitions with `jira_workflow_get_transitions_tool` and use the transition whose destination is Cancelled. From Backlog that transition is `131`, as listed in `.agents/references/mcp-tools/jira.md`. If that id is not in the list, use the id the list gives for Cancelled. If the list has no Cancelled transition, say so in the brief and leave the status unchanged.

   A timeout is not a failure. Read the ticket once. If the comment is already there, do not post it again. If the status is already Cancelled, stop. Otherwise retry the failed call once. Do not use `jira_issue_create_tool`.

---

## Phase 1 — Verify MCP and fetch ticket

**Step 1.** Check that Jira MCP is available. If not — follow the instructions
in `.agents/references/mcp-tools/setup.md` and stop.

**Step 2.** Validate the ticket key format: must start with `DOC-` followed by numbers.
If the format is wrong — tell the user and stop.

**Step 3.** Fetch the ticket:
- Summary, description, status, reporter, assignee, labels
- All comments — read every one, blockers often appear here
- All linked issues — fetch the linked dev ticket if present

**Step 4.** Fetch the linked dev ticket (if exists):
- Description and acceptance criteria — most detailed technical spec
- Stakeholders field — critical for classification
- Labels and components — required to tell AI work from Customer Portal work
- Any linked Confluence pages — fetch if present

---

## Phase 2 — Status check

Check the ticket status against this table:

| Status | Can work? |
|--------|-----------|
| Backlog | YES |
| To Do | YES |
| Reopened | YES |
| In Progress | YES when the assignee is the owner of the Jira API token. NO when the assignee is a different person or the ticket has no assignee. |
| In Review | NO — already submitted for review |
| Blocked | NO — on hold |
| BLOCKED- Need Info | NO — waiting for SME answer |
| In SEO review | NO — treat as In Review |
| Done | NO — already completed |
| Cancelled | NO |

**If status is not in the YES list — do not classify the ticket.**

In Progress is decided by the assignee, not by the status name. The owner of the Jira API token is the `accountId` from `atlassianUserInfo` on the Atlassian connection for this site. Compare it with the assignee `accountId`. The same account means classify the ticket and start the work. A different account, or no assignee, means do not classify. Do not use JQL `currentUser()`: `jira_search_jql_tool` returns HTTP 410 on this server.

Append a row: Category `-`, Decision `BLOCKED`, Reason the status reason. Then report to the user:
```
Ticket: [TICKET-ID]
Status: [status]
Cannot start: [reason]
```

**Also scan all comments** for a person who says to wait:
- "wait for..." / "waiting for..."
- "on hold"
- "blocked by..." / "depends on..."

A person saying that is `BLOCKED`. Report it and leave the status unchanged.

An agent readiness comment is not that person. "not ready", "feature not released", "not in production", and "preproduction only" in that comment are not a stop. Continue to the article check. If no published sentence is false, `CANCEL`. Production does not make the missing sentence false.

---

## Phase 2b — Box documentation stays in scope

Run this before Phase 3. The Org Unit on the DOC ticket is not the source of truth. The drafting agent writes it, and it is often wrong. Open the linked developer ticket and read its labels and components.

The label `ai-enhanced` means an AI agent drafted the ticket text. It does not mean the product area is AI. Ignore that label in this phase. Do not stop classification because of it, and do not require the DOC ticket to carry it.

Org Unit `AI` on the DOC ticket does not prove the product area. Org Unit `Cloud` on the DOC ticket does not override the developer ticket.

The component `Everywhere AI`, `Everywhere AI (Inference Box)`, or a Box frontend change does not stop the ticket. Box documentation is in scope. Do not use `NOT_PORTAL`. Do not cancel the ticket because of that component.

The article is the Box page the ticket names. Those files live in the Box documentation repository, under `src/documentation/docs/`, not in this repository. Classify that page in Phase 3. Leave the Jira status unchanged until the user asks to change it.

---

## Phase 2c — An unpublished API is not a new article

Run this after Phase 2b and before Phase 3, whenever the DOC ticket or the developer ticket names an API path, an operation, a request or response field, or asks for a new API article or an edit under `api-reference/`. Skip this phase for a portal-only UI change that names no API.

A scanner ticket (label `docops-agent-v2`) proposing "new article", "customer-facing", or "how to" is a claim. It is not evidence. A live HTTP 200 on production is not publication. Production serves routes that are not in the public spec.

### What to open, and nothing else

1. List every path the two tickets name. Keep the path string, not a paraphrase.
2. Split those paths:
   - A path containing `/admin/` is an admin API. It is `INTERNAL_DOC`. Do not document it.
   - A path containing `/reseller/` belongs to the reseller spec, `api-reference/services_documented/{product}_reseller_api.yaml`. It is not a customer article unless an existing customer article already states that reseller behavior.
3. For each remaining path, search both published specs. Both must be checked, because they are not the same file:
   - The file `docs.json` mounts for that product. For IAM that is `api-reference/services_docs_mintlify_enriched/iam_api.yaml`. Read the `openapi.source` of the product group in `docs.json`. That file is what the customer sees in the API reference.
   - `api-reference/services_documented/{product}_api.yaml`. The API skills and CI treat this as the public spec.
4. Search `.mdx` for the same path and for the behavior name (the field, the error body, the old sentence). A hit is relevant only when the line states the fact the ticket changes. A different product using the same English words (CDN access control, storage ACL, a portal role) is not a hit.

### How to decide

| What the search shows | Decision |
|--------|----------|
| The path is in the published spec, and an article states the old fact | Continue to Phase 3. The later action is `UPDATE` of that sentence only. |
| The path is in the published spec, and no article states the old fact | Continue to Phase 3 only when the change is a rule the generated reference cannot carry and an existing article already walks that operation. Otherwise `CANCEL`: the reference already shows the operation, and a new page would duplicate it. |
| The path is in neither published file | `CANCEL`. A new article would be the first public description of an unpublished API. Do not edit the YAML to publish it. Backend owns `api-reference/`. |
| The developer ticket says `include_in_schema=False`, "internal spec only", or "no API shape or OpenAPI change", and the path is absent | `CANCEL`. The spec will not grow, and a narrative page must not replace it. |
| The error response already contains the fact the article would explain | `CANCEL`. The caller already receives it. A 403 that lists the missing permissions is such a fact. |
| The developer ticket is a bug or is labeled `security`, and it does not change a published operation | `CANCEL` as `BUG_FIX`, even when the DOC title has no `[BUG]`. Do not publish how a security check fails. |

The one exception to an absent path: an existing `.mdx` already documents that same operation and states a fact this change makes false. Then the action is `UPDATE` of that sentence, not a new article. The sentence must name the operation. A nearby article that talks about roles, tokens, or a similarly named feature is not that sentence.

When the table says `CANCEL`, record the run, cancel the ticket, and post the decision comment, as in "Record the run". Then output the cancel block from Phase 3. Do not run Phase 3 or Phase 4.

This gate is how DOC-3076, DOC-3073, and DOC-3078 are decided. DOC-3076 names `/iam/v2/policies`, which is absent from both IAM specs; the published IAM spec contains account, users, and API tokens only, and no article describes Access Control policies. DOC-3073 names audit-log routes that are absent from the IAM spec, the developer recorded no OpenAPI change, and the ticket is a security bug. DOC-3078 names load-balancer reads the developer left at `include_in_schema=False`. In each case the scanner asked for a new or updated page. The search above is the refusal.

---

## Phase 3 — Classify the ticket

Classification determines whether documentation work is allowed.
Phase 2c has already searched the spec and the articles. Do not search again for context.

### The primary test: Customer Decision & Planning

Ask: does knowing about this change help a customer do any of the following?

- [ ] Choose between product options or configurations
- [ ] Plan their architecture, resources, or costs
- [ ] Set correct expectations about system behavior
- [ ] Compare Gcore capabilities with alternatives
- [ ] Make operational decisions (monitoring, scaling, troubleshooting)

If **any box is checked** → likely PUBLIC_PRODUCT_DOC. Continue to category check.
If **none checked** → likely NOT_DOCUMENTABLE or INTERNAL_DOC. Verify with the rules below.

### Categories

**PUBLIC_PRODUCT_DOC** — document this
- New feature or change in the Customer Portal
- New public API endpoint customers can use
- Changed UI workflow, renamed element, new field
- New pricing tier, limit, or quota
- Automatic feature that affects performance, reliability, or planning decisions
- Documentation error (typo, wrong command, outdated screenshot) — always update

**PUBLIC_TROUBLESHOOTING** — document this
- Error message customers encounter and can troubleshoot
- Common mistake and how to fix it
- Workaround for a known limitation

**BUG_FIX** — cancel, do not document
- Ticket title contains `[BUG]` AND describes fixing broken product behavior
- Exception: if the bug is a documentation error (wrong text, broken link) → treat as PUBLIC_PRODUCT_DOC

**INTERNAL_DOC** — cancel, do not document
- Admin APIs (`/admin/v1/...`)
- Internal billing processes
- Features for internal teams (Team DX, DevOps, Support)
- Stakeholders in dev ticket are internal-only

**NOT_DOCUMENTABLE** — cancel, do not document
- Code refactoring, library update, infrastructure migration
- `api-reference/` YAML file changes — those are owned by backend developers
- Zero customer-facing effect

**INCIDENT_POSTMORTEM** — draft only, needs human approval
- Major service outage or security incident

### Hard rules (always apply)

**Rule 1:** If `[BUG]` is in the title AND it describes fixing broken *product* behavior → BUG_FIX → cancel. No exceptions.

**Rule 2:** If the only stakeholders in the dev ticket are internal teams → INTERNAL_DOC or NOT_DOCUMENTABLE → cancel.

**Rule 3:** If the ticket asks to modify files in `api-reference/` → NOT_DOCUMENTABLE → cancel. Backend team owns those files. A request to write a how-to in an `.mdx` file does not override this. The how-to is allowed only after Phase 2c has found the operation in the published spec and an existing article that already walks it.

**Rule 4:** "Automatic" or "behind the scenes" does NOT mean not documentable. If the feature affects what the customer gets — document it.

**Rule 5:** If no existing article exists AND the ticket has fewer than 3 sentences of useful customer-facing information AND stakeholders are internal → NOT_DOCUMENTABLE.

### Red flags (verify carefully before proceeding)

| Signal | Likely category |
|--------|----------------|
| `[BUG]` in title | BUG_FIX |
| `/admin/`, "internal", "admin API" | INTERNAL_DOC |
| "refactor", "merge", "consolidate" | NOT_DOCUMENTABLE |
| "library update", "lib", "dependency" | NOT_DOCUMENTABLE |
| "Team DX", "DevOps team", "Backend team" in stakeholders | INTERNAL_DOC |
| `api-reference/`, "OpenAPI", "swagger", "YAML spec" | NOT_DOCUMENTABLE |
| "GitLab to GitHub", "migrate repo", "publish internally" | NOT_DOCUMENTABLE |
| Developer ticket component `Everywhere AI` or `Everywhere AI (Inference Box)` | Box documentation. Continue classification against the Box page the ticket names. The label `ai-enhanced` only means an agent drafted the ticket. |

### Green flags (proceed)

| Signal | Category |
|--------|----------|
| "new feature", "new in portal" | PUBLIC_PRODUCT_DOC |
| "customer", "user" as audience | PUBLIC_PRODUCT_DOC |
| "how to", "guide", "tutorial" | PUBLIC_PRODUCT_DOC |
| "error message", "troubleshooting" | PUBLIC_TROUBLESHOOTING |
| "now supports", "started to support" | PUBLIC_PRODUCT_DOC |
| "pricing", "limits", "quotas" | PUBLIC_PRODUCT_DOC |
| "automatically enabled" + affects performance | PUBLIC_PRODUCT_DOC |

### If category requires cancel

Record the run, cancel the ticket, and post that block as the Jira comment. Then output exactly this in the brief — nothing more:

```
Ticket: [TICKET-ID]
Category: [category]
Decision: CANCEL
Reason: [1-2 sentences]
```

Do NOT summarize the ticket. Do NOT rephrase the information. Do NOT create
"alternative" internal documentation. CANCEL means CANCEL.

---

## Phase 4 — Find the affected article

Only reached if category is PUBLIC_PRODUCT_DOC or PUBLIC_TROUBLESHOOTING.

Search the repository for the relevant article:

```powershell
# By product or feature name
Get-ChildItem -Recurse -Filter *.mdx | Select-String -Pattern "feature name" -List | Select-Object -ExpandProperty Path

# By UI section path
Get-ChildItem -Recurse -Filter *.mdx | Select-String -Pattern "Cloud > Networking" -List | Select-Object -ExpandProperty Path
```

Determine the action needed:

| Situation | Action |
|-----------|--------|
| Existing article found, needs update | UPDATE |
| No existing article, sufficient info to write | NEW |
| No existing article, info too sparse | BLOCKED |

**For NEW action — verify before proceeding:**
- Phase 2c found the operation in the published spec, or an existing article already documents that operation. If neither is true, return to Phase 2c and cancel. Do not open a new article to introduce an unpublished API.
- Does the ticket describe a clear customer use case?
- Are there enough technical details to write accurately?
- If info is sparse (< 3 useful sentences) → BLOCKED, ask user for more context

---

## Phase 5 — Assess complexity

For UPDATE actions only. Determines which skill to use next.

Score the update based on these signals:

| Signal | Score |
|--------|-------|
| 2–3 articles affected | +2 |
| 4+ articles affected | +3 |
| Screenshots need updating | +2 |
| New feature added or removed | +2 |
| Cross-links between articles needed | +1 |
| Migration or upgrade involved | +2 |
| Typo, grammar, broken link | -3 |

**Score 0–2 → SIMPLE** — a targeted text change in one location
**Score 3+ → COMPLEX** — involves multiple locations, restructuring, or screenshots

A developer ticket is a point fix, not an epic. The scope is the sentence that states the old fact. Do not repeat the new fact in other articles, tabs, examples, or the API spec. If one sentence is wrong, the scope is that sentence. Name a second place only when that place states the same outdated fact.

---

## Output

Skip this section when the category requires cancel. That path already wrote the row and its short block.

The first sentences of the chat brief name the public articles and whether a sentence in them is false. Do not open with a service-hosted API page.

Otherwise append the decisions-file row first, then produce this brief:

```
## Jira context: [TICKET-ID]

### Classification
- Category: [category]
- Decision: [PROCEED / CANCEL / BLOCKED]

### What changed
[1 paragraph: what the product change is, who it affects]

### Affected documentation
- Article: [path, or "none found"]
- Action: [UPDATE / NEW / CANCEL / BLOCKED]
- Complexity: [SIMPLE / COMPLEX] (for UPDATE only)

### Scope of work
[Only the sentences that are wrong. One wrong sentence is one edit. Do not list places that do not state the old fact.]

### Suggested next skill
[One of the following:]
- Simple text update → load skill update-page
- Complex update (multiple locations, screenshots) → load skill update-page
- New article needed → load skill write-from-scratch
- Blocked — needs more context → ask user for [specific missing info]
- Cancel → no documentation work needed
```
