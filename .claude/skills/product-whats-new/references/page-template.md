# Product What's new page pattern

Adapt frontmatter, URL, heading hierarchy, and MDX syntax to the existing repository. Locate the page in the product sidebar immediately after its overview/landing page.

```md
---
title: What's new
sidebarTitle: What's new
description: Newly documented capabilities and important article changes for [Product].
---

Follow important [Product] documentation updates here. Each entry links to the articles that now describe the change.

## October 2026

### [Customer-facing change heading]

[Explain what changed, why it matters, and any important availability or action in 1–3 short paragraphs.]

**Learn more:** [Specific guide](/actual/product/path), [Relevant reference](/actual/reference/path).
```

The example month and paths are placeholders. Put the newest article changes first. The month is the month the articles first named the change, not the month the feature shipped. Do not force a monthly entry if there are no meaningful article changes. Do not add an extra overview paragraph to every entry. Keep one public entry per underlying article change, even when several guides or tickets are involved. Only link to pages that exist in the current repository or are part of the same approved change.
