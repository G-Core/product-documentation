---
product: FastEdge
status: Include
release_date: 2026-12-17
published_page: null
---

# FastEdge Database beta

Customer change: A FastEdge HTTP application can use one PostgreSQL database in the account. The application opens it by a Binding. There is no connection string. The database is in Frankfurt, 500 MB, free during the beta, with no backups and no SLA. A CDN application cannot use it.
Affected users: FastEdge customers on a plan that includes Database.
Release evidence: On 2026-12-16 the preprod portal created a database, connected it to an HTTP application under the Binding main, and showed that one application uses it. A CDN application form has no Database section.
Open verification: none
Source tickets/PRs: none
Documentation links: fastedge/database/overview.mdx, fastedge/database/create-and-use-a-database.mdx, fastedge/database/sql-queries.mdx, fastedge/database/manage-a-database.mdx
Duplicate check: not found
Published entry: null
