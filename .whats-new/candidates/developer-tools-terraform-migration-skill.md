---
product: Developer Tools
status: Include
release_date: unknown
published_page: null
---

# Terraform v0 to v2 migration skill

Customer change: The migration article now names how to install the `gcore-terraform` Claude Code plugin from the provider release tag and how to start the `gcore-terraform-migration` skill in a Terraform project.
Affected users: Customers who migrate a Gcore Terraform project from provider v0 to v2 and use Claude Code
Release evidence: `claude plugin marketplace add G-Core/terraform-provider-gcore#v2.0.0-rc.4 --sparse .claude-plugin plugins` added marketplace `gcore-terraform`. `claude plugin install gcore-terraform@gcore-terraform` installed the plugin. `claude plugin details` listed skill `gcore-terraform-migration`. A v0 fixture with `gcore_keypair` started the skill from a plain-language request and from `/gcore-terraform:gcore-terraform-migration`. The skill mapped the key to `gcore_cloud_ssh_key` and did not edit files.
Open verification: none
Source tickets/PRs: DOC-3265
Documentation links: developer-tools/terraform/migrate-v0-to-v2.mdx
Duplicate check: developer-tools-agent-skills.md is the G-Core/skills plugin, not this Terraform migration plugin
Published entry: null
