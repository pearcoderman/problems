---
id: planted-clique-hardness
title: The planted clique conjecture
field: computer-science
tier: grand
status: open
summary: Find a hidden clique of size k in a random graph on n vertices. Efficient algorithms work once k is about √n; is it truly hard for smaller k?
tags: [average-case complexity, random graphs, statistical inference]
added: 2026-11-29
references:
  - Wikipedia: Planted clique | https://en.wikipedia.org/wiki/Planted_clique
  - Barak et al. (2016): A nearly tight sum-of-squares lower bound for the planted clique problem | https://arxiv.org/abs/1604.03084
---
## The problem

Take a random graph $G(n, 1/2)$ and add a clique on $k$ randomly chosen vertices. A random graph's largest clique has size about $2\log_2 n$, so for $k$ somewhat larger than this the planted clique is the unique largest and can be found by brute force in quasi-polynomial time $n^{O(\log n)}$. Polynomial-time algorithms, using spectral methods, find it once $k = \Omega(\sqrt{n})$.

The planted clique conjecture states that no polynomial-time algorithm succeeds (or even distinguishes the planted graph from a purely random one) when $k = n^{1/2 - \varepsilon}$ for any fixed $\varepsilon > 0$.

## Why it matters

The conjecture is a standard starting point for average-case hardness. It has been used to argue that sparse PCA, community detection, testing $k$-wise independence and other statistical problems have computational-statistical gaps: information is present but cannot be extracted efficiently. It also underlies some cryptographic proposals.

## What counts as progress

- A polynomial-time algorithm for $k = n^{1/2-\varepsilon}$ (which would refute the conjecture).
- Lower bounds in broader models of computation than those already covered.
- Reductions showing planted clique is equivalent to, or follows from, other well-studied hardness assumptions.
- Tight reductions from planted clique to new statistical problems.

## Known approaches

Spectral algorithms and their refinements; semidefinite programming. Lower bounds are known for restricted models: sum-of-squares hierarchies (Barak et al., 2016, nearly tight), statistical query algorithms, low-degree polynomial tests and Markov chain methods.

## Dead ends

Sum-of-squares relaxations of degree $o(\log n)$, low-degree polynomial tests and statistical query algorithms all provably fail below roughly $\sqrt{n}$, so a new algorithm must lie outside these frameworks.
