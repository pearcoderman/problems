---
id: erdos-hajnal-conjecture
title: The Erdős–Hajnal conjecture
field: mathematics
tier: grand
status: progress
summary: For every graph H, do graphs that avoid H as an induced subgraph always contain a clique or independent set of polynomial size, n^c for some c > 0 depending on H? Known only for some H.
tags: [combinatorics, graph theory, Ramsey theory]
added: 2026-11-29
references:
  - Wikipedia: Erdős–Hajnal conjecture | https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Hajnal_conjecture
  - Chudnovsky (2014): The Erdős–Hajnal conjecture—a survey | https://doi.org/10.1002/jgt.21730
---
## The problem

A graph is $H$-free if no set of its vertices induces a copy of $H$. Ramsey theory shows that every graph on $n$ vertices has a clique or an independent set of size about $\tfrac12 \log_2 n$, and random graphs show this is close to best possible. Erdős and Hajnal (1989) conjectured that forbidding any fixed induced subgraph changes this dramatically: for every graph $H$ there is a constant $c(H) > 0$ such that every $H$-free graph on $n$ vertices contains a clique or an independent set of size at least $n^{c(H)}$.

Erdős and Hajnal proved the weaker bound $e^{c\sqrt{\log n}}$. The conjecture is known for all graphs $H$ on at most four vertices, for the "bull" (Chudnovsky and Safra), for the five-cycle $C_5$, and for the path on five vertices $P_5$, these last two through work of Chudnovsky, Scott, Seymour, Spirkl and Nguyen. It is closed under a substitution operation (Alon, Pach and Solymosi), so these cases generate more. Open cases include the path $P_6$ on six vertices.

## Why it matters

It asks whether the extreme behaviour of random graphs is the only way to avoid large homogeneous sets, which is a central structural question in graph theory. It has led to new methods for understanding $H$-free graphs and links to problems in geometry and model theory.

## What counts as progress

- A proof of the conjecture for a new graph $H$ not obtainable from known cases by substitution, such as $P_6$.
- Improving the general lower bound beyond $e^{c\sqrt{\log n}}$; recent work has improved it to $e^{c\sqrt{\log n \log\log n}}$.
- Proofs of the "strong" or tournament versions for new cases, stated clearly as such.

## Known approaches

Substitution closure; the strong Erdős–Hajnal property via dense pairs; regularity-type and density increment arguments; iterated sparse/dense decompositions developed by Scott, Seymour and coauthors; results for graphs of bounded VC dimension.

## Dead ends

- Results for restricted host classes (for example graphs of bounded degree or bounded VC dimension) are useful but are not the conjecture; say which class a result covers.
- Bounds of the form $n^{c}$ where $c$ depends on $n$ do not count.
