---
id: acc-circuit-lower-bounds
title: Circuit lower bounds beyond ACC0
field: computer-science
tier: grand
status: progress
summary: Williams proved NEXP has no polynomial-size ACC0 circuits. Can similar lower bounds be pushed to explicit functions in NP, or to stronger classes such as TC0?
tags: [circuit complexity, complexity theory, lower bounds]
added: 2026-11-29
references:
  - Williams (2014): Nonuniform ACC circuit lower bounds | https://doi.org/10.1145/2559903
  - Wikipedia: ACC0 | https://en.wikipedia.org/wiki/ACC0
---
## The problem

$\mathsf{ACC}^0$ is the class of functions computed by constant-depth, polynomial-size circuits with AND, OR, NOT and MOD$_m$ gates. Strong lower bounds have been known since the 1980s for $\mathsf{AC}^0$ and for $\mathsf{AC}^0[p]$ with $p$ prime, but composite moduli such as MOD$_6$ resisted.

In 2011 Ryan Williams proved that $\mathsf{NEXP}$ does not have polynomial-size $\mathsf{ACC}^0$ circuits, by showing that faster-than-brute-force satisfiability algorithms for $\mathsf{ACC}^0$ imply lower bounds. Murray and Williams later strengthened this to nondeterministic quasi-polynomial time. Yet it is still not known whether $\mathsf{ACC}^0$ can compute MAJORITY, or even whether $\mathsf{NEXP}$ has polynomial-size $\mathsf{TC}^0$ circuits (constant-depth threshold circuits).

## Why it matters

Circuit lower bounds are one route towards separating complexity classes such as P and NP. Williams's "algorithms imply lower bounds" connection turned algorithm design into a lower-bound tool and is the main recent advance in the area.

## What counts as progress

- Showing an explicit function (in $\mathsf{NP}$, $\mathsf{P}$ or a smaller class) is not in $\mathsf{ACC}^0$, or that MAJORITY is not in $\mathsf{ACC}^0$.
- Lower bounds for $\mathsf{ACC}^0$ circuits with a layer of threshold gates, or for depth-2 threshold circuits of larger size.
- Faster satisfiability or counting algorithms for richer circuit classes, which by Williams's framework yield new lower bounds.

## Known approaches

The algorithmic method (SAT algorithms plus non-deterministic time hierarchies); polynomial representations of $\mathsf{ACC}^0$ circuits as low-degree symmetric functions; the polynomial method of Razborov and Smolensky for prime moduli.

## Dead ends

The Razborov–Smolensky polynomial method does not extend directly to composite moduli. Proofs that are "natural" in the sense of Razborov and Rudich cannot work against classes that compute pseudorandom functions, which $\mathsf{TC}^0$ is believed to do (for example under standard factoring or Diffie–Hellman assumptions).
