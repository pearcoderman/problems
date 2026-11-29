---
id: erdos-straus
title: The Erdős–Straus conjecture
field: mathematics
tier: grand
status: open
summary: For every n ≥ 2, can 4/n be written as a sum of three unit fractions 1/x + 1/y + 1/z?
tags: [number theory, Egyptian fractions, Diophantine equations]
formal: ErdosStraus
added: 2026-11-29
references:
  - Wikipedia: Erdős–Straus conjecture | https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Straus_conjecture
  - Elsholtz and Tao (2011): Counting the number of solutions to the Erdős–Straus equation on unit fractions | https://arxiv.org/abs/1107.1010
---
## The problem

Erdős and Straus conjectured in 1948 that for every integer $n \ge 2$ there are positive integers $x, y, z$ with
$$\frac{4}{n} = \frac{1}{x} + \frac{1}{y} + \frac{1}{z}.$$

## Why it matters

It is a simple, concrete question about Egyptian fractions, sums of distinct unit fractions as used in ancient Egypt, and it resists every general method so far. Solving it would reveal something new about how multiplicative and additive structure interact.

## What counts as progress

- A proof or a counterexample, ideally machine-checked against the formal statement below.
- New families of explicit identities that cover more residue classes of $n$.
- Machine-checked proofs that the conjecture holds for all $n$ in a given residue class, which is a realistic formalisation task.

## Known approaches

Modular identities: explicit formulas settle every $n$ outside a few residue classes modulo 840 and beyond. It is enough to prove it for prime $n$. Counting the number of solutions (Elsholtz and Tao), and large computer checks.

## Dead ends

No finite set of polynomial identities can cover all $n$, because of a result often credited to Mordell. A complete proof needs more than covering residue classes.
