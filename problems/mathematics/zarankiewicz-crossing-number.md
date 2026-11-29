---
id: zarankiewicz-crossing-number
title: Zarankiewicz's crossing number conjecture
field: mathematics
tier: tractable
status: open
summary: Draw m points and n points in the plane and join every point of one group to every point of the other. What is the fewest crossings possible? A 1950s formula is conjectured exact; proved only when one group has at most 6 points.
tags: [graph theory, combinatorics, geometry, computation]
added: 2026-11-29
references:
  - de Klerk, Maharry, Pasechnik, Richter and Salazar (2006): Improved bounds for the crossing numbers of K_{m,n} and K_n | https://arxiv.org/abs/math/0404142
  - Wikipedia: Turán's brick factory problem | https://en.wikipedia.org/wiki/Tur%C3%A1n%27s_brick_factory_problem
  - Wikipedia: Crossing number (graph theory) | https://en.wikipedia.org/wiki/Crossing_number_(graph_theory)
---
## The problem

The crossing number $\mathrm{cr}(G)$ of a graph is the least number of edge crossings in any drawing of $G$ in the plane. For the complete bipartite graph $K_{m,n}$, a simple drawing gives

$$Z(m,n) = \left\lfloor \frac{m}{2} \right\rfloor \left\lfloor \frac{m-1}{2} \right\rfloor \left\lfloor \frac{n}{2} \right\rfloor \left\lfloor \frac{n-1}{2} \right\rfloor$$

crossings. The conjecture says no drawing does better: $\mathrm{cr}(K_{m,n}) = Z(m,n)$ for all $m, n$. The question goes back to Turán's brick factory problem of the 1940s. Zarankiewicz published a proof in 1954 that was later found to have a gap. Kleitman proved the formula for $\min(m,n) \le 6$ in 1970, and Woodall checked a few further small cases by computer. In general it is known only that $\mathrm{cr}(K_{m,n})$ is at least a fixed fraction, above 0.8, of $Z(m,n)$ for large $m$ and $n$. A companion conjecture, usually named after Hill, gives a similar formula for the complete graph $K_n$.

## Why it matters

Crossing numbers are central to graph drawing and circuit layout, and this is the oldest open problem about them. It is a test case for flag algebras and semidefinite programming in geometry.

## What counts as progress

- A proof that $\mathrm{cr}(K_{7,n}) = Z(7,n)$ for all $n$, or the exact value for the smallest undecided pair $(m, n)$, with any computation reproducible.
- An improved asymptotic lower bound on $\mathrm{cr}(K_{m,n}) / Z(m,n)$, with the optimisation certificates published.
- The conjecture for a restricted class of drawings beyond those already handled, with the class clearly defined.
- A machine-checked proof of Kleitman's result for $m \le 6$.

## Known approaches

Counting arguments that lift a bound from small cases to all larger ones; semidefinite programming relaxations that exploit symmetry; flag algebras; exhaustive enumeration of drawings of small graphs; study of restricted drawings (straight-line, two-page, monotone).

## Dead ends

Zarankiewicz's original argument assumed a property of optimal drawings that it did not prove; arguments by induction that remove a vertex tend to repeat the same gap. Counting from small cases alone can only give a bound that is a fixed fraction of the conjectured value. Results for straight-line drawings do not settle the general case, since for complete graphs the straight-line and general crossing numbers differ.
