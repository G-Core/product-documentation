---
name: technical-writing
description: >-
  Mandatory writing rules and final review for every Gcore documentation article.
  Use whenever an article, landing page, API tab, Terraform tab, or cookbook is
  written, edited, or reviewed. Technical accuracy alone is not sufficient.
---

# How to run this skill

Load this skill for every task that writes, edits, or reviews an article or landing page.

Before writing prose, follow the rules below.

Before submitting documentation, run the Mandatory final review on every paragraph of every article in the task. If a paragraph reads like a collection of research findings, restructure it rather than simply paraphrasing individual sentences.

A style-check pass does not replace this review.

# Technical documentation writing rules

## Core principle

Write technical documentation for customers who need to understand a product and accomplish a task. Do not produce a collection of technically correct but disconnected facts.

## Mandatory writing requirements

1. **Information progression.** Each sentence must develop the information introduced in the preceding sentence, explain its significance, or help the reader perform the current action.

2. **Task-oriented writing.** Organize information around the customer's goals and decisions, not around the facts discovered during research or testing.

3. **Contextual relevance.** Introduce information where the reader needs it. If a fact is relevant to a later action, move it to that action instead of interrupting the current explanation.

4. **Information economy.** Every sentence must contribute something useful. Remove repetitions, filler, obvious statements, unnecessary introductions, and explanations that merely restate headings or instructions.

5. **Referential clarity.** Readers must immediately understand which resource, setting, action, or result each sentence refers to.

6. **Natural English.** Write idiomatic, professional technical English. Avoid robotic constructions, mechanical repetition, unnatural word choices, and chains of short declarative sentences.

7. **Meaningful paragraphs.** Each paragraph must serve a clear purpose. Do not create a paragraph by grouping unrelated facts about the same product.

8. **Appropriate level of detail.** Explain product behavior only to the extent necessary for the customer to understand, configure, use, or troubleshoot the product. Do not turn documentation into a Wikipedia article.

## Examples

**Unacceptable:**

Select an OS image. The selected image determines the default SSH username. Ubuntu uses `ubuntu`.

**Acceptable:**

Select an OS image and note the SSH username shown for it. You'll need it to connect to the VM after creation.

---

**Unacceptable:**

Select a region. If the form shows **Out of Stock**, select another region.

**Acceptable:**

Select a region that is not marked **Out of Stock**.

---

**Unacceptable:**

The flavor creates the local boot disk. The request has no volume fields.

**Acceptable:**

The selected flavor determines the size of the local boot disk, so omit volume fields from the creation request.

## Prohibited practices

- Converting research findings into a sequence of independent factual statements.
- Documenting information merely because it was discovered during research or testing.
- Adding artificial transitions between sentences that have no meaningful relationship.
- Inventing causal relationships to make paragraphs appear coherent.
- Replacing words with synonyms without addressing the underlying structural problem.
- Adding unnecessary explanations of standard industry concepts.
- Repeating information already covered elsewhere without a practical reason.
- Introducing unverified technical claims.
- Rewriting previously approved content without an identifiable problem.

Short sentences are acceptable when they are clear, purposeful instructions. Long sentences are not inherently better. Coherence comes from the logical organization of information, not sentence length or the number of connecting words.

## Mandatory final review

Before submitting documentation, read it from the customer's perspective and evaluate every paragraph:

- Why does the customer need this information?
- Why is it presented at this particular point?
- How does each sentence relate to the preceding one?
- Does each sentence contribute to understanding or completing the task?
- Does the text sound like natural professional English rather than generated observations?

If a paragraph reads like a collection of research findings, restructure it rather than simply paraphrasing individual sentences.

Preserve verified technical facts, commands, parameters, UI labels, and product limitations. Never invent information to improve readability.

**Technical accuracy alone is not sufficient. Documentation must also be coherent, purposeful, concise, and professionally written.**
