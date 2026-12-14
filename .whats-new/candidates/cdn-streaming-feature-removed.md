---
product: CDN
status: Include
release_date: 2026-12-04
published_page: null
---

# CDN serves playlists and segments without the Streaming feature

Customer change: CDN serves .m3u8 and .ts files without a Streaming paid feature. Every customer can turn on the LIVE STREAMING preset and sees the system templates for playlists and video segments.
Affected users: Customers who deliver HLS through CDN.
Release evidence: Production Customer Portal 2026-12-12. The CDN resource menu shows Turn on LIVE STREAMING preset and the item is not disabled. Rules, Templates lists Video segments template (.ts) and Playlists template (.m3u8) as System. GET /cdn/presets returned LIVE STREAMING. CDI-1549 resolved 2026-12-04. CDM-2535 resolved 2026-12-01 with the 402 rule on all edges. Comment 1821224 says the preset apply is on production.
Open verification: none
Source tickets/PRs: DOC-3164, CDI-1549, CDM-2535
Documentation links: cdn/getting-started/create-a-cdn-resource/overview.mdx, cdn/logs/logs-uploader.mdx, cdn/logs/raw-logs-export-cdn-resource-logs-to-your-storage.mdx, reseller-support/cdn/cdn-service-management.mdx, streaming/faq/streaming-faq.mdx
Duplicate check: not found
Published entry:
