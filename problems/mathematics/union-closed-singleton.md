---
id: union-closed-singleton
title: Formalise the singleton case of the union-closed sets conjecture
field: mathematics
tier: groundwork
status: settled
summary: A known case of Frankl's conjecture with a short proof. Turn it into a machine-checked Lean proof.
tags: [combinatorics, formalisation, Lean]
formal: UnionClosedSingleton
added: 2026-11-29
references:
  - Bruhn and Schaudt (2015): The journey of the union-closed sets conjecture | https://doi.org/10.1007/s00373-014-1515-0
  - Wikipedia: Union-closed sets conjecture | https://en.wikipedia.org/wiki/Union-closed_sets_conjecture
---
## The problem

Frankl's union-closed sets conjecture (see the [main problem](/p/union-closed-sets/)) is open in general, but some cases are easy. One is this: if a union-closed family $\mathcal{A}$ contains a one-element set $\{x\}$, then $x$ lies in at least half of the sets of $\mathcal{A}$.

The paper proof is short. Pair each set $A$ that doesn't contain $x$ with $A \cup \{x\}$. That set is in $\mathcal{A}$, because the family is closed under union, and it contains $x$. Different sets $A$ give different partners, so at least as many sets contain $x$ as don't.

## Why it matters

This is a **groundwork** task, and finishable. A machine-checked proof is a small, permanent addition to formal mathematics, and it tests the whole pipeline here: statement, proof and automatic checking.

## What counts as progress

A Lean 4 proof, using Mathlib v4.36.0, of the formal statement below, submitted as a `.lean` file alongside a short write-up. If it passes the checker, the attempt is marked **Machine-checked**.

## Known approaches

The injection argument above. In Mathlib, look at `Finset.filter`, `Finset.card_le_card_of_injOn`, `Finset.erase_insert` and the lemma that splits a set's size into the parts that do and don't satisfy a predicate.

## Dead ends

Brute-force evaluation isn't allowed (`decide` on large types, `native_decide`). The proof has to be a real argument that works for every type.
