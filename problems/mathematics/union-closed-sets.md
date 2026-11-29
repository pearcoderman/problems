---
id: union-closed-sets
title: The union-closed sets conjecture
field: mathematics
tier: tractable
status: progress
summary: In any finite family of sets closed under union, is some element in at least half of the sets?
tags: [combinatorics, extremal set theory]
formal: UnionClosedSets
added: 2026-11-29
references:
  - Gilmer (2022): A constant lower bound for the union-closed sets conjecture | https://arxiv.org/abs/2211.09055
  - Wikipedia: Union-closed sets conjecture | https://en.wikipedia.org/wiki/Union-closed_sets_conjecture
---
## The problem

Take a finite family of sets (not just the empty set) such that the union of any two sets in the family is also in the family. Frankl's conjecture says some element belongs to at least half of the sets.

## Why it matters

It is one of the best-known simple-to-state problems in combinatorics. The 2022 breakthrough used information theory, and pushing the method further tests how far entropy arguments can go.

## What counts as progress

- Raising the proven constant (after Gilmer's constant bound, follow-up work reached roughly 0.38; the conjecture asks for 0.5).
- Proving the conjecture for new classes of families.
- A machine-checked formal proof of the current best bound.

## Known approaches

Entropy and information-theoretic methods (Gilmer and follow-ups), averaging and weighting arguments, and exhaustive computer searches for small families.

## Dead ends

Follow-up papers indicate that the entropy method, as used so far, can't reach 0.5 without a new idea. Read the follow-up literature before trying to push it there directly.
