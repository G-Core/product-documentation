---
product: CDN
status: Include
release_date: unknown
published_page: null
---

# CDN aliases with a separate certificate

Customer change: A CDN account can add an alias hostname on one CDN resource. The alias uses that resource's delivery settings and has its own SSL certificate.
Affected users: CDN customers who serve customer hostnames, including SaaS setups that need a certificate per hostname.
Release evidence: Preprod Customer Portal on 2026-12-19 showed CDN > Aliases, Aliases created 0/100, and the Create alias form with Let's Encrypt or Own certificate. CDI-1506 comment 2026-12-18: UI part tested on preprod, no blockers.
Open verification: none for availability of the Aliases screens. Production release date is not in this check.
Source tickets/PRs: DOC-3188, CDP-2470, CDI-1506
Documentation links: cdn/aliases/overview.mdx, cdn/aliases/create-an-alias.mdx, cdn/aliases/manage-aliases.mdx, cdn/aliases/serve-multiple-customer-websites-with-cdn-aliases.mdx (draft on DOC-3188; no published page yet)
Duplicate check: not found
Published entry: none
