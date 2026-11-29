---
id: frame-problem
title: The frame problem
field: philosophy
tier: tractable
status: open
summary: How can a thinking system tell which of its beliefs need updating after something changes, without checking them all? The logical version has solutions; the wider one doesn't.
tags: [philosophy of mind, artificial intelligence, relevance, cognitive science]
added: 2026-11-29
references:
  - Stanford Encyclopedia of Philosophy: The Frame Problem | https://plato.stanford.edu/entries/frame-problem/
  - Wikipedia: Frame problem | https://en.wikipedia.org/wiki/Frame_problem
---
## The problem

John McCarthy and Patrick Hayes identified the frame problem in 1969 within logic-based AI: describing the effects of an action in logic seemed to require explicitly stating everything the action does not change (painting a box doesn't move it, change the weather, and so on). Logicians developed workable technical solutions, such as circumscription and successor state axioms.

Philosophers, notably Daniel Dennett and Jerry Fodor, argued that a broader problem remains: how a reasoning system decides, quickly and without considering everything, what is relevant to a given situation or update. Fodor argued that this kind of "isotropic", open-ended reasoning resists computational explanation. Others argue that heuristics, learned representations or embodied interaction handle relevance well enough, and that modern machine learning systems show this. Whether the broad problem is a real obstacle, and whether current AI has solved it or sidestepped it, is debated.

## Why it matters

Deciding what is relevant is central to common sense in humans and machines. The problem is a test for theories of how minds work and for claims about general intelligence.

## What counts as progress

- A precise statement of the broad frame problem that separates it from the solved logical version, so claims about solving it can be checked.
- Empirical tests of whether specific AI systems update beliefs correctly and efficiently after changes, with cases designed to probe relevance rather than memorised facts.
- Arguments for or against Fodor's claim that relevance-sensitive reasoning cannot be computational, stated with their premises.

## Known approaches

Circumscription, situation calculus and successor state axioms; default and non-monotonic logics; relevance theory; embodied and situated cognition; and learned world models.

## Dead ends

Claiming victory because the logical frame problem has technical solutions, or claiming defeat by listing failures without a precise problem statement. The two versions need to be kept apart.
