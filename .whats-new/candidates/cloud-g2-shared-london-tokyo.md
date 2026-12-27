---
product: Cloud
status: Include
release_date: unknown
published_page: null
---

# G2-shared unavailable in London and Tokyo

Customer change: The Types of Virtual Machines article names Almaty, Hong Kong, London, and Tokyo as regions where G2-shared flavors are not available. The published article previously named only Hong Kong and Almaty.
Affected users: Customers choosing a Basic VM G2-shared flavor.
Release evidence: Production GET /cloud/v1/regions on 2026-12-27 returned has_basic_vm false for London, Tokyo, Hong Kong, and Almaty. The production Basic VM create form listed Amsterdam, Dubai, Manassas, Mumbai, Sao Paulo-2, and Tashkent. The flavors list still returned G2-shared names for London, Tokyo, and Hong Kong.
Open verification: none
Source tickets/PRs: DOC-3198, GCLOUD2-31910, GCLOUD2-31911
Documentation links: cloud/virtual-instances/types-of-virtual-machines.mdx
Duplicate check: not found in the candidate register. Cloud has no public What's new page in docs.json.
Published entry: none
