---
product: Edge Proxy
status: Include
release_date: unknown
published_page: null
---

# Edge Proxy origin allowlist size and host firewall

Customer change: The Edge Proxy setup and FAQ articles now name that the public IP list currently returns 970 IPv4 host addresses and the public network list returns 345 IPv4 ranges, that Gcore does not send a notification when the lists change, and the steps for a hosting firewall with only a few rules: keep that firewall open for the application port, allow the Gcore ranges on the origin operating system, and drop every other source on that port.
Affected users: Edge Proxy customers who restrict origin access, especially when the hosting firewall has a small rule limit.
Release evidence: Live GET https://api.gcore.com/cdn/public-ip-list returned 970 IPv4 addresses. Live GET https://api.gcore.com/cdn/public-net-list returned 345 IPv4 ranges. Production Customer Portal Security > Edge Proxy > Protected servers and Add server did not show an allowlist or a shorter list. Production Notifications had no Edge Proxy or IP-list change alert. The published public-net-list API page says the customer must independently monitor the list.
Open verification: none
Source tickets/PRs: DOC-3251
Documentation links: edge-proxy/setup-and-configuration.mdx, edge-proxy/faqs-and-troubleshooting.mdx
Duplicate check: not found
Published entry: null
