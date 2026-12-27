---
product: Streaming
status: Include
release_date: unknown
published_page: null
---

# Poster and player logo image formats

Customer change: A custom VOD poster can be JPEG, JPG, PNG, GIF, WebP, HEIC, or HEIF and must be less than 5 MB. A built-in player logo can use the same formats and stays up to 1 MB.
Affected users: Customers who upload a custom poster in Video Hosting or set a logo on a built-in player.
Release evidence: Production API accepted poster uploads in JPEG, PNG, GIF, WebP, and HEIC. A poster of 5,231,220 bytes was accepted and 5,281,034 bytes was rejected. A logo PNG under 1 MB was saved; a larger PNG was rejected. GIF and HEIC logos were saved. Portal poster and logo uploads succeeded on production.
Open verification: none
Source tickets/PRs: DOC-3212, VP-6932, VP-6860
Documentation links: streaming/video-hosting/upload-video-via-api.mdx, streaming/video-hosting/upload-a-video-and-embed-it-to-your-app.mdx, streaming/player/customize-appearance-of-the-built-in-player.mdx, streaming/faq/solution-video-app.mdx, streaming/faq/solution-live-broadcaster.mdx
Duplicate check: streaming/whats-new.mdx has no entry for poster or logo image formats.
Published entry: none
