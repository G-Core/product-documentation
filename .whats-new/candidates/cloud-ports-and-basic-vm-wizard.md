---
product: Cloud
status: Include
release_date: 2026-12-03
published_page: null
---

# Ports page and Basic VM wizard

Customer change: Cloud opens on the Cloud Home Page, with project and region scope and counts for Virtual Instances, Bare Metal servers, and ports. One PATCH resizes a virtual instance and can replace its ports, data volumes, and placement group. A Bare Metal update replaces the interface list. In the Customer Portal the delete dialog lists the server's ports and they start selected. The API delete keeps a port unless the request names it. The create pages show a monthly price and an hourly price on each type. Cloud Networking has a Ports page for a network interface on a public or private network. Reserved IPs stays in the menu with a Deprecated mark, and Reserve new IP is still on that page. Basic VMs has a create wizard: region, image, a type that includes vCPU, memory, and a local SSD, an SSH key, and optional network, tags, and user data. Bare Metal create starts from a public-pool port, adds networks from the account or a new network, and sets quantity up to 10.
Affected users: Cloud customers who create a network interface, and customers who create a Basic VM in a region that offers it.
Release evidence: Customer Portal on 2026-12-03, the release day. Ports created and deleted a private port. Reserved IPs shows Deprecated and Reserve new IP. The Basic VM wizard shows region, image, type, SSH key, and advanced settings.
Source tickets/PRs: DOC-1977
Documentation links: cloud/networking/ip-address/create-a-port.mdx, cloud/networking/ip-address/configure-an-allowed-address-pair.mdx, cloud/networking/ip-address/create-and-configure-a-reserved-ip-address.mdx, cloud/networking/ip-address/create-and-configure-a-virtual-ip-vip-address.mdx, cloud/virtual-instances/create-a-basic-vm.mdx, cloud/virtual-instances/create-an-instance.mdx, cloud/bare-metal-servers/create-a-bare-metal-server.mdx, cloud/bare-metal-servers/manage-a-bare-metal-server.mdx
Duplicate check: no Cloud What's new page in the repository
Published entry: not published
