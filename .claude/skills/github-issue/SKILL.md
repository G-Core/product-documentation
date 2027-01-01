---
name: github-issue
description: >-
  Triages and works on GitHub issues from G-Core/product-documentation one at a
  time: fetches the issue, checks whether the work is already on main,
  classifies the request, finds the affected article, creates an issue branch,
  routes to update-page, write-from-scratch, full-audit, or cookbook, and closes
  the loop with a PR that references the issue. Use when the user says to work
  on GitHub issues, pick up issue #N, take the next issue from the queue, or
  pastes a link to an issue in G-Core/product-documentation. Use before the
  writing skills. Not for Jira tickets (use jira-context).
---

Work on documentation requests filed as GitHub issues in this repository.
Process **one issue at a time**. Do not start a second issue until the first
is merged or explicitly deferred.

Issue tracker: https://github.com/G-Core/product-documentation/issues

## Scope — read exactly these files

1. This SKILL.md (including the backlog and workflow log at the bottom)
2. `.agents/references/mcp-tools/setup.md` — only if `gh` CLI is not authenticated

Do not read article files during Phase 1–3. Triage first, then load the
downstream skill.

---

## Phase 1 — Sync main and pick an issue

**Step 1.** Commit the current branch before leaving it, then sync `main`.

If the current branch is not `main` and `git status --short` shows changes, commit those changes on that branch. Stage files by name. Message: `[Product] Short description (fixes #{number})`. Never `git stash` to switch. Push still waits for an explicit request. Then:

```powershell
git checkout main
git pull origin main
```

**Step 2.** Pick exactly one issue:

| Rule | Detail |
|------|--------|
| Default order | Oldest open issue first (lowest number), unless the user names a specific issue |
| One at a time | Finish or defer the current issue before starting another |
| Skip if done | If the requested change is already on `main`, report it and ask whether to close the issue |

**Step 3.** Fetch the issue. Prefer `gh` when authenticated:

```powershell
gh issue view {number} --repo G-Core/product-documentation --json number,title,body,labels,state,author,createdAt,url
gh issue view {number} --repo G-Core/product-documentation --comments
```

If `gh` is not authenticated, use the public GitHub API (no token needed for
public repo issues):

```powershell
curl.exe -s "https://api.github.com/repos/G-Core/product-documentation/issues/{number}"
curl.exe -s "https://api.github.com/repos/G-Core/product-documentation/issues/{number}/comments"
```

List all open issues:

```powershell
gh issue list --repo G-Core/product-documentation --state open
# or
curl.exe -s "https://api.github.com/repos/G-Core/product-documentation/issues?state=open&per_page=30"
```

Record what you fetched in the **Workflow log** section at the bottom of this file.

---

## Phase 2 — Triage the issue

Read the issue title, body, labels, and all comments. Apply the same
customer-facing test used in `jira-context`:

Does knowing about this change help a customer choose, plan, operate, or
troubleshoot?

| Decision | When |
|----------|------|
| **PROCEED** | Customer-facing doc gap, wrong content, or missing section |
| **ALREADY DONE** | Change is already on `main` — verify with grep or by reading the target article |
| **BLOCKED** | Not enough detail to write accurately — list what is missing and ask the reporter or user |
| **CANCEL** | Internal-only change, backend-only, or not documentable (same rules as `jira-context` Phase 3) |

**Label hints:**

| Label | Typical routing |
|-------|-----------------|
| `documentation` | Usually PROCEED — explicit doc request |
| `Feature` | Often NEW article or new section — may need SME input |
| `Bug` | Check whether it is a **documentation bug** (PROCEED) or product bug (CANCEL) |
| Product label (`FastEdge`, etc.) | Sets the product folder and PR title prefix |

**Hard stop:** If triage result is CANCEL or BLOCKED, stop. Update the backlog
table and workflow log. Do not create a branch.

---

## Phase 3 — Find affected documentation

Search the repo for the target article or topic:

```powershell
Get-ChildItem -Recurse -Filter *.mdx | Select-String -Pattern "keyword" -List | Select-Object -ExpandProperty Path
```

Determine the action:

