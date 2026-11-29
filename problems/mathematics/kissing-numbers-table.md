---
id: kissing-numbers-table
title: An up-to-date sourced table of kissing number bounds
field: mathematics
tier: groundwork
status: progress
summary: The kissing number, the most equal spheres that can touch one sphere, is known exactly only in dimensions 1, 2, 3, 4, 8 and 24. Build a sourced table of the current lower and upper bounds in each dimension.
tags: [geometry, sphere packing, computation]
added: 2026-11-29
references:
  - Musin (2008): The kissing number in four dimensions | https://arxiv.org/abs/math/0309430
  - Ganzhinov (2022): Highly symmetric lines | https://arxiv.org/abs/2207.08266
  - Wikipedia: Kissing number | https://en.wikipedia.org/wiki/Kissing_number
---
## The problem

The kissing number $\tau_d$ is the largest number of non-overlapping unit spheres in $d$-dimensional space that can all touch one central unit sphere. The exact values known are $\tau_1 = 2$, $\tau_2 = 6$, $\tau_3 = 12$, $\tau_4 = 24$, $\tau_8 = 240$ and $\tau_{24} = 196560$. In every other dimension there is a gap between the best construction and the best proved upper bound; in dimension 5 the value lies between 40 and 44. Lower bounds improve through new constructions, some found by computer search, and upper bounds through linear and semidefinite programming. The improvements appear in separate papers, and tables on the web disagree or lag behind.

## Why it matters

Kissing configurations are tied to error-correcting codes, lattices and spherical designs. The table is a common benchmark for optimisation methods and for computer-assisted discovery, so claims of new records need a reliable baseline.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table for dimensions 1 to 32, and further where bounds are published, giving:

- The best lower bound, with the paper (arXiv or DOI), year, and the type of construction (lattice, non-lattice, computer search).
- The best upper bound, with the paper, year and method (Delsarte linear programming, semidefinite programming, other).
- Whether the configuration that gives the lower bound is published as coordinates that can be checked, with a link.
- Whether the bound has been independently verified, for example by exact arithmetic or a proof assistant.

Each entry must link to its primary source. A script that checks the published coordinates for each lower bound (all pairwise distances at least the required minimum) would be a strong addition.

## Known approaches

Start from the tables in Conway and Sloane's book and the Wikipedia page, then search arXiv for each dimension; check the upper-bound papers of Bachoc and Vallentin, of Mittelmann and Vallentin and later work; record separately the best lattice kissing numbers, which are a different sequence.

## Dead ends

Lattice kissing numbers and general kissing numbers are often mixed up; a lattice record is a lower bound for the general problem, but not the reverse. Upper bounds from floating-point optimisation need rigorous rounding before they count as proved; note which ones have it.
