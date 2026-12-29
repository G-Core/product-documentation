---
product: Storage
status: Include
release_date: unknown
published_page: null
---

# Requests from Gcore CDN to Object Storage are not billed

Customer change: The storage billing article now names that requests from Gcore CDN to S3 Standard storage are not billed. The published article already named free egress to the CDN, and it did not name the request exemption.
Affected users: Customers who use a Gcore Object Storage bucket as a CDN origin and plan storage request charges.
Release evidence: Comments on DOC-3156 on 2026-12-28 and 2026-12-29 confirm that traffic and requests between Gcore CDN and Gcore Object Storage are free. The article change is on `storage/how-storage-is-billed.mdx`.
Open verification: none
Source tickets/PRs: DOC-3156
Documentation links: storage/how-storage-is-billed.mdx
Duplicate check: not found in the candidate register.
Published entry: none