| Situation | Action | Downstream skill |
|-----------|--------|------------------|
| Existing article needs a small addition or fix | UPDATE (simple) | `.claude/skills/update-page/SKILL.md` |
| Existing article needs restructuring or screenshots | UPDATE (complex) | `.claude/skills/update-page/SKILL.md` |
| New article or major new section | NEW | `.claude/skills/write-from-scratch/SKILL.md` |
| New or rewritten product overview, API reference overview, or developer landing | NEW or UPDATE | `.claude/skills/technical-landing-pages/SKILL.md` |
| Issue links a specific page URL | UPDATE | `.claude/skills/update-page/SKILL.md` — map URL path to repo file |
| End-to-end guide spanning products | NEW | `.claude/skills/cookbook/SKILL.md` |
| Needs portal/API verification before editing | AUDIT first | `.claude/skills/full-audit/SKILL.md`, then update-page |

Map public docs URLs to repo paths: strip `https://docs.gcore.com/` and
append `.mdx`. Example: `/cdn/logs/logs-uploader` → `cdn/logs/logs-uploader.mdx`.

Produce a brief before editing:

```
## GitHub issue context: #{number}

### Triage
- Decision: [PROCEED / ALREADY DONE / BLOCKED / CANCEL]
- Labels: [...]

### What is needed
[1 paragraph]

### Affected documentation
- Article: [path or "none — new article"]
- Action: [UPDATE / NEW / AUDIT]

### Downstream skill
[skill path]
```

---

## Phase 4 — Create branch

Only after triage is PROCEED.

If the current branch is not `main` and it has uncommitted changes, commit them on that branch before the helper. The helper checks out `main` and exits with an error when that branch is dirty. Never `git stash` the finished issue to start the next one.

```powershell
.\.agents\tools\create_branch.ps1 issue/{number}-{short-slug}
```

The helper checks out `main`, pulls, and creates the branch. Never run `git checkout -b` by hand.

**Branch naming:** `issue/{number}-{short-slug}`

Examples:
- `issue/1845-fastedge-log-field`
- `issue/1846-fastedge-dictionary`
- `issue/1849-wasi-http-rust-guide`
- `issue/1872-edge-storage-byod`

`{short-slug}`: 2–4 words from the issue title, lowercase, hyphens.

Do not reuse an existing branch for a different issue.

---

## Phase 5 — Execute documentation work

Load **exactly one** downstream skill from Phase 3. Follow that skill for all
writing, testing, and style rules. Also load `.claude/skills/technical-writing/SKILL.md` and run its Mandatory final review before submitting any article.

Additional rules for issue-driven work:

1. Reference the issue in commit messages: `[Product] Short description (fixes #{number})`
2. If the issue body names a specific URL or field, verify each item explicitly
3. If ALREADY DONE was wrong and you still make changes, note what was missing
   beyond the original request
4. For FastEdge issues: check internal details against
   `.cursor/rules/confluence-content-filtering.mdc` before publishing

When the user confirms the work is ready, load `.claude/skills/pr/SKILL.md`.

---

## Phase 6 — Pull request and issue closure

When creating the PR (via the `pr` skill), add to the PR body:

```markdown
Closes #{number}
```

Or, if the PR only partially addresses the issue:

```markdown
Related to #{number}
```

Use `Closes` only when the issue is fully resolved.

**PR title:** same product prefix as other PRs, e.g. `[CDN] Add FastEdge log field to Logs uploader`.

After the PR merges, update the backlog table below to **Done** and add a
workflow log entry with the PR URL.

---

## Phase 7 — Resume the queue

After merge (or explicit deferral):

1. Update backlog status in this file
2. Tell the user which issue is next (oldest still Open)
3. Wait for user approval before starting the next issue

Starting the next issue runs Phase 1. That step commits any uncommitted work on the current branch before `git checkout main`. Do not stash a finished issue.

---

## Issue backlog

Maintained by the agent. Update after each triage or merge.

