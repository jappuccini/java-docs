---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Ask the questions on the **frontier** — every decision whose prerequisites are already settled — **one at a time**, not as a batch. Give your recommended answer with each question, then wait for the reply before asking the next. Asking several questions at once is bewildering.

Format each question like so:

```
❓ **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each answer reshapes the tree: a settled decision unblocks the questions that depended on it. Recompute the frontier and ask the next single question. A question whose answer depends on another still-open question waits until that one is settled.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, every fact looked up, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.

<!-- BEGIN local adjustments -->
Local adjustments: one question at a time, instead of upstream v1.3's "ask the whole frontier in one round". The design-tree/frontier discipline is kept; only the batching changes. This is a body edit, not just an appended block, so re-base it onto the new upstream text when updating.
<!-- END local adjustments -->
