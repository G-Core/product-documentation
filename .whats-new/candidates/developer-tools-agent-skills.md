---
product: Developer Tools
status: Include
release_date: unknown
published_page: null
---

# Gcore agent skills

Customer change: A coding agent can install one gcore skill that maps a task to a product and to the current guide. The plugin does not connect the account. Account changes stay on the MCP server.
Affected users: Customers who install the gcore plugin in Claude Code, Codex, Cursor, GitHub Copilot, or with npx skills or the GitHub CLI
Release evidence: G-Core/skills is public. Claude Code, Codex, VS Code Chat: Install Plugin from Source with G-Core/skills, Cursor import from https://github.com/G-Core/skills, npx skills add, gh skill install G-Core/skills gcore, and git clone each installed gcore. A Claude session with the skill returned a plan that named virtual machines, a load balancer, Terminated HTTPS, a health check, a reserved IP, and Managed DNS.
Open verification: none
Source tickets/PRs: DOC-3187, GCLOUD2-25248, https://github.com/G-Core/skills/pull/1
Documentation links: developer-tools/agent-skills/install-gcore-agent-skills.mdx, developer-tools/agent-skills/use-gcore-agent-skills.mdx, developer-tools/agent-skills/manage-gcore-agent-skills.mdx
Duplicate check: developer-tools-mcp-v2.md is the MCP server, not this plugin. fastedge-agent-one-prompt-setup.md is the FastEdge dashboard prompt.
Published entry: null
