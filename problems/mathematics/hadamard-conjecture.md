---
id: hadamard-conjecture
title: The Hadamard conjecture
field: mathematics
tier: grand
status: open
summary: Is there a Hadamard matrix, a square matrix of ±1 entries with mutually orthogonal rows, of every order divisible by 4? The smallest open order is 668.
tags: [combinatorics, design theory, matrices]
added: 2026-11-29
references:
  - Wikipedia: Hadamard matrix | https://en.wikipedia.org/wiki/Hadamard_matrix
  - Kharaghani and Tayfeh-Rezaie (2005): A Hadamard matrix of order 428 | https://doi.org/10.1002/jcd.20043
---
## The problem

A Hadamard matrix of order $n$ is an $n \times n$ matrix $H$ with entries $\pm 1$ such that $H H^{\mathsf T} = n I$, that is, any two distinct rows are orthogonal. An easy argument shows that if $n > 2$ then $n$ must be divisible by 4. The Hadamard conjecture states the converse: for every positive integer $k$ there is a Hadamard matrix of order $4k$.

Constructions cover many orders. Sylvester's construction gives all powers of 2; Paley's constructions give orders $q + 1$ and $2(q + 1)$ for suitable prime powers $q$; and products and many special constructions fill in more. The order 428 was settled in 2005 by Kharaghani and Tayfeh-Rezaie, leaving 668 as the smallest multiple of 4 for which no Hadamard matrix is known.

## Why it matters

Hadamard matrices achieve the maximum determinant among $\pm 1$ matrices of their size (Hadamard's bound). They are used in error-correcting codes, experimental design, signal processing and quantum information, and are closely linked to combinatorial designs.

## What counts as progress

- A Hadamard matrix of order 668, or any other currently open order, given explicitly so that anyone can check $H H^{\mathsf T} = n I$.
- A new infinite family of constructions that covers orders not previously covered.
- Asymptotic results: it is known that for any odd $m$ there is a Hadamard matrix of order $2^t m$ for large enough $t$; reducing the required power of 2 is progress.
- A proof of the conjecture.

## Known approaches

Sylvester and Paley constructions; Williamson matrices and their generalisations; Goethals–Seidel arrays; cyclotomy and difference sets; computer searches using symmetry assumptions and compression; Seberry's asymptotic results.

## Dead ends

- Williamson-type constructions alone cannot reach every order: there are known orders for which no Williamson matrices exist.
- Unrestricted computer search is hopeless at these sizes; successful searches impose strong structure first.
