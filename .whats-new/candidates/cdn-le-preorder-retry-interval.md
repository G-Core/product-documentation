---
product: CDN
status: Include
release_date: 2026-11-17
published_page: null
---

# Let's Encrypt pre-order retry about once a minute

Customer change: When HTTP-01 pre-order validation fails because the domain does not yet resolve to Gcore, the next attempt is about one minute later for the first 15 minutes, instead of 15 minutes.
Affected users: Customers who create a CDN resource and request a Let's Encrypt certificate before DNS points at the edge.
Release evidence: CDI-1496 closed 2026-11-18; enabled on production 2026-11-17. An earlier production check in this workstream saw retries about 50 to 60 seconds apart in the first window.
Open verification: none
Source tickets/PRs: DOC-3035, CDI-1496
Documentation links: cdn/ssl-certificates/configure-a-lets-encrypt-certificate.mdx
Duplicate check: not found
Published entry: null
