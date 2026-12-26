---
product: Cloud
status: Include
release_date: unknown
published_page: null
---

# SSH to a Bare Metal Kubernetes worker

Customer change: The SSH article now names that a Bare Metal worker has no security group on the node, that the floating IP form uses Bare Metal as the resource type, and that SSH works after the floating IP is attached. A Virtual Machine worker still needs an inbound SSH rule on the `-worker` security group.
Affected users: Customers who connect over SSH to a Managed Kubernetes Bare Metal worker.
Release evidence: Production API and Customer Portal on 2026-12-26. A Cilium Bare Metal worker had no security group on the instance or port. After a floating IP was attached, SSH as ubuntu succeeded. The Floating IPs form lists Virtual machine, Bare Metal, and Load balancer. A Virtual Machine worker had the `-worker` group attached, and SSH opened after an SSH rule was added.
Open verification: none
Source tickets/PRs: DOC-3239, MKAAS-1816
Documentation links: cloud/kubernetes/clusters/connect/connect-to-your-nodes-via-ssh-using-a-floating-ip-address.mdx
Duplicate check: not found
Published entry: none
