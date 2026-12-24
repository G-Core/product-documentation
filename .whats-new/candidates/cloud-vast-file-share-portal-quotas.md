---
product: Cloud
status: Include
release_date: 2026-12-22
published_page: null
---

# VAST file share quotas in the Customer Portal

Customer change: A customer can set default user and group quotas, and up to 100 UID or GID overrides, on a VAST file share in the Customer Portal. The create form also offers optional default quotas.
Affected users: Customers who create or manage VAST file shares in a GPU region and need per-user or per-group space limits.
Release evidence: Production Customer Portal on 2026-12-25. Cloud home lists Cloud UI Release 8.18.0 on 2026-12-22 with GCLOUD2-30739. A VAST create form shows Default quotas, Set user quota, and Set group quota. A VAST share Quotas tab shows User quota, Group quota, Hard limit, Soft limit, Grace period, and Overrides 0 / 100.
Open verification: none
Source tickets/PRs: DOC-3232, GCLOUD2-30739
Documentation links: cloud/file-shares/configure-file-shares.mdx, edge-ai/storage/create-and-manage-file-shares.mdx
Duplicate check: cloud-vast-file-share-quotas.md records the November API fields. This candidate is the later portal controls.
Published entry:
