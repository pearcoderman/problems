---
id: collatz
title: The Collatz conjecture
field: mathematics
tier: grand
status: progress
summary: Halve even numbers and send odd n to 3n + 1. Does every starting number eventually reach 1?
tags: [number theory, dynamical systems, iteration]
formal: Collatz
added: 2026-11-29
references:
  - Tao (2019): Almost all orbits of the Collatz map attain almost bounded values | https://arxiv.org/abs/1909.03562
  - Lagarias (2003): The 3x+1 problem, an annotated bibliography | https://arxiv.org/abs/math/0309224
  - Wikipedia: Collatz conjecture | https://en.wikipedia.org/wiki/Collatz_conjecture
---
## The problem

Start with any positive integer. If it is even, halve it; if it is odd, multiply by 3 and add 1. Repeat. The Collatz conjecture says you always reach 1. For example, 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1.

## Why it matters

It is the classic example of a rule simple enough for a child that defeats modern mathematics. Erdős said mathematics may not be ready for such problems. Progress here tests our tools for iterated maps that mix multiplication and division.

## What counts as progress

- A proof, or a counterexample (a number that cycles or grows forever), ideally machine-checked against the formal statement below.
- Strengthening "almost all" results such as Tao's 2019 theorem that almost all orbits reach almost bounded values.
- Formalising known partial results in Lean, such as the absence of short non-trivial cycles.

## Known approaches

Probabilistic heuristics, density and "almost all" results (Terras, Tao), bounds ruling out cycles of given lengths, computer verification for very large ranges, and reformulations through 2-adic dynamics.

## Dead ends

Computer checks can never prove it. Many claimed proofs quietly assume the sequence can't grow forever, which is part of what has to be proved.
