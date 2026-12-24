---
product: Streaming
status: Include
release_date: 2026-12-17
published_page: null
---

# Custom metadata fields in VOD API and webhooks

Customer change: Videos accept a client_entity_data string (up to 4096 characters, for example serialized JSON) next to client_user_id. Both fields, plus origin_url, are returned by the VOD API and are included in the video and video_delete webhooks.
Affected users: Customers who receive VOD webhooks or store their own identifiers and metadata on videos.
Release evidence: Seen working on production on 2026-12-17 (API create, read, and clear; all video statuses and video_delete webhooks received). Ticket comment "On prod." from 2026-12-17. The date is the date of the production check, not a confirmed release date.
Open verification: Exact release date, if a date earlier than the production check is wanted.
Source tickets/PRs: VP-5837 (related VP-5836, VP-5171)
Documentation links: /streaming/extra-features/get-webhooks-from-the-streaming-platform
Duplicate check: not found in streaming/whats-new.mdx or the candidate register.
Published entry: not published
