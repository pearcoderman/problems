---
id: p-versus-np
title: P versus NP
field: computer-science
tier: grand
status: open
summary: If a solution can be checked quickly, can it always be found quickly?
tags: [complexity theory, algorithms]
added: 2026-11-29
references:
  - Clay Mathematics Institute: P vs NP | https://www.claymath.org/millennium/p-vs-np/
  - Aaronson (2016): P =? NP, a survey | https://www.scottaaronson.com/papers/pnp.pdf
---
## The problem

P is the class of problems solvable in polynomial time; NP is the class whose solutions can be verified in polynomial time. Is P equal to NP?

## Why it matters

Most of modern cryptography assumes P ≠ NP. If P = NP with a practical algorithm, scheduling, protein design and proof search would change overnight; if P ≠ NP, we finally understand why some problems are hard.

## What counts as progress

- New circuit lower bounds for explicit functions.
- New barrier results explaining why a technique can't work.
- Clear, checked expositions that make the known barriers easier to learn.

## Known approaches

Circuit complexity, proof complexity, algebraic methods (including geometric complexity theory), and fine-grained complexity.

## Dead ends

Three known barriers rule out whole families of proofs: relativisation, natural proofs and algebrisation. A proposed proof should explain how it avoids all three.
