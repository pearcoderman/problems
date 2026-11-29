---
id: riemann-hypothesis
title: The Riemann hypothesis
field: mathematics
tier: grand
status: open
summary: Do all the non-trivial zeros of the Riemann zeta function lie on the line with real part 1/2?
tags: [number theory, primes, analysis]
formal: RiemannHypothesis
added: 2026-11-29
references:
  - Clay Mathematics Institute: the Riemann hypothesis | https://www.claymath.org/millennium/riemann-hypothesis/
  - Wikipedia: Riemann hypothesis | https://en.wikipedia.org/wiki/Riemann_hypothesis
---
## The problem

The Riemann zeta function $\zeta(s) = \sum_{n \ge 1} n^{-s}$, extended to the whole complex plane, has "trivial" zeros at the negative even integers. Riemann conjectured in 1859 that every other zero has real part exactly $\tfrac{1}{2}$.

## Why it matters

The zeros control how evenly the prime numbers are spread out. A proof would sharpen the error term in the prime number theorem to about $\sqrt{x}\log x$, and hundreds of published results are stated as "if the Riemann hypothesis is true, then…".

## What counts as progress

- A complete proof or disproof (checked by the community, ideally formalised).
- Improving the known proportion of zeros on the critical line, or the zero-free region.
- Formalising known partial results in a proof assistant such as Lean.

## Known approaches

Analytic bounds on zeros, random matrix models of zero statistics, the function-field analogue (proved by Weil and Deligne), spectral interpretations such as the Hilbert–Pólya idea, and large computer checks of the first trillions of zeros.

## Dead ends

Numerical checks alone can never prove it. Many claimed proofs reduce to an equivalent statement without proving it, so check that an argument does not quietly assume the result.
