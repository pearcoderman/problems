---
id: matrix-multiplication-exponent
title: The exponent of matrix multiplication
field: computer-science
tier: tractable
status: progress
summary: Can two n×n matrices be multiplied in about n² operations, that is, is ω = 2?
tags: [algorithms, algebraic complexity]
added: 2026-11-29
references:
  - Wikipedia: Computational complexity of matrix multiplication | https://en.wikipedia.org/wiki/Computational_complexity_of_matrix_multiplication
  - Alman and Vassilevska Williams (2021): A refined laser method and faster matrix multiplication | https://arxiv.org/abs/2010.05846
---
## The problem

The schoolbook method takes about $n^3$ steps. Strassen showed in 1969 that you can do better, and the best known exponent $\omega$ has crept down to about 2.37. Nobody knows whether it reaches 2.

## Why it matters

Matrix multiplication sits under graph algorithms, scientific computing and machine learning. Its exponent also governs the complexity of many other problems.

## What counts as progress

- Any proven improvement to the upper bound on $\omega$ (or its rectangular cousins).
- New lower bounds for restricted models.
- Small exact algorithms (for example 4×4 or 5×5 cases) using fewer multiplications, verified by computer.

## Known approaches

Tensor rank and the laser method, group-theoretic approaches, and computer search for small decompositions, including search guided by machine learning.

## Dead ends

Known results show the laser method applied to the usual tensors can't reach $\omega = 2$ by itself.