| # | Title | Labels | Opened | Status | Branch / PR | Notes |
|---|-------|--------|--------|--------|-------------|-------|
| 1845 | Add FastEdge log field to Logs uploader docs | FastEdge | 2026-02-12 | Open | — | Target: `cdn/logs/logs-uploader.mdx`. Field `$fastedge_field1` may already exist on main — verify before editing. |
| 1846 | Dictionary use in FastEdge | FastEdge | 2026-02-12 | Open | — | New section; needs list of supported dictionary values from SME |
| 1849 | Describe WASI-HTTP rust app | documentation, FastEdge | 2026-02-16 | Open | — | New guide; replace SDK process interface; HuggingFace POC as example |
| 1872 | Add BYOD description to Edge Storage | FastEdge | 2026-02-19 | Open | — | Edge Storage BYOD configuration underdocumented |
| 2650 | Terraform Provider updated to v2.0.0-rc.1 | terraform | 2026-09-01 | PR open | `issue/2650-terraform-lb-floating-ip` | Replaced `floating_ip` inline block in `gcore_cloud_load_balancer` with `gcore_cloud_floating_ip` resource. Updated `.terraform-provider-version` to `2.0.0-rc.1`. |
| 2652 | SDK updated to Python v0.56.0, Go v0.56.0 | api-sdk-tracker | 2026-09-01 | In progress | `issue/2652-sdk-waap-breaking-changes` | Breaking: `policies.toggle()` now requires `mode: bool` (Python) and `WaapDomainPolicySettingsParam{Mode}` (Go). Updated 10 WAAP policy articles. Updated prose in advanced-rules.mdx, custom-rules.mdx, ip-allowlist-and-blocklist.mdx. |
| 3165 | SDK updated to Python v0.59.0, Go v0.59.0 | api-sdk-tracker | 2026-10-12 | In progress | `issue/3165-sdk-v059` | Rule sets are paginated and no longer embed rules. Policy enable/disable uses Update. Snapshot and streaming samples from v0.57.0 and v0.58.0 are on this branch. Pins set to v0.59.0. |
| 3242 | SDK updated to Python v0.60.0, Go v0.60.0 | api-sdk-tracker | 2026-10-28 | PR open | `issue/3242-sdk-v060` | Logs Uploader Go target create and S3 origin key fields no longer match v0.60.0. Playlist, WAAP rule update, and cost-report samples do not call the removed fields. Pins set to v0.60.0. |
| 3272 | SDK updated to Python v0.61.0, Go v0.61.0 | api-sdk-tracker | 2026-11-04 | Done | PR #3293 | CDN certificate create now returns the certificate. Pins set to v0.61.0. |
| 3285 | SDK updated to Python v0.62.0, Go v0.62.0 | api-sdk-tracker | 2026-11-07 | In progress | `issue/3285-sdk-v062` | Go storage Delete and access-key New need the params struct. Python and curl samples still match. Pins set to v0.62.0. |
| 3335 | SDK updated to Python v0.63.0, Go v0.63.0 | api-sdk-tracker | 2026-11-12 | PR open | `issue/3335-sdk-v063` | User list and get curl samples now call `/iam/v2/users`. Virtual instance rebuild uses `rebuild_and_poll()`. Pins set to v0.63.0. |
| 3251 | Terraform provider updated to v2.0.0-rc.3 | terraform | 2026-10-31 | In progress | `issue/3251-cdn-origin-group` | Pin and pool health monitor are already on main. Two articles still set removed `origin` on `gcore_cdn_resource`. |
| 3400 | SDK updated to Python v0.64.0, Go v0.64.0 | api-sdk-tracker | 2026-11-26 | In progress | `issue/3400-sdk-v064` | Live-checked global instance, bare metal, placement group, and port routes. Replaced regional curls where the global view exists. Rebuild and security-group attach stay regional. |
| 3416 | SDK updated to Python v0.65.0, Go v0.65.0 | api-sdk-tracker | 2026-11-28 | In progress | `issue/3416-sdk-v065` | No article sample uses the changed methods. Pins set to v0.65.0. |
| 3482 | SDK updated to Python v0.66.0, Go v0.66.0 | api-sdk-tracker | 2026-12-15 | In progress | `issue/3482-sdk-v066` | Kubernetes version list moved to `versions.list`. Firewall rule create uses `security_group_id`. Router SDK samples omit gateway `type`. Streaming directory create/update read `directory` as a model. Listener Go samples pass `SecretID` with `gcore.String`. Pins set to v0.66.0. |

