---
id: legendre
title: Legendre's conjecture
field: mathematics
tier: grand
status: open
summary: Is there always a prime between two consecutive perfect squares n² and (n + 1)²?
tags: [number theory, primes, prime gaps]
formal: Legendre
added: 2026-11-29
references:
  - Wikipedia: Legendre's conjecture | https://en.wikipedia.org/wiki/Legendre%27s_conjecture
---
## The problem

Legendre conjectured that for every positive integer $n$ there is a prime $p$ with $n^2 < p < (n+1)^2$. For example, 5 and 7 lie between 4 and 9.

## Why it matters

It is one of Landau's four problems from 1912, all still open. It would follow from strong enough bounds on gaps between consecutive primes, so it measures how well we understand prime gaps.

## What counts as progress

- A proof or disproof, ideally machine-checked against the formal statement below.
- Better unconditional bounds on prime gaps. The best known results guarantee primes in intervals $[x, x + x^{0.525}]$ for large $x$, but Legendre needs gaps of order $\sqrt{x}$.
- Formalising known prime-gap results, such as Bertrand's postulate variants, in Lean.

## Known approaches

Zero-density estimates for the Riemann zeta function, sieve methods for primes in short intervals, and verification by computer. Even the Riemann hypothesis would only give gaps of order $\sqrt{x}\log x$, which is just short of what's needed.

## Dead ends

Assuming the Riemann hypothesis isn't enough on its own, so arguments that only use RH-strength bounds can't settle it.
