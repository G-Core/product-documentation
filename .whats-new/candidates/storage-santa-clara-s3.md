---
product: Storage
status: Include
release_date: 2026-12-09
published_page: null
---

# S3 Standard Santa Clara

Customer change: Customers can create S3 Standard storage in Santa Clara. The location name is S3 Standard Santa Clara, the default region name is s-scl2, and the endpoint is santa-clara-1.storage.gcore.dev.
Affected users: Customers who create S3 Standard storage.
Release evidence: Production Customer Portal 2026-12-12. The Add S3 Standard storage location list shows Santa Clara, Chicago, Luxembourg-2, and Almaty. GET storage locations for type standard returned the same four locations. GCLOUD2-25212 resolved 2026-12-09 and said the Santa Clara cluster is open to public access.
Open verification: none
Source tickets/PRs: DOC-3183, GCLOUD2-25212
Documentation links: storage/manage-object-storage/s3-service-urls-and-default-region-names.mdx
Duplicate check: not found
Published entry:
