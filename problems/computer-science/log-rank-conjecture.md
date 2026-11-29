---
id: log-rank-conjecture
title: The log-rank conjecture
field: computer-science
tier: grand
status: progress
summary: Is the deterministic communication complexity of a Boolean function bounded by a polynomial in the logarithm of the rank of its matrix?
tags: [communication complexity, complexity theory, linear algebra]
added: 2026-11-29
references:
  - Wikipedia: Log-rank conjecture | https://en.wikipedia.org/wiki/Log-rank_conjecture
  - Lovett (2014): Communication is bounded by root of rank | https://arxiv.org/abs/1306.1877
  - Lovász and Saks (1988): Lattices, Möbius functions and communications complexity | https://doi.org/10.1109/SFCS.1988.21924
---
## The problem

Alice holds $x$, Bob holds $y$, and they want to compute $f(x, y) \in \{0, 1\}$ while exchanging as few bits as possible. Write $f$ as a 0/1 matrix $M_f$ and let $D(f)$ be the deterministic communication complexity. A simple argument gives $D(f) \ge \log_2 \operatorname{rank}(M_f)$. Lovász and Saks conjectured in 1988 that this is tight up to a polynomial:

$$D(f) \le (\log \operatorname{rank}(M_f))^{O(1)}.$$

The best known upper bound is far weaker: Lovett (2014) proved $D(f) = O(\sqrt{\operatorname{rank}} \log \operatorname{rank})$, and later work removed the log factor. The best known separations show the exponent in the conjecture must be at least about 2.

## Why it matters

The conjecture is one of the central open problems in communication complexity, which supplies lower bounds for data structures, streaming, circuits and proof systems. It is equivalent to natural questions in combinatorics, such as how large a monochromatic rectangle a low-rank Boolean matrix must contain, and has links to additive combinatorics and graph colouring.

## What counts as progress

- Any upper bound of the form $D(f) \le \operatorname{rank}^{c}$ with $c < 1/2$, or bounds polylogarithmic in rank for natural subclasses (for example XOR functions, AND functions).
- Larger lower-bound separations between $D(f)$ and $\log \operatorname{rank}$.
- Machine-checked formalisations of the known bounds.

## Known approaches

Discrepancy and the existence of large monochromatic rectangles; Fourier analysis for XOR functions $f(x \oplus y)$; approximate rank and query-to-communication lifting theorems; additive combinatorics.

## Dead ends

Rank-based arguments alone appear stuck near $\sqrt{\operatorname{rank}}$. Separations built by lifting show that some natural strengthenings of the conjecture (for example to randomised communication versus approximate rank, in certain forms) are false, so an attempt should check which version it addresses.
