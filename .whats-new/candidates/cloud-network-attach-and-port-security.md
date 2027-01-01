---
product: Cloud
status: Include
release_date: unknown
published_page: null
---

# Network attach Dedicated public and Port Security disable

Customer change: The create and manage a network article now names Dedicated public on Add Interface, and it now names that Disable Port Security stays unavailable until every security group is removed from the interface.
Affected users: Cloud customers who attach a network to an existing Virtual Machine or Bare Metal server, or who disable Port Security on a Virtual Machine interface.
Release evidence: Customer Portal Luxembourg-3 on 2027-01-01. Add Interface listed Public, Private, and Dedicated public. Disable Port Security stayed disabled while the default security group was attached, returned HTTP 400 if confirmed anyway, and succeeded after the security groups were removed.
Open verification: none
Source tickets/PRs: DOC-3266
Documentation links: cloud/networking/create-and-manage-a-network.mdx
Duplicate check: not found. Published create-instance and Bare Metal articles already named Create router, Create subnet, and Add Sub-Interface.
Published entry: not published
