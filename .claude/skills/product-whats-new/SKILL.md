---
name: product-whats-new
description: Evaluate every completed Gcore product-documentation ticket or article change for the weekly report, record Include and Needs verification decisions, and maintain one What's new page immediately after each product landing page. Use after documentation edits, ticket reviews, PR reviews, release updates, or when preparing product What's new pages in Claude Code.
---

# Product What's New — Claude Code

## Purpose

The weekly report and the product What's new pages announce **article changes**. Sales, marketing, managers, and customers learn a capability from the articles. A feature that shipped months ago is still news when the articles first name it.

A changed article is the subject of the review. Compare the published articles before the change with the articles after it. Ask whether a reader can now learn a customer action, limit, or result that the published articles did not name.

Review each completed documentation task, including small fixes, without creating noise or inventing capabilities.

## Modes

- **Triage** (default): evaluate one completed ticket, article edit, or PR; persist an auditable decision. Do not modify public What's new pages in this mode.
- **Publish** (explicit request): reconcile approved candidates against existing product What's new, update relevant product page(s), and mark records published.
- **Audit** (explicit request): scan a specified set of completed tickets/diffs for candidates missed by triage; deduplicate against the register and existing What's new.

**Automatic invocation is not guaranteed by SKILL.md alone.** To ensure triage after every article, add the one-line integration instruction from `references/integration.md` to the parent documentation workflow or project `CLAUDE.md`. Never run a broad audit automatically after each small edit.

## Required input and evidence

Inspect the **before/after article diff**, the resulting article, the other published articles on the same product, and the ticket context. Use repository tools and existing local evidence; do not assume access to Jira, Slack, or external systems. Identify the affected product and its documentation landing page from the actual repository navigation configuration, not from a hardcoded product list.

The date the product shipped is not the Include or Skip decision. Do not Skip because the feature was already live, because the ticket dates it before this week, or because a rollout note names a later day for every account. If the articles now name the action, Include.

When evidence is incomplete, ask for the missing fact only if needed to finish the main task; otherwise mark `Needs verification` and continue.

A check on the preprod Customer Portal is a check of the product. Behavior that worked there is the production behavior. A production check is the same evidence. Do not replace either check with `Needs verification`, and do not ask for the same clicks again on production.

## Decision procedure (run for every completed doc task)

Before step 1, read `_private/whats-new-precedents.md`. Match the article diff to a Situation. The more specific row wins. A matching row is the Include or Skip decision, unless that row skipped only because the feature was already live or because the ship date was earlier than this week. In that case the row is not the decision: read the article diff and decide from what the articles now name. Append one row only when the distinguishing fact is new. The file is local. Do not copy it into the public repository. If the file is missing, say so and do not invent a substitute.

1. **Identify the article change.** Did a new article appear? Did an existing article start naming a customer action, control, limit, default, or result that the published articles did not name? Or did the diff only change wording, screenshots, translation, navigation, formatting, examples, or a sentence about behavior the published article already named?
2. **Determine what the reader learns.** Can a user now read how to do something, what to send, what they receive, or what fails? State who is affected and what the articles now say, not just a feature name.
3. **Confirm the documented behavior works.** Find evidence that a customer can use what the article describes. Ticket creation, a Jira status, or a planned date **are not** that evidence by themselves. Publication of the article is the news event. It is not proof that the described clicks work.

   **A portal check is that evidence.** If this work used the behavior on the preprod or production Customer Portal and it worked, customers have that behavior. Preprod is not a weaker check. Record that check as the evidence. Then choose `Include` or `Skip` from what the articles now name. Do not mark `Needs verification`.

   Do not wait for a Jira status, a workflow button, a resolution date, or a comment that some other bug is still open. A ticket left In Progress does not remove a capability that already worked on preprod or production. `Needs verification` means the change was not seen working on preprod or on production, and nothing else shows that customers can use it. Do not use `Needs verification` to demand the same check again on production. Do not use `Needs verification` because the feature shipped before this week.
4. **Check duplicates.** Search the existing product What's new page and candidate register for the same article change. Several tickets/pages may describe **one** article event; link all relevant docs to one candidate. An older feature date is not a duplicate.
5. **Decide:**
   - `Include`: the published articles now name a customer action, limit, or result they did not name, and that behavior was seen working or is otherwise confirmed. A small but useful article addition can qualify. The feature may have shipped earlier.
   - `Skip`: the articles already named the same action; the diff is wording, screenshots, navigation, or formatting; or the diff only deleted a false field and named no new action. Record nothing and say nothing.
   - `Needs verification`: the articles now name a plausible customer action that nobody has seen working, on preprod or on production, and no other evidence shows customers can use it. Record what to verify; do not publish. Do not use this status after a successful preprod or production check.

