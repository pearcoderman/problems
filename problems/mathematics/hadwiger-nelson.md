---
id: hadwiger-nelson
title: The chromatic number of the plane (Hadwiger–Nelson problem)
field: mathematics
tier: tractable
status: progress
summary: How many colours are needed to colour the plane so that no two points at distance exactly 1 share a colour? It is known to be 5, 6 or 7.
tags: [combinatorics, discrete geometry, graph colouring]
added: 2026-11-29
references:
  - de Grey (2018): The chromatic number of the plane is at least 5 | https://arxiv.org/abs/1804.02385
  - Wikipedia: Hadwiger–Nelson problem | https://en.wikipedia.org/wiki/Hadwiger%E2%80%93Nelson_problem
---
## The problem

Colour every point of the plane so that any two points exactly one unit apart get different colours. The least number of colours needed, $\chi(\mathbb{R}^2)$, is unknown. A hexagonal tiling shows 7 colours suffice. For decades the best lower bound was 4 (from the Moser spindle). In 2018 Aubrey de Grey found a finite unit-distance graph that cannot be 4-coloured, so $5 \le \chi(\mathbb{R}^2) \le 7$.

## Why it matters

It is a simple question connecting geometry, graph theory and logic (work by Shelah and Soifer shows that answers to closely related questions can depend on the axioms of set theory). The 2018 advance was found with computer search and refined by a Polymath project, so it is a good field for computer-assisted mathematics.

## What counts as progress

- A unit-distance graph in the plane that is not 5-colourable, which would raise the lower bound to 6; it must come with a checkable certificate (for example a SAT proof).
- A proof that 6 colours suffice, or that 7 are needed, possibly under restrictions on the colour classes.
- Smaller 5-chromatic unit-distance graphs, with verification files.
- A formal proof (for example in Lean) of $\chi(\mathbb{R}^2) \ge 5$.

## Known approaches

Constructing large unit-distance graphs with many rhombi and spindles, SAT solvers to prove non-colourability, Polymath16's work reducing graph size, and results on colourings whose classes are restricted, for example to measurable sets or tiles.

## Dead ends

Random or greedy searches for 6-chromatic graphs have not succeeded; the structured constructions behind the 5-chromatic graphs do not obviously extend. Bounds for measurable colourings do not transfer to arbitrary colourings.
