---
product: CDN
status: Needs verification
release_date: unknown
published_page: null
---

# Wildcard Let's Encrypt certificates

Customer change: A wildcard hostname can receive a Let's Encrypt certificate. The Customer Portal does not offer that issuance yet.
Affected users: Customers who issue a Let's Encrypt certificate for a wildcard hostname outside the Customer Portal.
Release evidence: not verified. DOC-3192 says issuance is supported and is not in the UI. No issuance was run.
Open verification: Issue a wildcard Let's Encrypt certificate through the API or Terraform and confirm the certificate is attached.
Source tickets/PRs: DOC-3192
Documentation links: cdn/ssl-certificates/configure-a-lets-encrypt-certificate.mdx
Duplicate check: not found
Published entry: null
