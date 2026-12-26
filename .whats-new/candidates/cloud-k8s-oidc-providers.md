---
product: Cloud
status: Include
release_date: 2026-12-21
published_page: null
---

# Several OIDC providers on a Managed Kubernetes cluster

Customer change: A Managed Kubernetes cluster can trust several OIDC providers in `authentication.oidc_providers`, up to 64. The legacy single `authentication.oidc` block still works and cannot be set in the same request as the list.
Affected users: Cloud and GPU Kubernetes customers who configure cluster login through an external OIDC provider, including customers who need more than one issuer.
Release evidence: Production PATCH on 2026-12-23 accepted two providers and 64 unique providers, rejected 65 items, rejected oidc together with oidc_providers, and returned the providers on GET. Legacy authentication.oidc still worked. GCLOUD2-31704 QA passed on 2026-12-14. Fix version cloud-api 14.559.0 released 2026-12-21.
Open verification: none
Source tickets/PRs: DOC-3226, GCLOUD2-31704, QAA-6127
Documentation links: edge-ai/managed-kubernetes/configure-oidc-authentication.mdx
Duplicate check: not found
Published entry: none
