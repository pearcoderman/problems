---
id: explicit-rigid-matrices
title: Constructing explicit rigid matrices
field: computer-science
tier: tractable
status: open
summary: Valiant showed that explicit matrices that stay high-rank after changing few entries would give circuit lower bounds. Random matrices are rigid, but no explicit construction is known.
tags: [complexity theory, linear algebra, circuit lower bounds, derandomisation]
added: 2026-11-29
references:
  - Alman and Williams (2017): Probabilistic rank and matrix rigidity | https://arxiv.org/abs/1611.05558
  - Dvir and Liu (2019): Fourier and circulant matrices are not rigid | https://arxiv.org/abs/1902.07334
---
## The problem

The rigidity $R_M(r)$ of a matrix $M$ is the minimum number of entries that must be changed to reduce its rank to at most $r$. Valiant (1977) showed that if an explicit family of $n \times n$ matrices has $R_M(\varepsilon n) \ge n^{1+\delta}$ for constants $\varepsilon, \delta > 0$, then the corresponding linear transformations cannot be computed by linear circuits of linear size and logarithmic depth, a long-standing open lower bound.

Almost all matrices over a field are highly rigid, but nobody can write one down. The best explicit lower bounds are of order $\frac{n^2}{r}\log\frac{n}{r}$, too weak for Valiant's application.

## Why it matters

Rigidity connects linear algebra to circuit complexity, communication complexity and data structure lower bounds. It is a concrete test of whether we can derandomise the existence of hard objects.

## What counts as progress

- An explicit (polynomial-time constructible) family meeting Valiant's threshold, or improving the best known explicit lower bounds by more than a logarithmic factor in some range of $r$.
- Proofs that further natural candidates (Fourier, Hadamard, Vandermonde, incidence matrices) are not rigid, ruling them out.
- Constructions in weaker senses of explicit, such as with an NP oracle, in wider parameter ranges.

## Known approaches

Untouched-minor arguments for lower bounds; algebraic and combinatorial constructions; constructions using an NP oracle (Alman and Chen, 2019, and follow-up work) for some parameter ranges.

## Dead ends

Alman and Williams (2017) showed that Walsh–Hadamard matrices are not rigid enough for Valiant's application, and later work extended non-rigidity to other Fourier and group-algebra matrices, which had been leading candidates. Untouched-minor arguments are known to be limited to roughly the current bounds.
