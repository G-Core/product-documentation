# Candidate record format

Use one file per underlying product event under `.whats-new/candidates/`. The file is internal workflow metadata, not a public release note.

```md
---
product: Streaming
status: Needs verification # Include | Needs verification | Published
release_date: unknown # ISO date only if confirmed
published_page: null
---

# Multi-codec VOD transcoding

Customer change: [What the articles now name that they did not name; do not speculate]
Affected users: [Who and under what conditions]
Release evidence: [article diff plus the portal, API, or ticket evidence that the described behavior works; or "not verified"]
Open verification: [Precisely what is missing]
Source tickets/PRs: [links or IDs]
Documentation links: [specific internal MDX paths]
Duplicate check: [existing What's new entry or "not found"]
Published entry: [heading if published]
```

For an `Include` record, `Release evidence`, `Customer change`, `Affected users`, and `Documentation links` must be concrete. The news is the article change. An earlier feature ship date does not turn `Include` into `Skip`. A successful check on the preprod or production Customer Portal is evidence that the documented behavior works. Behavior that worked on preprod is the production behavior, so the decision is `Include` or nothing, not `Needs verification`. Do not hold that record because the check was on preprod, because the same clicks were not repeated on production, because a Jira status is still In Progress, because the resolution date is empty, or because the feature shipped before this week. An unknown release date means hold as `Needs verification` only when the behavior was not seen working on preprod or on production and no other authoritative source confirms that customers can use it.
