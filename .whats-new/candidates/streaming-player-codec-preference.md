---
product: Streaming
status: Needs verification
release_date: unknown
published_page: null
---

# Embedded player codec preference

Customer change: The embedded player can prefer a codec among H.264, H.265/HEVC, AV1, and VP9 when the browser supports it. The quality menu shows one row per resolution and labels the tier 4K, 2K, FHD, HD, SD, or LQ. The player SDK exposes that preference.
Affected users: Customers who embed the player or use its JavaScript SDK.
Release evidence: not verified. VP-6547 is Resolved on 2026-12-01 with no fix version. A comment on 2026-05-26 names player build 2.30.5 and wrapper 2.4.12 on a preprod admin player. This run did not open that player or the production player.
Open verification: Confirm the production player quality menu and the SDK methods setCodecPreference, codecStrategy, and preferredCodecPrefix match VP-6547.
Source tickets/PRs: DOC-3145, VP-6547, https://github.com/G-Core/gcore-videoplayer-js/pull/245
Documentation links: streaming/player/player-api-tutorial.mdx
Duplicate check: streaming/whats-new.mdx has no entry for a codec preference or these tier labels.
Published entry: none
