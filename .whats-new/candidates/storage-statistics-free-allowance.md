---
product: Storage
status: Include
release_date: unknown
published_page: null
---

# Statistics free allowance and S3 Fast filter

Customer change: The Statistics article now names the S3 Fast type filter, and it now names that Statistics reports S3 Standard and SFTP usage of the monthly allowance for the current calendar month. The time-period filter applies to the charts, and the allowance stays on the current month.
Affected users: Customers who open Object Storage Statistics.
Release evidence: Production Customer Portal 2026-12-27, https://portal.gcore.com/storage/statistic. The type switch lists S3, S3 Fast, and SFTP. With no type selected, both S3 Standard and SFTP allowance blocks are shown for the current month. Selecting S3 shows only S3 Standard. Selecting SFTP shows only SFTP. Selecting S3 Fast hides the allowance. Last month still shows the current-month allowance. The billing article already named the monthly allowance amounts; it did not name this Statistics view.
Open verification: none
Source tickets/PRs: DOC-3203, STO-608
Documentation links: storage/check-storages-usage-reports.mdx
Duplicate check: not found
Published entry:
