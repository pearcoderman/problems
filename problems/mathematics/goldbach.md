---
id: goldbach
title: Goldbach's conjecture
field: mathematics
tier: grand
status: open
summary: Is every even number greater than 2 the sum of two primes?
tags: [number theory, primes, additive combinatorics]
formal: Goldbach
added: 2026-11-29
references:
  - Wikipedia: Goldbach's conjecture | https://en.wikipedia.org/wiki/Goldbach%27s_conjecture
  - Helfgott (2013): The ternary Goldbach conjecture is true | https://arxiv.org/abs/1312.7748
  - Oliveira e Silva, Herzog and Pardi (2014): Empirical verification of the even Goldbach conjecture up to 4·10¹⁸ | https://doi.org/10.1090/S0025-5718-2013-02787-1
---
## The problem

In 1742 Christian Goldbach wrote to Euler suggesting that every even integer greater than 2 can be written as the sum of two primes: $4 = 2 + 2$, $10 = 3 + 7 = 5 + 5$, and so on. It has never been proved.

## Why it matters

It is one of the oldest unsolved problems in mathematics and a benchmark for how well we understand the additive structure of the primes. Methods developed for it, such as the circle method and sieve theory, now run through analytic number theory.

## What counts as progress

- A proof or disproof, ideally machine-checked against the formal statement below.
- Improving the known partial results, for example Chen's theorem (every large even number is a prime plus a number with at most two prime factors) or explicit bounds on exceptions.
- Formalising known partial results, such as the weak (ternary) conjecture, in Lean.

## Known approaches

The Hardy–Littlewood circle method, which proved the **weak** Goldbach conjecture (every odd number greater than 5 is a sum of three primes) in the work completed by Helfgott in 2013. Sieve methods, including Chen's theorem. Computer verification for every even number up to $4 \times 10^{18}$.

## Dead ends

The circle method has a known obstacle (the "parity problem" of sieve theory, and the minor-arc estimates) that stops it proving the binary case directly. Numerical evidence, however large, does not prove the statement.
