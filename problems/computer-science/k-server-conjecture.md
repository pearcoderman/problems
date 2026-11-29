---
id: k-server-conjecture
title: The k-server conjecture
field: computer-science
tier: tractable
status: progress
summary: Move k servers to requests arriving one at a time in a metric space, without knowing the future. Is there a deterministic method never worse than k times the best possible? The proved bound is 2k − 1.
tags: [online algorithms, competitive analysis, metric spaces]
added: 2026-11-29
references:
  - Koutsoupias and Papadimitriou (1995): On the k-server conjecture | https://doi.org/10.1145/210118.210128
  - Bubeck, Coester and Rabani (2022): The Randomized k-Server Conjecture is False! | https://arxiv.org/abs/2211.05753
  - Wikipedia: k-server problem | https://en.wikipedia.org/wiki/K-server_problem
---
## The problem

There are $k$ servers at points of a metric space. Requests arrive one by one at points of the space, and each must be served by moving a server there before the next request is known. The cost is the total distance moved. An online algorithm is $c$-competitive if its cost is at most $c$ times the optimal offline cost, plus a constant, on every request sequence. Manasse, McGeoch and Sleator conjectured in 1988 that a deterministic $k$-competitive algorithm exists for every metric space. No deterministic algorithm can do better than $k$. Koutsoupias and Papadimitriou proved that the work function algorithm is $(2k-1)$-competitive, and that remains the best general bound. The conjecture is proved for special cases, including $k = 2$, the line, trees and spaces with $k + 2$ points.

For randomised algorithms the matching conjecture, a ratio of $O(\log k)$ on every metric space, was refuted in 2022: some spaces force $\Omega(\log^2 k)$. What the right randomised ratio is, and whether some power of $\log k$ is enough on every space, is open.

## Why it matters

The problem is the central model of online computation and includes paging as a special case. Techniques invented for it, such as work functions and online mirror descent, are used across the study of decisions under uncertainty.

## What counts as progress

- A deterministic competitive ratio below $2k - 1$ on general metric spaces, or a proof that the work function algorithm is $k$-competitive on a new class of spaces.
- A proof of the deterministic conjecture for $k = 3$ on all metric spaces.
- Randomised upper bounds that depend only on $k$, or lower bounds beyond $\Omega(\log^2 k)$.
- A machine-checked proof of one of the known special cases.

## Known approaches

The work function algorithm and potential-function arguments; the double coverage algorithm on lines and trees; embeddings into hierarchically separated trees; online mirror descent with entropic regularisation; computer search for potential functions on small cases.

## Dead ends

The greedy rule (send the nearest server) is not competitive at all: two points requested alternately defeat it. Results for the uniform metric (paging) do not transfer, because that case hides the geometry that makes the problem hard.
