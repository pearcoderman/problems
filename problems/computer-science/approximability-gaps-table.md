---
id: approximability-gaps-table
title: A sourced table of approximation gaps for classic NP-hard problems
field: computer-science
tier: groundwork
status: open
summary: For many NP-hard optimisation problems the best known approximation ratio and the best proved hardness bound do not meet. Build a sourced, current table of both, with the assumption behind each bound.
tags: [approximation algorithms, hardness of approximation, complexity theory]
added: 2026-11-29
references:
  - Håstad (2001): Some optimal inapproximability results | https://doi.org/10.1145/502090.502098
  - Khot, Kindler, Mossel and O'Donnell (2007): Optimal Inapproximability Results for MAX-CUT and Other 2-Variable CSPs? | https://doi.org/10.1137/S0097539705447372
  - Wikipedia: Hardness of approximation | https://en.wikipedia.org/wiki/Hardness_of_approximation
---
## The problem

For an NP-hard optimisation problem one asks how close to the optimum a polynomial-time algorithm can be guaranteed to get. For some problems the answer is known exactly: Håstad showed that Max-3SAT cannot be approximated better than 7/8 unless P = NP, and a simple algorithm achieves 7/8. For many others there is a gap between the best algorithm and the best hardness proof, and the hardness often holds only under an extra assumption such as the Unique Games Conjecture. The older online compendia of these results are no longer maintained, and the current state is spread over conference papers.

## Why it matters

The gaps are a map of where algorithm design and complexity theory still have work to do. A current table saves researchers from citing superseded bounds and shows which problems are closest to being settled.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table of at least 30 well-known problems (for example Vertex Cover, Max-Cut, Sparsest Cut, Set Cover, Steiner Tree, metric and asymmetric TSP, Max-2SAT, graph colouring, Densest k-Subgraph, bin packing, scheduling problems), each with:

- The best known polynomial-time approximation ratio, with paper, year and whether the algorithm is randomised.
- The best hardness bound under P ≠ NP, with paper and year.
- The best hardness bound under stronger assumptions (Unique Games Conjecture, Exponential Time Hypothesis, others), each labelled with its assumption.
- Whether the gap is closed, closed under an assumption, or open.

Each bound must link to the paper that proves it (DOI or arXiv), and the exact problem variant must be stated.

## Known approaches

Start from textbooks and surveys on approximation algorithms, then search forwards from each cited result for improvements; check recent STOC, FOCS and SODA proceedings; ask whether each bound applies to the weighted, unweighted or bounded-degree variant.

## Dead ends

Mixing bounds for different variants of a problem (for example graphs of bounded degree against general graphs) makes a gap look smaller or larger than it is. A bound that holds under the Unique Games Conjecture is not an unconditional result and must not be listed as one.
