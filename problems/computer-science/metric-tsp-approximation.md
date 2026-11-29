---
id: metric-tsp-approximation
title: The approximation ratio of metric TSP
field: computer-science
tier: tractable
status: progress
summary: Christofides' 1976 algorithm finds a tour at most 1.5 times optimal, and only a tiny improvement is known. Is 4/3 achievable, matching the conjectured integrality gap?
tags: [approximation algorithms, combinatorial optimisation, travelling salesman]
added: 2026-11-29
references:
  - Karlin, Klein and Oveis Gharan (2021): A (slightly) improved approximation algorithm for metric TSP | https://arxiv.org/abs/2007.01409
  - Wikipedia: Christofides algorithm | https://en.wikipedia.org/wiki/Christofides_algorithm
  - Karpinski, Lampis and Schmied (2015): New inapproximability bounds for TSP | https://arxiv.org/abs/1303.6437
---
## The problem

In the metric travelling salesman problem, distances satisfy the triangle inequality and we seek the shortest tour visiting every city. The problem is NP-hard, so we ask how close a polynomial-time algorithm can guarantee to get. Christofides (and independently Serdyukov) gave a 3/2-approximation in the 1970s. For over four decades nothing better was known, until Karlin, Klein and Oveis Gharan (2020) improved the ratio to $3/2 - \varepsilon$ for a tiny $\varepsilon$ (around $10^{-36}$).

The Held–Karp linear programming relaxation is conjectured to have integrality gap $4/3$; the worst examples known reach $4/3$, and the best proven upper bound on the gap is about $3/2$. On the hardness side, it is NP-hard to approximate within $123/122$.

## Why it matters

TSP is the classic benchmark problem of combinatorial optimisation. Breaking the 3/2 barrier substantially would come with new techniques for rounding LP solutions and for random spanning trees, with consequences across network design.

## What counts as progress

- A better approximation ratio for metric TSP, or a cleaner proof of the $3/2 - \varepsilon$ result with a larger $\varepsilon$.
- Proving the Held–Karp integrality gap is below $3/2$, or that it equals $4/3$.
- Results for important special cases such as graph-TSP (shortest-path metrics of unweighted graphs, where ratio 1.4 is known) or half-integral LP solutions.
- Better inapproximability bounds.

## Known approaches

Christofides' spanning tree plus matching; max-entropy random spanning trees and strongly Rayleigh distributions (the 2020 breakthrough); ear decompositions and local search for graph-TSP; polyhedral analysis of the subtour LP.

## Dead ends

Analyses that bound the cost of Christofides' matching step by half the LP value cannot beat 3/2 on their own; improvements so far need to exploit correlations between the tree and the matching.
