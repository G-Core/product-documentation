---
product: FastEdge
status: Include
release_date: unknown
published_page: null
---

# FastEdge plan runtime limits

Customer change: The CDN FastEdge article now names the runtime of the current FastEdge plan, and it keeps 100 ms for an account that still runs Free. The packages article names that GET /fastedge/v1/me returns the plan name, that a remaining Free account keeps 100 ms per call, and that a runtime above the plan is arranged with Gcore Sales. Troubleshooting 532 now points to the packages page.
Affected users: FastEdge accounts on PAYG, Enterprise, or a remaining Free plan, including CDN applications.
Release evidence: Production GET /fastedge/v1/me returned plan Free and no runtime field. A Free HTTP handler that waited 80 ms returned 200, and a 95 ms wait returned 532. Duration stats peaked at 98.8 ms. A Free CDN application that waited 80 ms returned 200, and a 120 ms wait returned HTTP 532 with an empty body. The public pricing page lists PAYG runtime 1 s and 128 MB.
Open verification: none
Source tickets/PRs: DOC-3216
Documentation links: cdn/integrations/integrate-cdn-with-fastedge.mdx, fastedge/fastedge-packages.mdx, fastedge/troubleshooting.mdx
Duplicate check: no What's new entry for FastEdge plan runtime limits.
Published entry: none
