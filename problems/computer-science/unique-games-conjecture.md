---
id: unique-games-conjecture
title: The Unique Games Conjecture
field: computer-science
tier: grand
status: progress
summary: Is it NP-hard to tell apart unique label-cover instances that are almost fully satisfiable from ones that are barely satisfiable at all?
tags: [complexity theory, approximation algorithms, hardness of approximation]
added: 2026-11-29
references:
  - Khot (2002): On the power of unique 2-prover 1-round games | https://doi.org/10.1145/509907.510017
  - Khot, Minzer, Safra (2018): Pseudorandom sets in Grassmann graph have near-perfect expansion | https://doi.org/10.1109/FOCS.2018.00062
  - Arora, Barak, Steurer (2010): Subexponential algorithms for Unique Games and related problems | https://doi.org/10.1109/FOCS.2010.59
  - Wikipedia: Unique games conjecture | https://en.wikipedia.org/wiki/Unique_games_conjecture
---
## The problem

A unique game is a constraint problem on a graph: each vertex gets a label from a set of size $k$, and each edge carries a permutation saying which label on one end forces which label on the other. Khot's Unique Games Conjecture (2002) says that for every $\varepsilon > 0$ there is a $k$ such that it is NP-hard to tell whether a given instance has a labelling satisfying at least a $1-\varepsilon$ fraction of edges, or whether every labelling satisfies at most an $\varepsilon$ fraction.

## Why it matters

If the conjecture is true, it pins down the exact approximation threshold of many basic problems. For example, it would imply that the Goemans–Williamson algorithm for Max-Cut is optimal, that Vertex Cover can't be approximated better than a factor of 2, and (by Raghavendra's work) that a simple semidefinite programme is the best polynomial-time algorithm for every constraint satisfaction problem. If it is false, the refutation would likely bring powerful new algorithms.

## What counts as progress

- A proof or refutation of the conjecture, or of a named variant (for example the Small-Set Expansion Hypothesis).
- Hardness results for unique games with weaker completeness than the 2018 theorem below.
- Faster algorithms on natural instance families, or new integrality-gap instances for strong relaxations (sum-of-squares at higher degree).
- Clear, checked surveys that connect the scattered consequences and partial results.

## Known approaches

Long-code and dictatorship tests with Fourier analysis on the hypercube; the 2-to-2 Games Theorem (Khot, Minzer and Safra, building on work with Dinur and Kindler), which proved NP-hardness of unique games when the "yes" case is only about half satisfiable, via expansion of the Grassmann graph; spectral and sum-of-squares algorithms.

## Dead ends

The conjecture can't hold with the strongest possible parameters in a naive way: Arora, Barak and Steurer gave an algorithm running in time $\exp(n^{\delta})$ for some $\delta$ depending on $\varepsilon$, so unique games are not as hard as SAT is believed to be (the reduction must blow up instance size polynomially with a large exponent). Low-degree sum-of-squares solves the known hard-looking instances, so a refutation through sum-of-squares needs instances that defeat it at high degree.
