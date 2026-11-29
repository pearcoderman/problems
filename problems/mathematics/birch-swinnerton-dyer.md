---
id: birch-swinnerton-dyer
title: The Birch and Swinnerton-Dyer conjecture
field: mathematics
tier: grand
status: progress
summary: Is the number of independent rational points on an elliptic curve equal to the order of vanishing of its L-function at s = 1?
tags: [number theory, elliptic curves, L-functions, Millennium Prize]
added: 2026-11-29
references:
  - Clay Mathematics Institute: Birch and Swinnerton-Dyer conjecture | https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/
  - Bhargava, Skinner and Zhang (2014): A majority of elliptic curves over Q satisfy the Birch and Swinnerton-Dyer conjecture | https://arxiv.org/abs/1407.1826
  - Wikipedia: Birch and Swinnerton-Dyer conjecture | https://en.wikipedia.org/wiki/Birch_and_Swinnerton-Dyer_conjecture
---
## The problem

An elliptic curve over $\mathbb{Q}$, such as $y^2 = x^3 + ax + b$, has a group of rational points that is finitely generated (Mordell's theorem), with a rank $r$ counting its independent points of infinite order. The curve also has an L-function $L(E,s)$. The conjecture says the order of vanishing of $L(E,s)$ at $s=1$ equals $r$. A refined form predicts the leading coefficient in terms of arithmetic invariants, including the order of the Tate–Shafarevich group. It is a Clay Millennium Prize Problem.

## Why it matters

It would give a way to decide whether a curve has infinitely many rational points, a question going back to Diophantus, and it is a central case of deep conjectures linking L-functions to arithmetic.

## What counts as progress

- Extending the known cases beyond analytic rank 0 and 1, for example to families with analytic rank 2.
- Raising the proven proportion of curves satisfying the conjecture.
- Proving finiteness of the Tate–Shafarevich group for new classes of curves.
- Numerical verification of the full refined conjecture for further curves, with published code and certified computations.

## Known approaches

The Gross–Zagier formula and Kolyvagin's Euler system prove the conjecture when the analytic rank is 0 or 1. Iwasawa theory (Skinner–Urban and others) proves cases of the main conjectures, and Bhargava–Shankar averaging on Selmer groups, combined with these results, shows a positive proportion (and in fact a majority) of curves satisfy it. Large databases such as the LMFDB support numerical checks.

## Dead ends

Numerical evidence for high-rank curves is consistent with the conjecture but is not a route to a proof. The Euler-system methods, as they stand, need a nonvanishing Heegner point and so do not reach rank 2 or higher without new ideas.
