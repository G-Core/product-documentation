---
name: product-whats-new
description: Decide once whether a finished documentation change belongs in the weekly report. Write the decision in _private/whats-new-precedents.md. If the ticket or PR is already named there, stop and do not analyze again. Commit or push a What's new file only for Include, and only when the user asks to publish the weekly report.
---

# Product What's New — Claude Code

## One decision, then stop

The decision is made once, in the same step as the article edit. Write the ticket or PR into `_private/whats-new-precedents.md` before the task summary.

If that ticket or PR is already named in the file, that row is the decision. Stop. Do not read the diff, the public What's new page, or `.whats-new/` again.

`Include` is the weekly report. A file in the repository is created, edited, committed, or pushed only for `Include`, and only when the user asks to publish that report. `Skip` stays in the local file. It is not a page edit and it is not a commit.

## Purpose

Separate **product news** from **documentation edits**. A changed article is evidence to investigate, not evidence that a product changed. Review each completed documentation task, including small fixes, without creating noise or inventing releases.

## Modes

- **Triage** (default): one ticket, once. Write the row in `_private/whats-new-precedents.md`. Do not edit or push a What's new file.
- **Publish** (explicit request): publish the `Include` rows already in that file. Do not triage them again. Do not publish a `Skip`.
- **Audit** (explicit request only): the user names the tickets. Do not start an audit after an ordinary edit.

**Automatic invocation is not guaranteed by SKILL.md alone.** To ensure triage after every article, add the one-line integration instruction from `references/integration.md` to the parent documentation workflow or project `CLAUDE.md`. Never run a broad audit automatically after each small edit.

## Required input and evidence

Inspect the **ticket/release context**, before/after diff, the resulting article, and relevant linked product/release information available in the workspace. If only the article is available, do not infer that its subject was just released. Use repository tools and existing local evidence; do not assume access to Jira, Slack, or external systems. Identify the affected product and its documentation landing page from the actual repository navigation configuration, not from a hardcoded product list.

When evidence is incomplete, ask for the missing fact only if needed to finish the main task; otherwise mark `Needs verification` and continue.

A check on the preprod Customer Portal is a check of the product. Behavior that worked there is the production behavior. A production check is the same evidence. Do not replace either check with `Needs verification`, and do not ask for the same clicks again on production.

## Decision procedure (run for every completed doc task)

Before step 1, read `_private/whats-new-precedents.md`. If the ticket or the PR is already named in an Example cell, that row is the decision. Stop. Do not read the diff again, do not run the steps below, and do not open the public What's new page.

If it is not named yet, match the diff to a Situation. The more specific row wins. A matching row is the Include or Skip decision. Do not re-argue it. In that same step, add the ticket or PR to the Example cell. Append one row only when the distinguishing fact is new. The file is local. Do not copy it into the public repository. If the file is missing, say so and do not invent a substitute.

1. **Identify the underlying change.** Is this a new product capability, material improvement, changed behavior/default/limit, deprecation, breaking change, availability/region/pricing change, or impactful customer-facing fix? Or merely new wording, screenshots, translation, navigation, formatting, examples, regression correction, or clarification of existing behavior?
2. **Determine customer impact.** Can a user do something new, must they act differently, does an integration change, or is there a meaningful effect on reliability, compatibility, security, pricing, limits, or availability? State who is affected and what changed, not just a feature name.
3. **Establish novelty and availability.** Find evidence the product change actually shipped and when it became available. Ticket creation, documentation publication, PR merge, or new page creation **are not** release evidence by themselves. A newly documented old capability is not automatically news.

   **A portal check is release evidence.** If this work used the behavior on the preprod or production Customer Portal and it worked, customers have that behavior. Preprod is not a weaker check. Record that check as the availability evidence. Then choose `Include` or `Skip` from what the customer gained. Do not mark `Needs verification`.

   Do not wait for a Jira status, a workflow button, a resolution date, or a comment that some other bug is still open. A ticket left In Progress does not remove a capability that already worked on preprod or production. `Needs verification` means the change was not seen working on preprod or on production, and nothing else shows that customers can use it. Do not use `Needs verification` to demand the same check again on production.
4. **Check duplicates only for Include.** Several tickets may describe one product event. Search the public What's new page only after the decision is Include, and only to see whether that event is already published. A Skip does not open that page.
5. **Decide:**
   - `Include`: verified, customer-relevant product change, not already published. This is the only decision that belongs in the weekly report. A small but impactful change can qualify.
   - `Skip`: documentation-only work, inconsequential product change, or already covered. The decision is the row in `_private/whats-new-precedents.md`. Say nothing in the task summary.
   - `Needs verification`: plausible customer-relevant product change that nobody has seen working, on preprod or on production, and no other evidence shows customers can use it. Record what to verify; do not publish. Do not use this status after a successful preprod or production check.

