---
product: CDN
status: Include
release_date: 2026-11-16
published_page: null
---

# PAYG clients enable origin shielding themselves

Customer change: On a PAYG plan, the client turns Origin Shielding on for a CDN resource. The shield stays off until they do. On the Free, Start, Pro, and Volume plans, and on a custom contract, support or the account manager still makes the option available.
Affected users: Existing CDN clients on a PAYG plan who configure Origin Shielding.
Release evidence: CDI-1536 ran the grant on production on 2026-11-16. On 2026-11-27 this account's paid features included origin_shielding, GET /cdn/shieldingpop_v2 returned 200, and GET shielding for a resource returned 200 with shielding_pop null.
Open verification: none
Source tickets/PRs: DOC-3001, CDI-1536
Documentation links: cdn/cdn-resource-options/general/enable-and-configure-origin-shielding.mdx, cdn/video-cdn/improve-video-delivery-speed.mdx
Duplicate check: not found
Published entry: null
