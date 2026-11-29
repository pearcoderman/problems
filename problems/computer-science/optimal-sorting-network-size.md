---
id: optimal-sorting-network-size
title: Optimal sizes of sorting networks for 13 or more inputs
field: computer-science
tier: tractable
status: progress
summary: The fewest comparators needed to sort n inputs with a fixed network is known only for n ≤ 12. Close the gap between known bounds for n = 13 and beyond.
tags: [sorting networks, combinatorial search, SAT solving]
added: 2026-11-29
references:
  - Wikipedia: Sorting network | https://en.wikipedia.org/wiki/Sorting_network
  - Codish et al. (2014): Sorting nine inputs requires twenty-five comparisons | https://arxiv.org/abs/1405.5754
  - Harder (2020): An answer to the Bose–Nelson sorting problem for 11 and 12 channels | https://arxiv.org/abs/2012.04400
---
## The problem

A sorting network is a fixed sequence of compare-and-swap operations on $n$ wires that sorts every input. Its size is the number of comparators. Knuth's *The Art of Computer Programming* lists the best known networks. Optimal size is proved for $n \le 10$ by computer search (Codish and colleagues settled $n = 9, 10$ in 2014) and for $n = 11, 12$ by Harder (2020). For $n = 13$ and above, upper bounds from the best known networks are well above the proven lower bounds.

Optimal depth (number of parallel layers) is known for somewhat larger $n$, using SAT solvers.

## Why it matters

Sorting networks are used in hardware, GPU and SIMD sorting, and oblivious algorithms for secure computation, where the sequence of comparisons must not depend on data. Small optimal networks are building blocks for larger ones. The problem is also a benchmark for exhaustive search and SAT techniques, and recent work applied machine learning to search for small sorting routines.

## What counts as progress

- A smaller network for any $n \ge 13$ than the best known, with a checkable proof that it sorts (by the 0-1 principle, testing all $2^n$ binary inputs suffices).
- A proven higher lower bound for any $n \ge 13$, with a certificate that can be independently checked (for example a verified SAT proof).
- Formally verified proofs of the existing optimality results.

## Known approaches

The 0-1 principle; symmetry reduction and subsumption of comparator prefixes (generate-and-prune); SAT encodings with proof logging; evolutionary and reinforcement-learning search for upper bounds.

## Dead ends

Naive exhaustive search over comparator sequences is hopeless beyond small $n$ without strong symmetry breaking. Optimal-depth results do not directly give optimal-size results, since the two objectives conflict.