Status values: `Open`, `In progress`, `PR open`, `Done`, `Blocked`, `Cancelled`.

---

## Workflow log

Append-only session notes. Add an entry every time this skill runs.

### 2026-12-29 — Issue #3482: SDK v0.66.0 re-audit

- Re-fetched issue #3482. No comments. Re-checked every REMOVED, CHANGED, REGRESSION, ADDED, and release-note item against MDX and live SDK 0.66.0.
- Missed break: Go listener samples in `cloud/networking/load-balancers/add-certificates-to-load-balancer.mdx` still called removed `cloud.LoadBalancerListenerNewParamsSecretID`. Compile failed on gcore-go v0.66.0. Live create with `gcore.String(secret.ID)` returned TERMINATED_HTTPS on port 443 with the uploaded secret. Both Go samples now use `gcore.String`.
- Remaining items still match: Kubernetes create samples, firewall `security_group_id`, router gateway without SDK `type`, streaming directory model access, bare metal rebuild with required `image_id`, placement group `delete().tasks`, secrets `created_at` unread in SDK samples, regional curls still accepted by HTTP. Pins and indexes remain v0.66.0.
- Branch: `issue/3482-sdk-v066`. Listener fix not committed.

### 2026-12-29 — Issue #3482: SDK v0.66.0

- Fetched issue #3482. No comments. Decision: PROCEED. Pins on main were v0.65.0.
- Live production checks with gcore and gcore-go v0.66.0 in Luxembourg-3: Kubernetes `versions.list` / `Versions.List`; security group rule create with `security_group_id`; router create with `enable_snat` and without `type`; streaming directory create/update returning `DirectoryResponse`. Bare metal, placement group, instance/port delete, VIP, and secrets samples still match. HTTP secret list/get still return `created`.
- Updated five articles. Pins and indexes set to v0.66.0. Branch: `issue/3482-sdk-v066`. Not committed.

### 2026-11-30 — Issue #3416: SDK v0.65.0

- Fetched issue #3416. No comments. Decision: no article sample to change. Pins on main are v0.64.0.
- `metrics.list` and `Metrics.List` are not in any article. No sample reads `Interface.floating_ip` or `FloatingIP` on an instance or bare metal interface. Samples read `ip_assignments`.
- Added listener fields, member `instance_id`, the Kubernetes name filter, GPU price list, and Slurm task ids are not described in an article. Streaming `list()` samples already iterate. The paging fix does not change those calls.
- Branch not created.

### 2026-11-27 — Issue #3400: SDK v0.64.0

- Fetched issue #3400. No comments. Decision: PROCEED. Pins on main were v0.63.0.
- Python and Go 0.64.0 move bare metal, instances, and placement groups to the global view. `update` returns a task list. `get_console` is `console.get`. Power action takes one action value and does not change the DDoS profile. Tags are a merge-patch map. Placement group delete takes `placement_group_id`.
- Updated `manage-a-bare-metal-server.mdx`, `tags.mdx`, and `configure-a-placement-group.mdx`. Flavor list, instance list, and Kubernetes flavor samples already match the new field names. Pins set to v0.64.0. Branch: `issue/3400-sdk-v064`.

### 2026-11-12 — Issue #3335: SDK v0.63.0

- Fetched issue #3335. No comments. Decision: PROCEED. Pins on main were v0.62.0.
- IAM user `list` and `get` now call `GET /iam/v2/users` and `GET /iam/v2/users/{user_id}`. Live production checks: both the v2 paths and the previous `/iam/users` paths returned HTTP 200. v2 list still has `count`, `results`, `next`, and `previous`. v2 user objects still have `id`, `email`, `name`, `lang`, `groups` (`id`, `name`), `activated`, and `two_fa`. Python and Go invite, list, get, update, and delete samples in `account-settings/users/manage-users.mdx` still match the v0.63.0 signatures. Curl list and get now use the v2 paths. Update stays `PATCH /iam/users/{user_id}`.
- `cloud.instances.rebuild` and `rebuild_and_poll` wrap the same rebuild request the virtual-instance article already shows with `client.post`. A live rebuild was not run. Inference `delete_and_poll` and WAAP `get_breakdown` are not used by an article. Not added.
- Pins set to v0.63.0. Branch: `issue/3335-sdk-v063`.
- The virtual instance rebuild sample now calls `client.cloud.instances.rebuild_and_poll()` instead of `client.post`, `tasks.poll`, and `instances.get`. The curl tab still polls the task. No live rebuild.

