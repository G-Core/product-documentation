---
product: FastEdge
status: Needs verification
release_date: unknown
published_page: null
---

# FastEdge allowance pause without a card

Customer change: The getting-started and packages articles now name that FastEdge has no setting to cap calls at the monthly allowance. Without a card, FastEdge pauses when that allowance is used up and nothing is charged. With a card, calls above the allowance are charged and cannot be capped.
Affected users: FastEdge accounts that reach the monthly call allowance, with or without a card.
Release evidence: not verified. Production FastEdge GET /fastedge/v1/me returned plan Free, monthly consumption 248, and status 1. The signed-in portal opened FastEdge onboarding. The allowance stop was not exercised. A product comment on DOC-3221 states the card rule.
Open verification: On an account without a card, confirm FastEdge pauses after the free monthly allowance and nothing is charged. On an account with a card, confirm calls above the allowance continue and are charged.
Source tickets/PRs: DOC-3221
Documentation links: fastedge/getting-started.mdx, fastedge/fastedge-packages.mdx
Duplicate check: no FastEdge What's new page and no candidate for this allowance rule.
Published entry: none
