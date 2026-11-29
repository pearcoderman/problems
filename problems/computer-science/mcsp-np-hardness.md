---
id: mcsp-np-hardness
title: Is the Minimum Circuit Size Problem NP-complete?
field: computer-science
tier: tractable
status: progress
summary: Given a truth table and a number s, is there a circuit of size at most s that computes it? The problem is in NP; whether it is NP-hard has been open for decades, and variants have recently been shown hard.
tags: [complexity theory, meta-complexity, circuits]
added: 2026-11-29
references:
  - Kabanets and Cai (2000): Circuit minimization problem | https://doi.org/10.1145/335305.335314
  - Ilango (2020): Constant Depth Formula and Partial Function Versions of MCSP are Hard | https://doi.org/10.1109/FOCS46700.2020.00047
  - Hirahara (2022): NP-Hardness of Learning Programs and Partial MCSP | https://doi.org/10.1109/FOCS54457.2022.00095
---
## The problem

The Minimum Circuit Size Problem (MCSP) takes the full truth table of a Boolean function on $n$ variables (a string of length $2^n$) and a number $s$, and asks whether some Boolean circuit with at most $s$ gates computes the function. It is in NP, since a circuit can be guessed and checked against the table. It is not known to be in P, and not known to be NP-complete. Kabanets and Cai showed that NP-hardness under the usual kind of reduction would imply circuit lower bounds that seem out of reach, which helps explain why the question is hard. Recent work proved NP-hardness for restricted or altered versions: for multi-output functions, for constant-depth formulas, and, under randomised reductions, for partial functions where the table has unspecified entries.

## Why it matters

MCSP ties together circuit lower bounds, learning, pseudorandomness and cryptography. Its average-case hardness is closely linked to the existence of one-way functions, so its exact status bears on the foundations of cryptography.

## What counts as progress

- NP-hardness of MCSP for total functions and general circuits under randomised or other non-standard reductions.
- NP-hardness for a new restricted circuit class, such as formulas of unbounded depth, or for a version closer to the original than the partial-function one.
- Stronger evidence against hardness under deterministic many-one reductions, or removal of the obstacles identified by Kabanets and Cai for some reduction type.
- A reduction from a problem believed to lie outside P, such as graph isomorphism or a lattice problem, to MCSP with better parameters than known.

## Known approaches

Reductions from set cover and its variants to circuit minimisation for restricted classes; the use of partial truth tables to embed hard combinatorial problems; links to time-bounded Kolmogorov complexity; hardness of approximation and of the related learning problems.

## Dead ends

Hardness results for DNF minimisation, known since the 1970s, do not extend to general circuits by any known route. A claimed deterministic many-one reduction from SAT has to deal with the Kabanets-Cai consequences: it would prove lower bounds that current techniques cannot reach.
