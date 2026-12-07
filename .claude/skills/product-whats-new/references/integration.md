# Integration into Claude Code documentation workflows

A skill's description may trigger automatic use when Claude Code recognizes the task, but a skill **cannot guarantee** a post-task check by itself. Add a mandatory call to the existing parent article workflow, or add the following instruction to the repository's `CLAUDE.md`:

> After completing each documentation ticket, article update, or documentation PR review, invoke the `product-whats-new` skill in **Triage** mode once. Write the decision into `_private/whats-new-precedents.md` in that same step. If the ticket or PR is already named there, use that row and stop. Do not analyze the diff again. `Include` is the only decision that may be committed or pushed: it is the weekly report. `Skip` stays in the local file. Do not create `.whats-new/candidates`, do not edit a public What's new page, and do not push either of those unless the decision is `Include` and the user asked to publish. If the behavior was used on the preprod or production Customer Portal and it worked, that is the product behavior: decide `Include` or `Skip`, and do not mark `Needs verification` because the check was on preprod or because a Jira status is still open.

For Claude Code, place the skill folder at `.claude/skills/product-whats-new/` (project scope) or `~/.claude/skills/product-whats-new/` (personal scope). Confirm skill discovery with Claude Code in the target project.

When an existing agent processes multiple tickets in one session, run triage after **each** ticket, not once at session end. If a task touches several pages about the same product change, triage once for that **underlying event** and link all relevant pages. Do not create separate candidates per file.

A periodic audit is optional and should be requested explicitly: inspect completed tickets since the last audit, identify missed candidate events, and reconcile with existing records. The audit does not automatically publish.

If the parent workflow uses orchestration bricks, put the triage invocation immediately after article validation and before the ticket is marked done; do not let a new candidate block the main task unless the task itself requires release verification.
