---
id: three-sum-conjecture
title: The 3SUM conjecture
field: computer-science
tier: tractable
status: progress
summary: Given n integers, do three of them sum to zero? Quadratic-time algorithms are easy; can any algorithm run in time n^(2−ε)?
tags: [fine-grained complexity, algorithms, lower bounds]
added: 2026-11-29
references:
  - Wikipedia: 3SUM | https://en.wikipedia.org/wiki/3SUM
  - Grønlund and Pettie (2014): Threesomes, degenerates, and love triangles | https://arxiv.org/abs/1404.0799
  - Kane, Lovett and Moran (2017): Near-optimal linear decision trees for k-SUM and related problems | https://arxiv.org/abs/1705.01720
---
## The problem

Given a set of $n$ integers, decide whether some three sum to zero. Sorting and a two-pointer scan solve it in $O(n^2)$ time. The 3SUM conjecture (in its modern form) says that no algorithm solves it in $O(n^{2-\varepsilon})$ time for any $\varepsilon > 0$, for integers in a range polynomial in $n$ on the word RAM.

Logarithmic-factor improvements are known: Grønlund and Pettie (2014) gave the first subquadratic algorithms by shaving log factors, refuting a stronger conjecture of $\Omega(n^2)$ time, and later work by Chan and others improved the log factors further. Grønlund and Pettie also showed that 3SUM has subquadratic decision-tree complexity, and Kane, Lovett and Moran showed linear decision trees of depth $O(n \log^2 n)$ suffice, so any lower bound proof must exploit the uniformity of real algorithms.

## Why it matters

Gajentaan and Overmars showed in the 1990s that many problems in computational geometry are "3SUM-hard". Fine-grained complexity now uses 3SUM, together with the Strong Exponential Time Hypothesis and APSP, as one of three base assumptions explaining why many polynomial-time problems can't be sped up.

## What counts as progress

- An $O(n^{2-\varepsilon})$ algorithm for integer 3SUM, refuting the conjecture.
- New conditional lower bounds via 3SUM reductions, especially fine-grained equivalences.
- Relations between 3SUM, APSP and SETH: any reduction among them would be a major result.
- Unconditional lower bounds in restricted models (for example $k$-linear decision trees with bounded $k$).

## Known approaches

Word-RAM bit tricks and table lookup; additive combinatorics (Balog–Szemerédi–Gowers) used in reductions; linear decision trees; algebraic and geometric methods.

## Dead ends

Pure decision-tree lower bounds cannot prove the conjecture, since near-linear-depth decision trees exist. Log-shaving techniques seem unable to give a polynomial saving.
