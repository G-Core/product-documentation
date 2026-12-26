---
product: CDN
status: Needs verification
release_date: unknown
published_page: null
---

# Let's Encrypt issuance before resource render

Customer change: An HTTP-01 challenge for a hostname already pointing at Gcore is answered before the CDN resource is rendered, so a new resource no longer waits for propagation.
Affected users: Customers who issue a Let's Encrypt certificate on a newly created CDN resource.
Release evidence: CDM-2486 closed 2026-11-16; Lua LE validator enabled on all production edges. This classification run did not issue a certificate on a hostname that resolves to Gcore.
Open verification: Create a CDN resource whose hostname already points at Gcore and confirm issuance no longer waits up to 30 minutes, and that a rule on the ACME path no longer blocks Gcore issuance.
Source tickets/PRs: DOC-2998, CDM-2486
Documentation links: cdn/ssl-certificates/configure-a-lets-encrypt-certificate.mdx
Duplicate check: cdn-wildcard-lets-encrypt.md is a different capability.
Published entry: null