### 2026-11-12 — Issue #3335 live rebuild

- Luxembourg-3 had two instances and one unattached volume. Deleted all three, including their volumes. Created a 1-vCPU instance from ubuntu-22.04-x64 and rebuilt it to ubuntu-24.04-x64 with gcore 0.63.0. The task reached `FINISHED` while `status` was still `REBUILD` and `metadata.image_name` still named ubuntu-22.04. About 16 seconds later `status` was `ACTIVE` and `image_name` was ubuntu-24.04. Deleted the test instance and its volume. Instances and volumes left in the region: 0.
- Recreated the instance and left it running after the same `FINISHED`-then-`ACTIVE` sequence. Not deleted.

### 2026-11-10 — Issue #3285: SDK v0.62.0

- Fetched issue #3285. No comments. Decision: PROCEED. Pins on main were v0.61.0. The issue body also repeats the v0.61.0 delta, which is already on main.
- Go `ObjectStorages.Delete`, `SftpStorages.Delete`, and `SSHKeys.Delete` now require a params struct. The only field is optional `Accept-Language`. `AccessKeys.New` already required params in v0.61.0; the article called it with the storage ID only.
- Live production checks with gcore and gcore-go v0.62.0: Python, Go, and curl created and deleted an SSH key, an S3 storage, and an SFTP storage. Access-key create without `expires_at` returned a secret. `expires_at` two hours ahead returned HTTP 400; four minutes ahead was accepted. Default instance flavor list in the first region returned 82 of 82. Created objects were deleted in the same run.
- Volume types, WAAP detailed events, and DDoS country/JA4 groupings are not used by an article. Flavor samples already receive the full first page. Pins set to v0.62.0. Branch: `issue/3285-sdk-v062`.

### 2026-11-09 — Issue #3272: SDK v0.61.0

- Fetched issue #3272. No comments. Decision: PROCEED. Pins were v0.60.0.
- Go `Certificates.New` now returns `(*SslDetail, error)`. Python `certificates.create` returns `SslDetail`. Two CDN certificate articles still said the SDK returns no body, and the Go samples assigned only `err`.
- GPU server `rebuild` accepts optional `image_id`, `ssh_key_name`, and `user_data` and calls v4. The article samples pass only the required cluster ID and still match that signature. The curl sample stays on the v3 path that the API spec still documents. No live GPU rebuild.
- Volume type list, file-share quotas, inference paging, streaming captions, and WAAP `description` response type have no broken article sample. Not added.
- Pins set to v0.61.0. Branch: `issue/3272-sdk-v061`.

### 2026-11-02 — Issue #3251: Terraform provider v2.0.0-rc.3

- Fetched issue #3251. No comments. Decision: PROCEED for the removed `origin` attribute. Pin `2.0.0-rc.3` and the pool health monitor are already on main via PR 3255.
- The other 49 CDN articles already set `origin_group`. Secret examples still set `payload`, which remains a valid optional attribute. `managed_by` and the bucket `id` are computed. `vip_network_id`, `vip_subnet_id`, and security group `rules` are unused. No new WAAP policy article.
- Live apply on provider 2.0.0-rc.3 created `gcore_cdn_origin_group` and `gcore_cdn_resource`. A nested `origin` argument was rejected. The test resources were destroyed.
- Branch: `issue/3251-cdn-origin-group`.

### 2026-09-02 — Issue #2652: SDK v0.56.0 WAAP breaking changes