Do not assign scores, force quotas, or publish merely to maintain a cadence. Do not treat all bug fixes as news or reject all fixes: evaluate whether the articles now name a different customer outcome.

## Persistent decision register

Use `.whats-new/candidates/` in the repository root (create only if the workflow permits repository changes). Store **one Markdown record per underlying article event**, not one per article; use stable readable filenames, e.g. `streaming-multi-codec-vod.md`. On repeat evaluations update the existing record rather than creating a duplicate. See `references/record-template.md`.

Do not log `Skip` decisions. Avoid logging secrets, customer data, internal-only pricing, or unapproved release details. If the repository must not contain internal metadata, use an approved external tracker instead; do not silently create public-facing records. If persistent storage is unavailable, output the decision and explicitly state that it was not saved.

For `Include` or `Needs verification`, report at most one compact line in the normal task summary, e.g. `What's new: Needs verification — multi-codec VOD was not seen working`, or `What's new: Include — articles now name the capability (recorded)`. For `Skip`, report nothing.

Do not block publication of ordinary documentation merely because a What's new candidate needs verification.

## Location and navigation

Maintain **one rolling What's new page per product** immediately after its landing/overview page in that product's sidebar. Do not create a global What's new section, a new page per ticket, or a new page per release. Find actual MDX paths and navigation schema first; add the page only if it does not exist. Preserve repository frontmatter conventions and navigation ordering. Avoid assuming a path such as `/streaming/whats-new` until confirmed by the repository.

Do not publish a new product page just because no news exists. When setting up a product What's new page, require at least one approved item or an explicit instruction to create an empty placeholder.

## Public writing format

Read `references/page-template.md` before publishing. Each entry needs:
- Date or period **when the articles first named the change** (the documentation publication week). Do not hold or drop the entry because the feature shipped earlier.
- Clear, user-facing heading stating what the articles now tell the customer.
- 1–3 short paragraphs: what the customer can do or must know, who is affected, and any action or constraint that matters.
- `Learn more` with direct links to the **specific updated documentation pages**, using correct internal paths. Avoid generic product landing links when a specific guide exists.

Group entries in reverse chronological order, normally by month. Prefer meaningful prose over `Added/Fixed/New` inventories. Do not list internal flags, tickets, PRs, unconfirmed dates, marketing superlatives, or detailed step-by-step instructions. Use product terminology and link labels consistent with the repository. Do not repeat whole articles. Do not present a wording fix as a new capability.

## Publish procedure

1. Load approved `Include` candidates, relevant docs, and existing product What's new.
2. Confirm the article change, that the documented behavior works, customer impact, and exact target links; recheck candidate status at publish time.
3. Merge multiple candidates describing one article event, and check for already published equivalent entries.
4. Edit only the relevant product page(s) and navigation if needed; keep the overview page untouched unless explicitly requested.
5. Validate MDX/frontmatter/navigation, internal links, chronological ordering, factual scope, and absence of duplicates. Run existing repository checks when available.
6. Mark candidates `Published`, recording published page and entry heading. Never mark published before the file is successfully updated.
7. Report published entries and held candidates concisely.

## Examples of classification

- Rewriting an old CDN account limits article for clarity: `Skip` — the published article already named the same limits.
- Correcting RTMP `?` vs `/` documentation for an already supported encoder format: `Skip` when the articles already named the supported format. `Include` when the published articles named the wrong format and now name the one that works.
- Adding a page about HEVC/AV1/VP9: `Include` when the published articles did not name those codecs and the behavior was seen working on preprod or production, even if the product already supported them. `Needs verification` only when nobody has seen it work.
- A new article for WAAP email notifications, or for DNS secondary zones: `Include`. The articles did not name those actions. An earlier ship date does not make it `Skip`.
- An article that named `vip_port_id` only as a reserved fixed IP, and now names an unattached port: `Include`.
- A diff that only deleted `request.origin_ip` rows: `Skip`. The articles named no new customer action.
- Reseller articles rewritten from a portal account that already showed the new sidebar: `Skip` when the published articles already described that sidebar. `Include` when the articles first name the new sidebar.
- Changing an API parameter required by existing integrations: `Include` when the article now names the new request or the value that still works.
- New region, material quota change, deprecation, or paid capability: `Include` when the articles first name it and the customer can use it.

## Guardrails

Do not invent functionality, technical claims, customer impact, dates, billing consequences, or links. Do not Skip a newly documented capability because the product already had it. Do not make public updates as a side effect of article edits without explicit publication instruction. If the parent workflow prohibits extra file modifications, return a structured candidate for its tracking mechanism rather than violating scope. Respect existing approvals, branching, and publishing processes.
