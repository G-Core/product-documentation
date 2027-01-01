---
product: Cloud
status: Include
release_date: unknown
published_page: null
---

# Bare Metal Add Sub-Interface public types and last-interface detach

Customer change: The manage a Bare Metal server article no longer says that Public and Dedicated public stay unavailable on Add Sub-Interface. It now names that those types are available only when the server has no public interface, that a private interface needs a Bare Metal VLAN network, that Detach Subnet is disabled on the last sub-interface while Detach Floating IP stays available, and that the delete dialog starts with the server's ports and floating IPs selected.
Affected users: Cloud customers who add a network interface to an existing Bare Metal server, detach a floating IP from the last sub-interface, or delete a Bare Metal server in the Customer Portal.
Release evidence: Customer Portal on 2027-01-01. On a Luxembourg-3 server with no public sub-interface, Add Sub-Interface listed Public, Private, and Dedicated public, and all three types were enabled. On a Luxembourg-2 server that already had a public sub-interface, Public and Dedicated public were disabled. The Private network list offered only the VLAN network. On the last sub-interface, Detach Subnet was disabled and Detach Floating IP stayed available. The delete confirmation listed Ports and Floating IPs, both selected.
Open verification: none
Source tickets/PRs: DOC-3266
Documentation links: cloud/bare-metal-servers/manage-a-bare-metal-server.mdx
Duplicate check: cloud-network-attach-and-port-security.md names Dedicated public on Add Interface in the network article. This record is the manage Bare Metal article catching up to Add Sub-Interface availability, the last-interface detach limit, and floating IPs in the delete dialog. cloud-ports-and-basic-vm-wizard.md named that the delete dialog lists the server's ports.
Published entry: not published