- Fetched issue body from upload. Breaking changes: `policies.toggle()` now requires `mode: bool` (Python) / `WaapDomainPolicySettingsParam{Mode}` (Go); endpoint changed from `/policies/{id}/toggle` to `/policies/{id}` with `{"mode": bool}` body.
- Confirmed exact signatures from Go SDK source (`domainpolicy.go`) and Python SDK source (`policies.py`).
- Updated 10 WAAP policy articles: `behavioral-waf`, `waf-and-owasp-top-threats`, `protocol-validation`, `cms-protection`, `invalid-user-agent-and-unknown-user-agent`, `advanced-api-protection`, `anti-automation-and-bot-protection`, `waap-policies/ip-reputation`, `firewall/ip-reputation`, `known-bots`.
  - Section renamed from "Toggle a policy" to "Enable or disable a policy" (or "Set bot mode" for known-bots).
  - Python: added `mode=True` parameter.
  - Go: added `WaapDomainPolicySettings: waap.WaapDomainPolicySettingsParam{Mode: true}` to params struct.
  - curl: updated URL (removed `/toggle`), added `Content-Type` header and `{"mode": true}` body.
  - Removed Warning boxes about toggling.
- Updated prose in `advanced-rules.mdx`, `custom-rules.mdx`, `ip-allowlist-and-blocklist.mdx`: changed "returns 204 with no body" to accurate descriptions for Update/Toggle methods that now return typed results.
- Branch: `issue/2652-sdk-waap-breaking-changes` — in progress.

### 2026-09-02 — Issue #2650: Terraform provider v2.0.0-rc.1

- Fetched issue from GitHub. Breaking change: `floating_ip` inline block removed from `gcore_cloud_load_balancer`.
- Only article affected: `cloud/networking/create-and-configure-a-load-balancer.mdx` (Terraform tab, Step 1).
- Replaced `floating_ip = { source = "new" }` block with `gcore_cloud_floating_ip` resource using `port_id` and `fixed_ip_address`.
- Updated `.terraform-provider-version` from `2.0.0-alpha.15` to `2.0.0-rc.1`.
- Validated with `terraform validate` and schema inspection against real provider v2.0.0-rc.1.
- Branch: `issue/2650-terraform-lb-floating-ip` — pushed, ready for PR.

### 2026-10-30 — Issue #3242: SDK v0.60.0

- Fetched issue #3242. Decision: PROCEED. Pins were v0.59.0. No comments.
- Checked the breaking changes against article samples. Playlist create and update samples do not send the removed read-only fields. WAAP rule updates still omit unchanged fields. Cost-report SDK methods are not used in articles.
- Go Logs Uploader target create used the old flat params. Origin-group S3 access keys are now optional strings and no longer accept a bare string. Both samples were updated to the v0.60.0 constructors.
- Preprod key returned 401. Live run used production `https://api.gcore.com` with gcore and gcore-go v0.60.0. Python and Go created a logs-uploader policy, HTTP target, and config, then an S3 origin group. Go also updated the origin group. Every create returned 201. Response keys are five asterisks. Every created object was deleted in the same run.
- Pins set to v0.60.0. Branch: `issue/3242-sdk-v060` — ready for PR.

### 2026-10-14 — Issue #3165: SDK v0.59.0

- Fetched issue #3165. Decision: PROCEED. The tracker names the snapshot article. Live tests also showed WAAP rule-set and policy-update breaks, plus the v0.57.0 and v0.58.0 sample breaks that are still in v0.59.0.
- Production: listed rule sets and policies, paged all 109 known-bot policies, and sent a no-op policy update from Python and Go SDK v0.59.0. REST v1 still returns embedded rules, so curl samples stayed.
- Updated nine WAAP policy articles. Brought the snapshot and streaming sample fixes onto this branch. Set both SDK pin files to v0.59.0.
- Branch: `issue/3165-sdk-v059` — not committed.

### 2026-06-10 — Skill created, queue inventoried

- Synced `main` (up to date with `origin/main`).
- Fetched 4 open issues via GitHub API; no comments on any issue.
- Created `github-issue` skill and wired into `AGENTS.md` and `skill-routing.mdc`.
- **#1845 triage note:** `$fastedge_field1` already present in `cdn/logs/logs-uploader.mdx` log-fields table on main — likely ALREADY DONE; confirm with user before closing.
- **Next suggested issue:** #1846 or user priority.
