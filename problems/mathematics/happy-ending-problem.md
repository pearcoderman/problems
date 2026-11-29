---
id: happy-ending-problem
title: The Erdős–Szekeres happy ending problem
field: mathematics
tier: tractable
status: progress
summary: How many points in general position in the plane guarantee n of them form a convex polygon? Erdős and Szekeres conjectured 2^(n-2) + 1; it is proved only for n up to 6.
tags: [combinatorics, discrete geometry, Ramsey theory]
added: 2026-11-29
references:
  - Suk (2017): On the Erdos-Szekeres convex polygon problem | https://arxiv.org/abs/1604.08657
  - Wikipedia: Happy ending problem | https://en.wikipedia.org/wiki/Happy_ending_problem
---
## The problem

Let $N(n)$ be the smallest number such that any $N(n)$ points in the plane, no three on a line, contain $n$ points in convex position. Erdős and Szekeres proved $N(n)$ exists and conjectured $N(n) = 2^{n-2} + 1$. They also constructed sets of $2^{n-2}$ points with no convex $n$-gon, so the conjectured value would be exact. The values $N(4)=5$, $N(5)=9$ and $N(6)=17$ are known, the last by a computer search by Szekeres and Peters (2006).

## Why it matters

It was one of the founding problems of Ramsey theory and discrete geometry. The name comes from the marriage of George Szekeres and Esther Klein, who first posed the question.

## What counts as progress

- Determining $N(7)$, which the conjecture says is 33, with a verifiable certificate (for example a SAT proof), or finding a counterexample set of 33 points.
- Improving the lower-order term in Suk's 2017 upper bound $N(n) \le 2^{n + o(n)}$.
- Exact results for related variants (for example empty convex polygons or points in higher dimensions).
- A formalisation of $N(5) = 9$ or $N(6) = 17$ in a proof assistant.

## Known approaches

Ramsey-type arguments using cups and caps, Suk's approach via positive fraction Erdős–Szekeres theorems, order types and SAT encodings for small cases, and later refinements of Suk's bound by Holmsen, Mojarrad, Pach and Tardos.

## Dead ends

Direct exhaustive search over point sets does not scale to $n=7$; successful computer work used combinatorial abstractions such as signotopes or order types plus SAT. Check that an encoding captures realisability, or the result may concern abstract configurations rather than real points.
