# Style Guide — Gcore Product Documentation

Canonical writing and formatting rules for all documentation work.
Load this file when a skill tells you to. Do not load it proactively.

Before writing or submitting any article, also follow `.claude/skills/technical-writing/SKILL.md` and run its Mandatory final review. Technical accuracy alone is not sufficient.

## Page description

Frontmatter `description` is the search summary. Mintlify copies it into the meta description. `custom.css` hides the paragraph under the title. `llms.txt` reads the same sentence.

- One sentence, 140 characters maximum.
- Summarize what the article is about. Use the feature name and the words a person would type into search.
- Do not write Portal, API, or Terraform. Naming the interface does not help search.
- No "you", "your", "this article", or "learn how to".
- No curly braces, slashes, colons, `#`, backticks, square brackets, or pipes.

Do not rewrite existing descriptions to this rule unless the task is a description pass.

---

## Target audience

The reader is a **medium-technical Gcore customer**: a developer or DevOps engineer
who knows cloud infrastructure (VMs, networks, APIs) but may not know the specific
Gcore product being documented.

- Knows: cloud concepts, CLI tools, APIs, JSON/YAML, basic scripting
- May not know: the specific Gcore service, its terminology, its configuration format
- Goal: get something working as fast as possible, without reading more than necessary

**Rules:**
- Define every product-specific term on first use. One sentence: "A provider is a plugin that..." not "The provider connects to..."
- Do not open with jargon. If the first sentence requires prior knowledge, rewrite it.
- Show value before mechanics. The reader needs to understand *why* before *how*.

**Self-check:** Read the article's first three sentences aloud. If a medium-technical
reader would stop and ask "what is X?" without finding an answer — rewrite before continuing.

---

## Voice and tone

### No meta-preamble openers

Never open with a sentence that describes the document itself.

**Banned openers:**
- `This guide covers...`
- `This article explains...`
- `In this document, you will learn...`
- `This tutorial walks you through...`
- `This section describes...`

Start with the subject matter directly.

| Bad | Good |
|-----|------|
| "This guide covers installing Terraform and configuring the Gcore provider." | "Terraform manages infrastructure as code through configuration files — a [Gcore account](...) and an [API token](...) are the only requirements." |
| "This article explains how import works." | "Terraform import reads an existing resource's state from the API and writes it to the state file." |

### "you" and "your"

"you" and "your" are allowed in body text and in `<Info>`, `<Note>`, `<Warning>`, and `<Tip>` blocks. Use them when the reader has to recognize their own action or something they own. Do not put them in every sentence. When the imperative already says what to do, leave the subject out.

| Enough | Too much |
|-----|------|
| "If you requested the change, click **Approve change**." | "You open your profile. You enter your address. You click **Save**." |
| "Open the link in the message sent to your current address." | "Your account, your email, and your password are yours to change in your settings." |

The frontmatter `description` still must not contain "you" or "your".

**Exception:** terminal output verbatim (e.g. "Your infrastructure matches the configuration") — do not alter.

### Voice — who is the subject

Use the right subject for each situation:

| Situation | Voice | Example |
|-----------|-------|---------|
| Gcore does something automatically | 1st person plural | "We support SRT and WebVTT formats." |
| Explaining a technology or feature | 3rd person | "5G technology improves industrial automation." |
| Gcore as a product providing something | 3rd person | "Gcore provides the following disk types." |
| Instruction for the reader | Imperative (no subject) | "Navigate to the DNS section." |

**"We" for Gcore:** use it, but not in every sentence. Vary with 3rd person to avoid repetition.

### Contractions

Common contractions are allowed — they make documentation sound like a real person wrote it.

Allowed: it's, don't, can't, won't, doesn't, they're, we've, there's