Do not assign scores, force quotas, or publish merely to maintain a cadence. Do not treat all bug fixes as news or reject all fixes: evaluate impact.

## Persistent decision register

Every decision is written once, into `_private/whats-new-precedents.md`, at the moment it is made. Do not analyze that ticket again later.

A file under `.whats-new/` or a public What's new page is created, edited, committed, or pushed only for `Include`. That is the weekly report. `Skip` stays in the local file and is not pushed. See `references/record-template.md` for an Include record: one file per product event, not per article.

Do not log secrets, customer data, internal-only pricing, or unapproved release details.

For `Include` or `Needs verification`, report at most one compact line in the normal task summary, e.g. `What's new: Needs verification — release date for multi-codec VOD unknown`, or `What's new: Include — new customer-facing capability (recorded)`. For `Skip`, report nothing.

Do not block publication of ordinary documentation merely because a What's new candidate needs verification.

## Location and navigation

Maintain **one rolling What's new page per product** immediately after its landing/overview page in that product's sidebar. Do not create a global What's new section, a new page per ticket, or a new page per release. Find actual MDX paths and navigation schema first; add the page only if it does not exist. Preserve repository frontmatter conventions and navigation ordering. Avoid assuming a path such as `/streaming/whats-new` until confirmed by the repository.

Do not publish a new product page just because no news exists. When setting up a product What's new page, require at least one approved item or an explicit instruction to create an empty placeholder.

## Public writing format

Read `references/page-template.md` before publishing. Each entry needs:
- Date or period **of confirmed availability** (never infer from commit or documentation date).
- Clear, user-facing heading stating the change.
- 1–3 short paragraphs: what changed, who benefits/is affected, and any action or constraint that matters.
- `Learn more` with direct links to the **specific updated documentation pages**, using correct internal paths. Avoid generic product landing links when a specific guide exists.

Group entries in reverse chronological order, normally by month. Prefer meaningful prose over `Added/Fixed/New` inventories. Do not list internal flags, tickets, PRs, unconfirmed release dates, marketing superlatives, or detailed step-by-step instructions. Use product terminology and link labels consistent with the repository. Do not repeat whole articles. Do not call a documentation correction a product release.

## Publish procedure

Publish only when the user asks to publish the weekly report. Read `_private/whats-new-precedents.md` and take the rows already marked `Include`. Do not decide those rows again.

1. Load those `Include` rows and the product What's new page.
2. Use the release evidence already written in the row. Do not open the ticket to re-check it.
3. Merge rows that name the same product event. Skip a row that is already on the page.
4. Edit only the relevant product page(s) and navigation if needed; keep the overview page untouched unless explicitly requested.
5. Validate MDX/frontmatter/navigation, internal links, chronological ordering, factual scope, and absence of duplicates. Run existing repository checks when available.
6. Mark candidates `Published`, recording published page and entry heading. Never mark published before the file is successfully updated.
7. Report published entries and held candidates concisely.

## Examples of classification

- Rewriting an old CDN account limits article for clarity: `Skip` — no product behavior changed.
- Correcting RTMP `?` vs `/` documentation for an already supported encoder format: `Skip` unless evidence shows a newly introduced compatibility change.
- Adding a page about HEVC/AV1/VP9: `Needs verification` only when nobody has seen it work on preprod or on production. If either portal already showed it working, customers have that behavior: `Include` for a new capability, `Skip` when the page only describes behavior that was already there.
- Reseller articles rewritten from a portal account that already showed the new sidebar: `Skip`. The portal check, preprod or production, is the availability evidence. A Jira status of In Progress does not reopen that check.
- Changing an API parameter required by existing integrations: potentially `Include` even if a small diff; verify release and impact.
- New region, material quota change, deprecation, or paid capability: potentially `Include`, with confirmed scope and effective date.

## Guardrails

Do not invent functionality, technical claims, customer impact, release dates, billing consequences, or links. Do not confuse document edits with product events. Do not make public updates as a side effect of article edits without explicit publication instruction. If the parent workflow prohibits extra file modifications, return a structured candidate for its tracking mechanism rather than violating scope. Respect existing approvals, branching, and publishing processes.
