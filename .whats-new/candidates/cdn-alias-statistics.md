---
product: CDN
status: Include
release_date: 2026-12-22
published_page: null
---

# Alias filter on CDN Overview and Statistics

Customer change: A CDN customer can select Alias on Overview and on Reports > Statistics and read traffic for those alias hostnames instead of the whole resource.
Affected users: CDN customers who serve extra hostnames as aliases and need traffic for one alias.
Release evidence: Production Customer Portal on 2026-12-23 showed Alias on Overview after selecting a resource with an alias, and on Statistics when selected resources had aliases. Selecting the alias limited both reports. CDI-1613 comment 2026-12-22: released in cdn_frontend 3.6.1 and deployed to preprod and prod on 2026-12-22.
Open verification: none
Source tickets/PRs: DOC-3231, CDI-1613
Documentation links: cdn/view-statistics-of-a-cdn-resource.mdx
Duplicate check: not found
Published entry: none
