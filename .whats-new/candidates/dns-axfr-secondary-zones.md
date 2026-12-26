---
product: DNS
status: Include
release_date: 2026-12-21
published_page: null
---

# AXFR secondary zones in the Customer Portal

Customer change: A customer can add a secondary DNS zone in the Customer Portal, name the primary servers, allow the Gcore transfer addresses, fetch the copy, and see whether the zone is Live.
Affected users: Customers who keep the zone on their own DNS or on another provider and want Gcore to serve a transferred copy.
Release evidence: DNS-3204 resolved 2026-12-21. Preprod Customer Portal check on 2026-12-24: Advanced mode, Add secondary zone, Fetch now, Live, read-only records, transfer history, and delete. The 2026-12-21 comment says the feature is released in production.
Open verification: none
Source tickets/PRs: DOC-3223, DNS-3204
Documentation links: dns/manage-secondary-zones.mdx
Duplicate check: not found
Published entry:
