---
product: Cloud
status: Include
release_date: unknown
published_page: null
---

# Load balancer delete keeps a caller-created VIP port

Customer change: Deleting a load balancer leaves a VIP port that the customer created before the load balancer. The port stays in the project, unattached and no longer managed by the load balancer.
Affected users: Cloud customers who create a load balancer on an existing project port and later delete the load balancer.
Release evidence: Production API on 2026-12-27. A load balancer was created on a private port with no security groups. After the load balancer delete finished, GET of that port returned 200, with no managed_by and no attached_to.
Open verification: none
Source tickets/PRs: DOC-3200
Documentation links: cloud/networking/load-balancers/manage-load-balancers.mdx
Duplicate check: not found on a Cloud What's new page or in the candidate register
Published entry: not published
