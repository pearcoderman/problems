---
id: graph-isomorphism-in-p
title: Is graph isomorphism solvable in polynomial time?
field: computer-science
tier: grand
status: progress
summary: Deciding whether two graphs are the same up to relabelling is in NP, is not known to be NP-complete, and has a quasi-polynomial algorithm since 2015. Is there a polynomial one?
tags: [complexity theory, algorithms, group theory]
added: 2026-11-29
references:
  - Babai (2015): Graph Isomorphism in Quasipolynomial Time | https://arxiv.org/abs/1512.03547
  - Sun (2023): Faster Isomorphism for p-Groups of Class 2 and Exponent p | https://arxiv.org/abs/2303.15412
  - Wikipedia: Graph isomorphism problem | https://en.wikipedia.org/wiki/Graph_isomorphism_problem
---
## The problem

Given two graphs on $n$ vertices, decide whether some bijection between their vertex sets maps edges to edges. The problem is in NP. It is unlikely to be NP-complete, since that would collapse the polynomial hierarchy. Babai's algorithm runs in quasi-polynomial time, $\exp((\log n)^{O(1)})$. Whether the problem is in P is open. A special case, isomorphism of finite groups given by multiplication tables, has a simple $n^{O(\log n)}$ algorithm and is seen as a bottleneck: it reduces to graph isomorphism, and no polynomial algorithm is known for it either.

## Why it matters

Graph isomorphism is one of very few natural problems in NP not known to be in P or NP-complete. In practice it is solved fast by tools such as nauty, so the gap between theory and practice is itself a puzzle.

## What counts as progress

- A lower exponent in the quasi-polynomial bound, or a polynomial algorithm for a broad class of graphs not yet covered.
- Group isomorphism in time $n^{o(\log n)}$ for all groups; Sun achieved this in 2023 for an important class of $p$-groups.
- Placing the problem in a smaller class, such as coNP or BQP, or giving evidence against that.
- Lower bounds against specific methods, in the style of the Cai, Fürer and Immerman result for Weisfeiler-Leman refinement, extended to stronger methods.

## Known approaches

Colour refinement and the Weisfeiler-Leman hierarchy; Luks's group-theoretic divide and conquer for bounded-degree graphs; Babai's local certificates and split-or-Johnson routine; tensor and matrix-space methods for group isomorphism; practical search with canonical labelling.

## Dead ends

Any fixed level of Weisfeiler-Leman fails on the Cai-Fürer-Immerman graphs, so refinement alone cannot work. Spectral invariants do not separate all graphs (cospectral non-isomorphic graphs exist). An algorithm that is fast on random graphs or on benchmark sets says little, because the hard instances are highly structured.