Contractions with "you" (you're, you'll, you've) follow the same limit as "you": allowed, not in every sentence. Avoid contractions with "I" (I'm, I'd).

### Be direct

- Active voice — avoid passive where possible
- Imperative mood for instructions — no "you should", just the action
- Avoid passive constructions: "The configuration must be updated" → "Update the configuration"

**Good:** "Click **Save** to apply changes."
**Good:** "Navigate to **DNS** > **Records**."
**Good:** "Gcore configures X automatically."
**Good:** "We support SRT and WebVTT formats."
**Bad:** "The Save button should be clicked to apply changes."

### Consistent voice within an article

Every article must maintain one voice throughout:
- **Tutorial voice** (guides, how-to): direct, action-oriented, explains what happens and what to do next
- **Reference voice** (API docs, resource indexes): concise, neutral, states facts without narration

Do not mix. A tutorial section that drifts into reference tone must be rewritten.

---

## Sentence structure

### Causal connectors

Two adjacent sentences that share a cause-effect or contrast relationship must be
joined with a connector, not separated by a full stop.

| Relationship | Connector | Example |
|---|---|---|
| Cause | because, as, since | "Pin the version because v0 and v2 use incompatible formats." |
| Contrast | while, whereas | "New projects start with v2, while existing projects stay on v0." |
| Result | so, which means | "It syncs automatically, so new resources become available faster." |
| Condition | when, if | "When the project grows, split config into multiple files." |

**Bad:** "Specify the version to avoid upgrades. v0 and v2 have different formats."
**Good:** "Specify the version to avoid upgrades, because v0 and v2 use different, incompatible formats."

### Paragraph flow and transitions

The opening sentence of each paragraph must establish its relationship to the previous one.

| Type | Signal |
|------|--------|
| Narrowing | "For [specific case],..." / "When [condition],..." |
| Causal | "As a result,..." / "This means..." |
| Continuation | Start with "It" or "This" referring back explicitly |
| Contrast | "Unlike v0,..." / "In contrast,..." |

### Stop when the point is made

If a sentence already makes a complete point, stop. Do not append "— specifically in X, Y, and Z"
unless the enumeration is genuinely necessary for the reader to act correctly.

Do not restate that point in the next sentence with different words. If the sentence says requests use TLS 1.2 or TLS 1.3, do not add that TLS 1.0 and TLS 1.1 fail. The reader can add that up. One fact, one sentence.

When "everywhere" or "in all cases" is used, a list that follows is usually redundant.

### Avoid redundant reassurance

State a reassurance once — at the moment it is most useful. Repeating "no infrastructure
will be created" three times in one page patronizes the reader.

### Do not over-explain the obvious

A medium-technical reader knows how to click a button, type a value, open a terminal,
and read a prompt. Do not explain actions that the interface or terminal output already describes.

**Forbidden:**
- Showing a terminal prompt that says `Enter a value: yes` then writing "Type `yes` when prompted"
- Explaining what a button does after the reader just clicked it
- "Click **Save** to save your changes" — saving is implied by clicking Save

### No service comments and no screen narration

A sentence stays only when deleting it would change a choice, an action, a limit, or a result. Do not write a note to yourself, and do not tell the reader what the screen already shows.

**Service comments are forbidden in the article.** This includes an HTML comment, a TODO, a note that a page is deprecated but still opens, a reminder to fix something later, and any internal status. Put that reminder in the Jira ticket.

**Screen narration is forbidden.** Do not write that the page title matches the menu item, that a control shows a count, that a button sits beside another control, that a selection stays selected on the next page, that a column or a menu item exists, or that a field is required when the form already marks it.

```
Wrong: The page title is Cloud Home Page. In the Cloud menu, the item is Home Page.
Wrong: Each control shows how many entries are included. Clear filters sits beside them.
Wrong: The list opens with the regions from the scope still selected.
Wrong: The list has a Columns control and a Region column.
Wrong: The row menu also contains Edit tags and Delete.
Wrong: The field is required.
Wrong: The counter shows that one of the five networks is added.
```

```
Right: Set the scope with Projects and Regions.
Right: Turn on Show out of stock to list types that are unavailable in the selected region.
Right: Up to five networks can be added.
Right: A port on the public pool does not have a Floating IP column.
```

The login user, a default, a limit, a disabled action, and the error a dialog returns stay. The label does not already say those.

### Do not narrate the reader's reaction

Do not frame technical behavior through an assumed user reaction or editorial commentary.

**Forbidden patterns:** `a common surprise`, `surprisingly`, `unexpectedly`, `you may be surprised`,
`a common source of confusion`, `confusingly`, `interestingly`, `unfortunately`, `this can be frustrating`.

State the product behavior directly — what happens and under which conditions.

**Bad:**
```
A common billing surprise: two servers in the same data center communicating through
public IP addresses generate billed egress.
```

**Good:**
```
Two servers in the same data center communicating through public IP addresses generate billed egress.
```

**Test:** Remove the phrase describing the reader's reaction. If the technical meaning is unchanged — remove it.

### Do not describe features by what they are not

Never write a sentence whose only purpose is to say that a feature lacks something or exists outside a context the reader is not in. Describe what the feature IS and what it DOES — not where it is absent.

**Bad:**
- "The dictionary has no tab on the management page."
- "This feature is not available in the portal."
- "There is no button for this action."

**Why it is bad:** The reader is not in the refrigerator, not writing on a wall behind a garage. They are in the context described by the article. Stating the absence of something in a context they are not thinking about adds noise and implies the writer does not trust them.

**Good:** Describe the feature directly — what it is, how to access it, what it does.
- "The dictionary is a read-only key-value store accessible from application code."

### Prose rhythm: develop one idea, don't list isolated facts

Each paragraph should develop a single thought — not fire a series of disconnected facts at the reader. The test: can every sentence stand alone without the others? If yes, the paragraph has no flow.

**Bad — dictionary-card pattern (each sentence is an isolated fact):**

> Environment variables are configuration values.
> Each value is limited to 64 KB.
> For values that exceed this limit, use the dictionary.

**Good — one developed idea:**

> Environment variables pass configuration values to the application at runtime. Each variable can store up to 64 KB of data; for larger values, define the parameter on the **Environment variables** tab and read it through the [dictionary](#dictionary) using the same key name.

The difference: the second version shows causality — *why* the 64 KB limit matters and *what to do about it* — in the same breath as the definition. The reader does not have to assemble meaning from three separate sentences.

**How to check your own writing:**

- Read the paragraph aloud. If every sentence ends with a full stop and feels like a separate bullet, rewrite.
- Each sentence should either introduce the idea, expand it, or resolve it — not start a new unrelated idea.
- Vary the opening of sentences. If three in a row start with `[Feature] is/are/links/shows`, the paragraph reads as a catalog.

**Common robotic patterns to avoid:**

| Pattern | What it sounds like | Fix |
|---------|---------------------|-----|
| `X is Y.\nY does Z.\nZ does W.` | Glossary entries | Combine into one sentence with a relative clause |
| `The X tab shows A.\nThe X tab also shows B.\nUse X to do C.` | Bullet list in disguise | Lead with the purpose, then describe what serves that purpose |
| Opening five sections in a row with `[Subject] is/are/links/shows` | Feature catalog | Lead some sections with the use case: "Use X to..." |

### Group similar sections, don't list them

When an article covers four or more conceptually related features in sequence, do not give each its own `##` heading. Group them under a single `##` with `###` subheadings. This signals to the reader that these features belong to one topic and reduces the "feature catalog" feeling.

**Bad structure — five independent `##` sections:**
```
## Response headers
## Environment variables
## Secrets
## Edge Storage
## Dictionary
```

**Good structure — grouped by logical role:**
```
## Application configuration
### Response headers
### Environment variables
### Secrets
### Edge Storage

## Dictionary
```

The grouping should reflect how the reader thinks about the features, not how they are ordered in the UI. Ask: "What task is the reader trying to accomplish?" and group by answer:

- Lifecycle management → one group
- Observability (metrics, logs) → one group
- Configuration (headers, env vars, secrets, storage) → one group
- Standalone concepts that don't fit the pattern → separate `##`

### Bridge sentences between adjacent similar sections

When moving from one section to the next within a group, the reader may ask "how is this different from what I just read?" Add a short bridge sentence at the **start** of the new section — not at the end of the previous one. The bridge is the first sentence the reader sees, which is where it has the most impact.

**Wrong — bridge at the end of section N:**
```
...Access the secret in code using secret::get("KEY_NAME").

Unlike secrets, which store fixed sensitive values, Edge Storage provides...

### Edge Storage

Edge Storage gives the application access to a shared key-value store...
```

**Correct — bridge at the start of section N+1:**
```
...Access the secret in code using secret::get("KEY_NAME").

### Edge Storage

Unlike secrets, which store fixed sensitive values, Edge Storage provides a shared
key-value store that applications can read and update at runtime. Link a store...
```

**Example bridges (FastEdge manage-apps article):**

> **### Secrets**
> Use environment variables for ordinary configuration values. When a value is sensitive — an API key, access token, or password — store it as a secret instead.

> **### Edge Storage**
> Unlike secrets, which store fixed sensitive values, Edge Storage provides a shared key-value store that applications can read and update at runtime.

> **## Dictionary**
> Edge Storage is mutable and application-defined. The dictionary is different: it gives application code read-only access to edge node metadata that FastEdge populates automatically, and to application parameters that exceed the 64 KB limit.

**When to use:** any time the reader could confuse one section with the previous one. Without bridges, readers experience "definition fatigue" — each new section feels disconnected, and the article reads as a feature catalog.

### No redundancy or tautology

Do not restate information the reader already has from a heading, table, code block, or the previous sentence.

| Bad | Why |
|-----|-----|
| "follow the migration guide for step-by-step instructions" | a guide already implies step-by-step |
| "different schemas and are not interchangeable" | "not interchangeable" is implied by "different schemas" |
| prose repeating what a table just said | paragraph must add context the table does not contain |

---

## Paragraph writing formulas

Use these formulas for writing concise, non-repetitive paragraphs.
These are structure rules, not example text.

### Formula A: Two semantic steps (one paragraph = 2 sentences max)

**Sentence 1 (WHAT):**
```
{Vendor} {enables|includes|supports} {Feature} {by default|automatically} {in|on|for} {Scope}.
```

**Sentence 2 (WHY):**
```
It {mechanism}, {benefit}.
```

**Rules:**
- Feature name appears ONCE (sentence 1), then only "It" or "This"
- "automatic/by default" appears ONCE, NOT in sentence 2
- No filler in sentence 2: "significantly", "advanced", "optimization", "performance benefits"
- After sentence 2: STOP. No sentence 3.

### Formula B: Mechanism → Effect

Structure: `It {mechanism} → {effect}.`

One mechanism, one effect. Not: "reduces A and B and C".

### Formula C: Third idea = new paragraph

If a third semantic step is needed ("when to use"), it is a NEW paragraph:
```
Paragraph 1: Formula A (2 sentences)

Paragraph 2: This matters most for {workload_type}.
```

### Formula D: Confidence based on source

- Fact exists in source material → `It {does X}.`
- Fact not in source material → Do NOT write. Or: `It can {do X} on supported configurations.`

**Forbidden without source:** "typically", "always", "significantly", "in most cases"

### Formula E: No root-word pairs in one paragraph

These pairs are **forbidden** in the same paragraph:

| Word 1 | Word 2 | Fix |
|--------|--------|-----|
| optimize | optimization | use "improve" instead of one |
| reduce | reduction | use "lower" or "decrease" instead |
| configure | configuration | use "set up" or "settings" instead |
| automatic | automatically | keep only one |
| perform | performance | rewrite sentence |

### Self-check before finishing a paragraph

- [ ] 2 sentences maximum
- [ ] Feature mentioned once, then "It"
- [ ] No root-word pairs
- [ ] No filler words
- [ ] 30–50 words

If any check fails — DELETE and rewrite. Do not "slightly adjust".

---

## Structure and headings

### Headings

- **Sentence case:** "Create a virtual machine" — not "Create a Virtual Machine"
- **Length:** 5–8 words maximum
- **Levels:** H2 for main sections, H3 for subsections
- **Form:** declarative or imperative only

**Forbidden heading patterns:**

| Forbidden | Use instead |
|-----------|-------------|
| `## What changes in v2` | `## Changes in v2` |
| `## How import works` | `## Import process` |
| `## When to use import` | `## Use cases` |
| `## What is a provider?` | `## Provider overview` |
| `## Why use Terraform?` | `## Terraform overview` |

Any heading starting with **What, How, Why, When** is forbidden.

**No infinitives in headings.** Use action verbs, not "To + verb":

| Bad | Good |
|-----|------|
| `## To create a project` | `## Create and configure projects` |
| `## To enable the feature` | `## Enable the feature` |

Exception: FAQ articles where the title is a question.

**Step headings** use "Step N." format with a period after the number:
```
## Step 1. Clone the repository
## Step 2. Configure the provider
```

**Headings are noun phrases, not instructions.**
A heading describes a topic — it does not tell the reader to do something.

| Bad | Good |
|-----|------|
| `## Find the endpoint URL` | `## Endpoint URL` |
| `## Send a request` | `## Chat completions` |
| `## Secure the endpoint` | `## Endpoint authentication` |
| `## List available models` | `## Available models` |

**No consecutive headings.**
A heading must not be immediately followed by another heading. Write at least
1–2 sentences of text before the next heading.

### Every heading needs an intro sentence

After every `##` and `###` heading, the next line must be a prose sentence.
A code block, table, or list appearing immediately after a heading is a violation.

**Bad:**
```
### Authentication

| | v0 | v2 |
```

**Good:**
```
### Authentication

Both versions use the same token value, but the attribute name and environment variable changed.

| | v0 | v2 |
```

### Forbidden sections

These headings must never appear:

| Forbidden | Why |
|-----------|-----|
| `## Next steps` | Sidebar already shows structure; use inline cross-links |
| `## Get started` | Same as Next steps — a link dump at the end of an article |
| `## Prerequisites` | Integrate into the opening paragraph |
| `## Requirements` | Same as Prerequisites |
| `## Related documentation` | No link dumps; link inline where topic is relevant |
| `## See also` | Same as Related documentation |
| `## What's next` | Same as Next steps |

### Opening paragraph rules

- No meta-preamble (see Voice section)
- Start with the subject matter: what the product does, or what the reader achieves
- Prerequisites go in the opening paragraph as plain text, not a separate section
- Every article opens with its own unique sentence — never a template sentence that could appear in three different articles

### No artificial scenarios in the opening sentence

The reader already knows why they opened the article. Do not write a life scenario to justify the feature's existence.

**Bad — scenario that adds no information:**
```
Multiple people often need access to the same hosting account — for example, a site
administrator or a billing contact. Adding a sub-user gives each person separate
login credentials instead of sharing a single password.
```

**Good — one sentence stating what the feature does:**
```
Sub-users allow multiple people to access the same hosting account with separate login credentials.
```

The test: could this opening sentence appear unchanged in three other articles in the same product? If yes, it is a scenario — rewrite it as a direct statement of what the feature does or enables.

### No navigation chains in prose

Never embed a multi-step navigation path (three or more steps) inside a prose sentence. A sentence like "...found on the General information page, reached by clicking the avatar, selecting Profile, then navigating to Account > General information" is a hidden procedure — the reader cannot follow it without re-reading.

**Bad — navigation chain buried in prose:**
```
The tax location and its rate appear in the Tax location field, in the Tax and currency
section of the General information page, reached by clicking the avatar in the top-right
corner of the Gcore Customer Portal, selecting Profile, then Account > General information.
```

**Good — one-sentence intro, then numbered steps:**
```
Every Gcore account has a tax location — the country whose tax regulations apply to the account.

To view it:

1. Click the avatar in the top-right corner of the Gcore Customer Portal.
2. Select **Profile**.
3. Navigate to **Account** > **General information**.
4. Find the **Tax location** field in the **Tax and currency** section.
```

### Never nest `<Steps>` inside `<Steps>`

Mintlify `<Steps>` components must never be nested inside another `<Steps>` component.
When a `<Step>` body contains a sequential sub-procedure (e.g., form fields inside a tab),
use a plain **numbered list** — not another `<Steps>` + `<Step>` block.

**Wrong — nested Steps inside a Step body:**
```mdx
<Steps>
  <Step title="Configure the record">
    <Steps>
      <Step title="Set the port">
      In the "Port" field, enter 443.
      </Step>
      <Step title="Save">
      </Step>
    </Steps>
  </Step>
</Steps>
```

**Correct — numbered list inside the Step body:**
```mdx
<Steps>
  <Step title="Configure the record">
    1. In the "Port" field, enter 443.
    2. Click **Save**.
  </Step>
</Steps>
```

This also applies inside `<Tab>` components that are themselves inside a `<Step>`.

### Use `<Steps>` for procedures with large steps

When the steps are large, meaning each step is a mini-task made of several actions, use the
Mintlify `<Steps>` + `<Step>` components. This renders numbered UI blocks with visible titles
and is more scannable than prose. When the steps are short, use a plain numbered list instead
(see `procedures.md`, "Choosing the format").

```mdx
<Steps>
  <Step title="Navigate to the page">
    In the [Gcore Customer Portal](https://portal.gcore.com), navigate to **DNS** > **Managed DNS**
    and click the zone name.
  </Step>
  <Step title="Configure the record">
    Click **Add record** and fill in the form:

    1. Set **Type** to **CNAME**.
    2. In the **Name** field, enter the root domain.
    3. In the **Content** field, enter the target domain.
    4. Click **Add**.

    <Frame>![Add CNAME record form](/images/docs/...)</Frame>
  </Step>
</Steps>
```

**Rules for `<Step>` bodies:**

- When a step is a single very small UI action — put the action in the title and leave the body empty. Do not repeat it in a body sentence.
- When a step involves filling a form or performing three or more sequential sub-actions
  — use a **numbered list** (not bullets) inside the `<Step>` body.
- Never use bullet points for sequential sub-actions. Bullets imply the order does not
  matter; numbered lists signal required order.
- A `<Frame>` screenshot goes inside the `<Step>` that it illustrates, after the instructions.
- Each `<Step title="...">` uses sentence case. For a large step the title names the goal, not the
  first micro-action: "Add a CNAME record", not "Click Add record". For a very small step the title
  is the action itself: "Click **Save**".
- The title and the body never duplicate each other. When a step needs a little explanation, the
  title states the action or goal and the body adds what the title does not say.
- The three forms of a step (very small, with explanation, large) are in `procedures.md`, "Three forms of a `<Step>`".

**What not to do inside `<Step>`:**

```
# Wrong — three or more sequential actions in one sentence
<Step title="Configure the record">
  Click **Add record**, set Type to CNAME, enter the root domain in Name,
  enter the target in Content, and click Add.
</Step>

# Wrong — bullets for sequential sub-steps
<Step title="Configure the record">
  - Set **Type** to **CNAME**.
  - Enter the **Name**.
  - Click **Add**.
</Step>

# Correct — numbered sub-list
<Step title="Configure the record">
  Click **Add record** and fill in the form:

  1. Set **Type** to **CNAME**.
  2. In the **Name** field, enter the root domain.
  3. Click **Add**.
</Step>
```

### Article must open with a prose paragraph

The `title:` field in the frontmatter renders as the page H1. The first element in the article body must be a prose paragraph — never a heading, list, table, or code block.

Jumping from the page title straight to a `##` section heading gives the reader no context. The opening paragraph must establish what the feature does, what problem the article addresses, or what situation the reader is in — without meta-preamble (see [No meta-preamble openers](#no-meta-preamble-openers)).

**Forbidden opening patterns for the paragraph:**
- `This article covers...`
- `This guide explains the following scenarios...`
- `The sections below describe...`
- `Here you will find...`

These are still meta-preamble, just placed in a paragraph instead of a heading.

**Bad — body opens with a heading:**
```
---
title: Troubleshoot issues with an SSH connection
---

## Recommended SSH connection method
```

**Good — prose paragraph before the first heading:**
```
---
title: Troubleshoot issues with an SSH connection
---

SSH connections to Gcore Virtual Machines use key-based authentication by default. Most failures trace back to a misconfigured key, the wrong default username, a missing floating IP, or a blocked firewall port.

## Recommended SSH connection method
```

The opening paragraph must be specific to this article. A reader skimming the page title and the first two sentences should understand both the topic and the scope — without reading a single heading.

---

## Links

### Link once per destination per article

If a URL has already appeared as a link, all subsequent mentions are **plain text**.
The first occurrence is the canonical link.

### Link text: 1–3 words maximum

The link text must be the noun or short verb phrase that names the destination.
Never use a full clause, sentence fragment, or description.

**Exception — Gcore product names:** `Gcore Customer Portal` is a three-word proper noun
and must never be shortened. Use it in full as link text for the first mention:
`[Gcore Customer Portal](https://portal.gcore.com)`. The 1–3 word rule does not apply
to registered product names.

### Non-breaking spaces in multi-word link text

When link text contains two or three words that must not wrap across lines (e.g. product names, acronym + noun), use `&nbsp;` between every word:

```mdx
[KV&nbsp;store](/fastedge/kv-stores/manage-kv-store)
[API&nbsp;token](/account-settings/api-tokens)
```

Plain space inside `[...]` allows the browser to break the link mid-text, which looks broken in narrow viewports.

| Bad | Good |
|-----|------|
| `[install Terraform and configure the provider first](...)` | `[install the provider](...)` |
| `[v2 documentation on Terraform Registry](...)` | `[v2 documentation](...)` |
| `[follow the migration guide for step-by-step instructions](...)` | `[migration guide](...)` |

### Banned link sentence patterns

These create empty sentences. The test: if the link were removed, would the sentence still carry real information? If no — it is a banned pattern.

The ban covers **any verb** that just routes the reader to a destination:

- `For more details, see [X]`
- `See [X] for more information`
- `Learn more in [X]`
- `For details, see [X]`
- `Refer to [X] for`
- `Use the [X] to ...`
- `Open the [X] to ...`
- `Read the [X] for ...`
- `Check the [X] for ...`
- `The same data is available via the [X].`
- `The same log is available programmatically via the [X].`
- Any standalone sentence whose only purpose is to host a link

**Bad — verb-routes-to-destination pattern:**
```
For more details, see [API tokens](/account-settings/api-tokens).
Use the [Cloud API](/api-reference/cloud) to retrieve audit records.
The same log is available via the [Cloud API](/api-reference/cloud).
```

**Good — link is an attribute of the subject, not the destination:**
```
Generate an [API token](/account-settings/api-tokens) in account settings.
The same events are exposed by the [Cloud API](/api-reference/cloud) audit endpoint.
```

**The rule in one sentence:** the link must describe what the linked thing IS or DOES as part of a sentence that already makes a point — not tell the reader to go there.

### Links must carry meaning

No separate sentence constructed to host a link.
Embed the link into an existing content sentence as a natural part of the text.

**Forbidden:** "The full parameter list is in the [API reference](...)." — this sentence carries no information beyond the link. If no natural sentence exists for the link, remove the link entirely.

### Gcore Customer Portal naming

| Context | Use |
|---------|-----|
| First mention in article | `[Gcore Customer Portal](https://portal.gcore.com)` |
| All subsequent mentions | plain text: "the Customer Portal" (no link, no "Gcore" prefix) |

### Gcore Hosting Portal naming

The Gcore Hosting Portal (`https://hosting.gcore.com`) is the portal for Dedicated Servers and Virtual Servers. Follow the same pattern as the Customer Portal.

| Context | Use |
|---------|-----|
| First mention in article | `[Gcore&nbsp;Hosting&nbsp;Portal](https://hosting.gcore.com/billmgr)` |
| All subsequent mentions | plain text: "the Hosting Portal" (no link, no "Gcore" prefix) |

---

## Formatting

### Bold

Bold is **only** for:
- Clickable UI elements: Click **Save**
- UI field names: In the **Name** field, enter...
- Section names the reader must find on a page: the **Import** section

**Never use bold for:**
- Technical terms or concepts being introduced
- Table row labels or column labels
- Emphasis on important words mid-sentence

**Exception:** version labels directly before paired code blocks (`**v0:**` / `**v2:**`)
may use bold to visually separate the two blocks.

If a concept needs emphasis, rewrite the sentence so the concept carries weight through
structure. Use a definition pattern: "A provider is a plugin that..." not "The **provider** is a plugin that..."

### REST API tab — authentication block

Every REST API `<MethodSection>` must introduce authentication once, at the top, using
an `<Info>` block followed immediately by an `export` block. Never inline `YOUR_API_KEY`
directly in curl headers.

**FastEdge (API key only — no `<Info>` block):**
```mdx
All requests authenticate with an [API&nbsp;token](/account-settings/api-tokens). Set it as an environment variable before running the commands:

```bash
export GCORE_API_KEY="{YOUR_API_KEY}"
```
```

Do not use an `<Info>` block when the only requirement is the API key — a single-line
Info block is visually disproportionate. Use plain prose instead.

**Edge Cloud (API key + project ID + region ID):**
```mdx
<Info>
An [API&nbsp;token](/account-settings/api-tokens) is required, along with a
[project ID](/api-reference/cloud/projects/list-projects)
and a [region ID](/api-reference/cloud/regions/list-regions).
</Info>

Export these variables before running the commands:

```bash
export GCORE_API_KEY="{YOUR_API_KEY}"
export GCORE_CLOUD_PROJECT_ID="{YOUR_PROJECT_ID}"
export GCORE_CLOUD_REGION_ID="{YOUR_REGION_ID}"
```
```

All subsequent curl examples use `$GCORE_API_KEY`, never the literal placeholder:

```bash
curl https://api.gcore.com/fastedge/v1/template \
  -H "Authorization: APIKey $GCORE_API_KEY"
```

| Wrong | Correct |
|-------|---------|
| `Authorization: APIKey YOUR_API_KEY` | `Authorization: APIKey $GCORE_API_KEY` |
| Standalone block `Authorization: APIKey ...` with no `export` above | `<Info>` block + `export GCORE_API_KEY` block |

### Em-dash spacing

Always use a **spaced** em-dash: ` — ` (space before and after).
Never use an unspaced em-dash `—`.

| Wrong | Correct |
|-------|---------|
| `configuration files—a Gcore account` | `configuration files — a Gcore account` |
| `API calls—it defines` | `API calls — it defines` |

### Bold labels in bullets

A bullet that names a field, option, or flavor and then explains it uses a colon after the bold label:

```
- **VIP address**: virtual IP address of the Load Balancer
```

Do not use an em dash for that pattern. An em dash stays in prose.

### Code

- Inline code: backticks — `api_key`, `terraform plan`
- Code blocks: fenced with language tag — ` ```bash `, ` ```json `, ` ```powershell `
- File names referenced inline: backticks — `providers.tf`
- Include expected terminal output when it helps verify a step succeeded

### Consistent tab sets

All tab groups (`<Tabs>`) in an article must have the same set of tabs.
If one section has Python SDK + Go SDK + curl, every other section must have
Python SDK + Go SDK + curl. No mixing tab sets within an article.

### Cognitive load density

After any table or code block that introduces 3+ new terms, add at least one orienting
sentence before the next code block or table.

**Signs of excessive density:**
- Three or more config attribute names in one sentence
- A paragraph requiring the reader to hold more than two new concepts simultaneously
- A table immediately followed by a code block followed by another table with no prose break

### Tables

- Use for structured comparisons, not for information that reads naturally as prose
- Keep column headers short
- Row labels in the first column: plain text, no bold
- Every table needs a real intro sentence — not one that just restates what the table shows
- **No terminal period in table cell descriptions.** Single-sentence descriptions in reference tables (field definitions, parameter lists, option lists) do not end with a period. Multi-sentence descriptions use periods between sentences but omit the final period.

---

## Procedures

For full step-writing rules — format, ordering, Optional prefix, login steps,
sub-step hierarchy, notes and warnings — see `.agents/references/procedures.md`.

### No stub sections

A section heading followed by one thin sentence is a stub. If a section cannot be
explained in at least 2–3 meaningful sentences, expand it or fold it into a neighbouring section.

---

## Images and screenshots

### When to include

- Complex UI workflows where the path is non-obvious
- Settings that are hard to describe in prose
- Verification steps ("after clicking Apply, the status changes to Active")

### When to skip

- Simple single-click actions described in one sentence
- Frequently changing UI elements

### Screenshot placement

Screenshots go **after** the step text that describes them — never before, never
in the middle of a step. The reader reads what to do, then sees what it looks like.

**Wrong:**
```
<Frame>![Create instance form](screenshot.png)</Frame>

1. In the **Name** field, enter a name for the instance.
```

**Correct:**
```
1. In the **Name** field, enter a name for the instance.

<Frame>![Create instance form with Name field highlighted](screenshot.png)</Frame>
```
- Anything the prose already makes unambiguous

### Screenshot requirements

- **Format:** PNG
- **Alt text:** required, under 125 characters, sentence case, describes what is shown
- **Alt text bad:** "Screenshot of the DNS page"
- **Alt text good:** "DNS records list with the Add record button highlighted"

Full screenshot capture rules (the `article-screenshot` skill: area, crop, personal data) are in
`.agents/references/mcp-tools/playwright.md`.

---

## Terminology and naming

### Gcore naming

| Context | Use |
|---------|-----|
| First mention of Customer Portal | Gcore Customer Portal |
| Subsequent mentions of Customer Portal | the Customer Portal |
| First mention of Hosting Portal | Gcore Hosting Portal |
| Subsequent mentions of Hosting Portal | the Hosting Portal |
| Company as subject | Gcore (not "the platform", "the system", "we") |
| API | Gcore API |

### Forbidden words

| Forbidden | Why | Use instead |
|-----------|-----|-------------|
| platform | Vague | Gcore, Gcore Customer Portal, or specific service name |
| ensure, be sure, make sure | Not an action | verify, check, confirm |
| simply, just | Filler, condescending | remove entirely |
| obviously, clearly | Condescending | remove entirely |
| etc., and so on | Vague | complete the list explicitly |
| leverage, utilize | Corporate jargon | use |
| seamlessly, robust, scalable | Marketing filler | say what it actually does |
| programmatic access | Vague | what specifically: creates VMs, configures networks |
| for example (inline) | Breaks sentence flow | restructure the sentence or use a dash |
| such as | Implies incomplete list | complete the list or restructure |
| example / examples (in instructions) | Implies optional — "run the examples" sounds like the user has a choice | use specific nouns: "the commands", "the script", "the call" |
| the following / following | Vague filler — the reader already knows what follows | rephrase directly: "Export these variables:" not "Set the following variables:" |

### Common terms

| Use this | Not this |
|----------|----------|
| click | click on |
| select | choose, when the reader picks an item in the interface: "Select **Templates**" |
| enter | type in |
| navigate to | go to |
| API key | api key, API Key |
| email address | email, e-mail |

"Choose" is correct when the reader decides between options in prose: "Choose between two application types". The rule above is only for actions in the interface.

### Inclusive language

Replace outdated terms. There are 19+ occurrences of these in the existing docs
and new articles should use the preferred terms from the start.

| Avoid | Use instead | Notes |
|-------|------------|-------|
| whitelist | allowlist | Always replaceable |
| blacklist | blocklist | Always replaceable |
| master (Kubernetes) | control plane | "master node" → "control plane node" |
| master (database) | primary | "master/slave replication" → "primary/replica" |
| slave (database) | replica | |

**Exception — do not change:**
- "master playlist" in HLS/video streaming context — this is the official term from the HLS specification and changing it would be technically incorrect

### Spelling (US English)

| Use (US) | Not (UK) |
|----------|----------|
| behavior | behaviour |
| color | colour |
| center | centre |
| organize | organise |

**Exception:** API identifiers, tag names, and system-generated content that use UK
spelling must be preserved exactly as they appear in the system.

### Avoid mechanical phrasing

Read each sentence aloud. If it sounds machine-generated, rewrite it.

| Mechanical | Natural |
|---|---|
| "all commands run in a terminal window" | "all interaction happens through a terminal window" |
| "no graphical interface exists" | "there is no application to launch" |
| "the installation process completes" | "once installed" |

Avoid noun-verb repetition within two adjacent sentences (e.g., "install" → "installation").

---

## Multi-article updates

### No copy-paste between articles

Each article has its own context and purpose. Adapt content to each article's context.

- **create-* article:** focus on what happens during creation
- **manage-* article:** focus on runtime behavior and limitations

### Cross-reference instead of duplicate

If detailed explanation exists in one article, link to it from others. Do not duplicate the explanation.

### No "Next steps" sections

No `## Next steps` at the end of articles. The sidebar navigation already shows the
full content structure. Use inline cross-links within the article text where the connection is meaningful.

---

## Numbers

- Spell out whole numbers zero through nine in body text: "three regions", "nine nodes"
- Use digits for 10 and above: "10 instances", "128 nodes"
- Always use digits for measurements, limits, port numbers, version numbers, and API values
- Always include a space between a number and its unit: "128 GB", "10 Gbps", "30 s"
- Unit symbols do not take a plural: "10 MB", not "10 MBs"
- In a number of four or more digits, separate groups of three with a comma, counting from the decimal point to the left: "1,000 requests", "10,000 records", "1,000,000 calls"
- Use a period as the decimal sign: "0.50", "€0.04". Do not group digits to the right of the decimal point.
- The currency symbol does not change either sign. Write "€1,000.50" and "$0.044" with the same comma and the same period.
- Write an exact count in digits: "1,000,000,000 requests per month". Words are for an approximate number: "approximately 1.5 billion requests", "thousands of files".
- Do not abbreviate a count as K, M, or B. Write "1,000", "1,000,000", and "1,000,000,000".
- Do not add the comma to a year, a port, an IP address, an HTTP status, an error code, a version, an identifier, a value in code or in a URL, a resolution name such as 4K or 1080p, a pixel size written as width x height, a number copied from a request or a response, or a number that repeats a label the product shows.

---

## Capitalization

### Product and feature names — Title Case

Gcore product names and named features always use Title Case, everywhere:

| Title Case (correct) | Lowercase (wrong) |
|----------------------|-------------------|
| Bare Metal | bare metal |
| Virtual Machines | virtual machines |
| Cloud | cloud |
| Video Streaming | video streaming |
| Reserved IP | reserved IP |
| Origin Shielding | origin shielding |
| Object Storage | object storage |

Match the exact capitalization from the Gcore Customer Portal UI and official product pages.

### General capabilities and settings — sentence case

Generic descriptions, page titles, and settings use sentence case:

| Sentence case (correct) | Title Case (wrong) |
|-------------------------|-------------------|
| Create a virtual machine | Create a Virtual Machine |
| Configure logging | Configure Logging |
| Manage your account | Manage Your Account |

### When in doubt

If a term appears capitalized in the Gcore Customer Portal, capitalize it in docs.
If it is a general technical concept, use lowercase.

---

## No section exists only for a link

The following patterns are forbidden:
- "The full parameter list is in the [API reference](...)."
- "Full task management endpoints are in the [API reference](...)."
- "Complete steps are in the [migration guide](...)."

These sentences carry no information beyond the link. Embed the link in a content
sentence, or remove it entirely if no natural content sentence exists.

---

## Never use "permanent API token"

Do not use the phrase "permanent API token" or "permanent token" anywhere in documentation.
Gcore API tokens can have expiration dates — calling them "permanent" is factually incorrect.

Use **"API token"** instead:

| Forbidden | Correct |
|-----------|---------|
| "A permanent API token is required." | "An [API token](/account-settings/api-tokens) is required." |
| "Generate a permanent token in account settings." | "Generate an [API token](/account-settings/api-tokens) in account settings." |
| "a [permanent API token](...)" | "an [API token](...)" |
