---
product: Account settings
status: Include
release_date: unknown
published_page: null
---

# Pending invitations and revoke

Customer change: The manage users article now names that an invite of an existing Gcore user stays under Pending invitations on All users, that the invited user joins after accepting, and that an administrator can revoke that invitation. It also names the one-day re-invite limit.
Affected users: Account administrators who invite an email that already belongs to a Gcore user.
Release evidence: Production Customer Portal on 2026-12-28. An existing-user invite showed Invitation sent and a Pending invitations row with Invitation pending, the expiry date, and Revoke. Revoke invitation removed the row and showed that the invitation is revoked. A second invite of the same email within a day showed This email was invited to the account less than a day ago. Try again later.
Open verification: none for pending invitations and revoke. Accept, Decline, and Leave are recorded separately.
Source tickets/PRs: DOC-3193, IMP-2760, IMP-469
Documentation links: account-settings/users/manage-users.mdx
Duplicate check: account-invitations-page.md records Profile Invitations and the empty state from DOC-3194. This record is the pending row and revoke action.
Published entry:
