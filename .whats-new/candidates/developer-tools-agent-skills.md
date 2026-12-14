---
product: Developer Tools
status: Needs verification
release_date: unknown
published_page: null
---

# Gcore agent skills

Customer change: A coding agent can install one gcore skill that maps a task to a product and to the current guide. The plugin does not connect the account. Account changes stay on the MCP server.
Affected users: Customers who install the gcore plugin in Claude Code, Codex, Cursor, GitHub Copilot, or with npx skills or the GitHub CLI
Release evidence: not verified for install. The install commands were copied from G-Core/skills main and were not run. A Cursor agent that already had the skill files returned a plan and a follow-up plan. GCLOUD2-25248 is still in review.
Open verification: Run the install command in one agent and confirm the gcore skill loads.
Source tickets/PRs: DOC-3187, GCLOUD2-25248, https://github.com/G-Core/skills/pull/1
Documentation links: developer-tools/agent-skills/install-gcore-agent-skills.mdx, developer-tools/agent-skills/use-gcore-agent-skills.mdx, developer-tools/agent-skills/manage-gcore-agent-skills.mdx
Duplicate check: developer-tools-mcp-v2.md is the MCP server, not this plugin. fastedge-agent-one-prompt-setup.md is the FastEdge dashboard prompt.
Published entry: null
