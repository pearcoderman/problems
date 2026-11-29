---
id: one-way-functions
title: Do one-way functions exist?
field: computer-science
tier: grand
status: open
summary: A one-way function is easy to compute and hard to invert on average. Almost all of cryptography needs one, and none has been proved to exist; a proof would also show P ≠ NP.
tags: [cryptography, complexity theory, average-case complexity]
added: 2026-11-29
references:
  - Impagliazzo (1995): A personal view of average-case complexity | https://doi.org/10.1109/SCT.1995.514853
  - Liu and Pass (2020): On One-way Functions and Kolmogorov Complexity | https://arxiv.org/abs/2009.11514
  - Wikipedia: One-way function | https://en.wikipedia.org/wiki/One-way_function
---
## The problem

A function $f$ is one-way if it can be computed in polynomial time, but every efficient (probabilistic polynomial-time) algorithm, given $f(x)$ for a random $x$, finds a preimage only with negligible probability. Do such functions exist? Their existence is equivalent to that of pseudorandom generators, private-key encryption and digital signatures. It implies P ≠ NP, but the reverse is not known: NP could be hard in the worst case and still easy on average. Impagliazzo described the possibilities as five "worlds", and we do not know which one we live in.

## Why it matters

Practical cryptography rests on candidates such as factoring, discrete logarithms and lattice problems, each an unproved assumption. A proof that one-way functions exist, or a single natural problem whose hardness is equivalent to their existence, would put the field on firmer ground.

## What counts as progress

- Basing one-way functions on worst-case hardness of some class of problems, or showing a barrier to doing so with a stated class of reductions.
- New characterisations: Liu and Pass showed that one-way functions exist if and only if a time-bounded version of Kolmogorov complexity is hard on average. Extending such equivalences to more standard problems counts.
- Ruling out one of Impagliazzo's worlds, for example showing that average-case hardness of NP gives one-way functions.
- Unconditional one-way functions against restricted adversaries (bounded depth, bounded space) stronger than those now known.

## Known approaches

Candidate constructions from number theory, lattices, codes and local functions; worst-case to average-case reductions for lattice problems; meta-complexity (the hardness of computing circuit size or Kolmogorov complexity); black-box separations that show which implications cannot be proved by standard techniques.

## Dead ends

A function that is hard to invert in the worst case is not one-way; the definition is about random inputs. Proving that a function is one-way would prove P ≠ NP, so any claimed proof must get past the known barriers to that. Encoding an NP-complete problem as a function does not give average-case hardness.
