---
id: twin-primes
title: The twin prime conjecture
field: mathematics
tier: grand
status: progress
summary: Are there infinitely many pairs of primes that differ by 2, like 11 and 13?
tags: [number theory, primes, prime gaps]
formal: TwinPrimes
added: 2026-11-29
references:
  - Zhang (2014): Bounded gaps between primes | https://doi.org/10.4007/annals.2014.179.3.7
  - Maynard (2013): Small gaps between primes | https://arxiv.org/abs/1311.4600
  - Wikipedia: Twin prime | https://en.wikipedia.org/wiki/Twin_prime
---
## The problem

Twin primes are pairs $p, p + 2$ that are both prime: (3, 5), (11, 13), (41, 43). The conjecture says there are infinitely many of them.

## Why it matters

It is the simplest open question about how close together primes can be, and it connects to the wider Hardy–Littlewood conjectures on prime patterns.

## What counts as progress

- A proof or disproof, ideally machine-checked against the formal statement below.
- Lowering the proven bound on gaps that occur infinitely often. Zhang proved in 2013 that some gap below 70 million occurs infinitely often. Maynard, Tao and the Polymath project brought this down to 246, and to 6 if the generalised Elliott–Halberstam conjecture holds.
- Formalising the bounded-gaps results in Lean.

## Known approaches

Sieve methods, the GPY method of Goldston, Pintz and Yıldırım, Zhang's refinement of equidistribution estimates, and Maynard's multidimensional sieve.

## Dead ends

The parity problem means current sieve methods, even with the strongest conjectured inputs, can't reach a gap of 2 on their own. A new idea is needed to cross from 6 to 2.
