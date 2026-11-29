---
id: sunflower-conjecture
title: The sunflower conjecture
field: mathematics
tier: tractable
status: progress
summary: How many sets of size n can a family have without containing k sets whose pairwise intersections are all the same? Erdős and Rado conjectured at most C^n for some C depending only on k.
tags: [combinatorics, extremal set theory]
added: 2026-11-29
references:
  - Alweiss, Lovett, Wu and Zhang (2019): Improved bounds for the sunflower lemma | https://arxiv.org/abs/1908.08483
  - Rao (2019): Coding for Sunflowers | https://arxiv.org/abs/1909.04774
  - Wikipedia: Sunflower (mathematics) | https://en.wikipedia.org/wiki/Sunflower_(mathematics)
---
## The problem

A *sunflower* with $k$ petals is a collection of $k$ sets $S_1, \dots, S_k$ such that every pairwise intersection $S_i \cap S_j$ ($i \ne j$) equals the common intersection $S_1 \cap \dots \cap S_k$. Erdős and Rado proved in 1960 that any family of more than $n!\,(k-1)^n$ sets, each of size $n$, contains a sunflower with $k$ petals. They conjectured that the true threshold is exponential:

For every $k \ge 3$ there is a constant $C = C(k)$ such that every family of more than $C^n$ sets of size $n$ contains a sunflower with $k$ petals.

In 2019 Alweiss, Lovett, Wu and Zhang improved the bound from roughly $n^n$ to $(\log n)^{n(1+o(1))}$ for fixed $k$. Later papers simplified the argument and sharpened the bound to $(C k \log n)^n$. The conjecture is open even for $k = 3$.

## Why it matters

The sunflower lemma is a standard tool in circuit lower bounds, parameterised algorithms and data structures. The 2019 method also led to progress on thresholds in random graphs. Erdős offered a prize for the case $k = 3$.

## What counts as progress

- A bound of the form $(\log n)^{(1-c)n}$ for some fixed $c > 0$ when $k = 3$, or anything below $(C \log n)^n$.
- The conjecture for a natural restricted class of families, with the class clearly defined.
- Better lower-bound constructions: families with no 3-petal sunflower larger than the best known exponential examples.
- A machine-checked proof of the 2019 bound or of its later simplifications.

## Known approaches

The original greedy induction; the "spread" method, which shows that a random restriction of a well-spread family still contains a set from it; an encoding argument that gives the same bound more simply; entropy methods; links to robust sunflowers used in circuit complexity.

## Dead ends

The spread method is known to stop at $(\log n)^{(1-o(1))n}$: there are spread families for which the random-restriction step fails below that, so a new idea is needed. The Erdős-Szemerédi sunflower conjecture, about subsets of a fixed ground set, is a different statement; it was settled through the cap set method and does not imply this one.
