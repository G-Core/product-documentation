---
product: Account settings
status: Include
release_date: unknown
published_page: null
---

# Account invitations page

Customer change: The manage users article now names Profile > Invitations and the empty state You have no pending invitations.
Affected users: Account administrators who invite users, and invited users who open Invitations.
Release evidence: Production Customer Portal on 2026-12-28 showed Profile > Invitations and the empty state. A new-user invite from All users returned Invitation has been sent and listed the user as Not activated.
Open verification: Accept and Decline on a pending invitation were not seen. Existing-user invites between the available test accounts returned permission_denied.
Source tickets/PRs: DOC-3194, IMP-469
Documentation links: account-settings/users/manage-users.mdx
Duplicate check: not found
Published entry:
