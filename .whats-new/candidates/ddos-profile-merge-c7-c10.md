---
product: DDoS Protection
status: Needs verification
release_date: unknown
published_page: null
---

# Protection profile merge rule and C7/C10 errors

Customer change: On an allow_merge false template, a second profile with the same config delivery name fails with C7 instead of replacing the first. Merged profiles that disagree fail with C10.
Affected users: Customers who create more than one protection profile from the same template.
Release evidence: DP-5224 production DEPLOYED 2026-11-25. DP-5237 Done 2026-12-02. Production IaaS templates on the docs account all have allow_merge false. C7 and C10 were not reproduced in this run.
Open verification: Create a second profile with the same config delivery name on an allow_merge false template and confirm C7. Confirm C10 on an allow_merge true merge mismatch.
Source tickets/PRs: DOC-3068, DP-5224, DP-5237
Documentation links: ddos-protection/onboarding-service/custom-protection-profile-configuration.mdx
Duplicate check: not found
Published entry: null
