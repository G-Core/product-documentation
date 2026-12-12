---
product: DNS
status: Include
release_date: 2026-12-09
published_page: null
---

# Geo DNS strict picker option

Customer change: The IP, ASN, Region, Country, and Continent pickers in a Geo DNS dynamic response each have a Strict checkbox in the Customer Portal. The checkbox is off.
Affected users: Customers who configure Geo DNS dynamic responses in the Customer Portal.
Release evidence: DNS-2750 resolved 2026-12-09. The same-day comment says Orange confirmed the UI option worked as expected. The Terraform article already describes that outcome for `strict = true`.
Open verification: none
Source tickets/PRs: DOC-3185, DNS-2750
Documentation links: dns/dns-records/configure-weight-balancing-and-geobalancing.mdx
Duplicate check: not found
Published entry:
