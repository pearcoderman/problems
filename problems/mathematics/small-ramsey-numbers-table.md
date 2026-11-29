---
id: small-ramsey-numbers-table
title: An up-to-date sourced table of small Ramsey number bounds
field: mathematics
tier: groundwork
status: progress
summary: Bounds on small Ramsey numbers keep improving through computer searches, such as R(5,5) ≤ 46 in 2024. Build a sourced table of the current bounds, with every change since the last survey revision linked.
tags: [combinatorics, Ramsey theory, computation]
added: 2026-11-29
references:
  - Radziszowski: Small Ramsey Numbers (dynamic survey DS1) | https://www.combinatorics.org/ojs/index.php/eljc/article/view/DS1
  - Angeltveit and McKay (2024): R(5,5) ≤ 46 | https://arxiv.org/abs/2409.15709
  - Campos, Griffiths, Morris and Sahasrabudhe (2023): An exponential improvement for diagonal Ramsey | https://arxiv.org/abs/2303.09521
---
## The problem

The Ramsey number $R(s,t)$ is the least $n$ such that every red-blue colouring of the edges of the complete graph $K_n$ contains a red $K_s$ or a blue $K_t$. Only a few values are known exactly; for example $R(3,3)=6$ and $R(4,4)=18$, while $R(5,5)$ is only known to lie between 43 and 46 (the upper bound from Angeltveit and McKay in 2024). Radziszowski's dynamic survey is the standard reference, but new bounds appear between its revisions in arXiv preprints and papers, some of them computer-assisted and not yet independently checked.

## Why it matters

Small Ramsey numbers are a classic benchmark for combinatorial search, SAT solving and, increasingly, machine-learning-guided search. A trustworthy, current table tells researchers which bounds are worth attacking and which claims still need verification.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table covering at least the two-colour classical numbers $R(s,t)$ for $s,t \le 10$, and multicolour numbers such as $R(3,3,3,3)$:

- Parameters, lower bound, upper bound.
- For each bound: the paper (arXiv or DOI), year, and method (explicit construction, SAT, flag algebras, other).
- Whether the bound appears in the latest revision of the survey (state which revision), or is newer.
- Whether a newer computer-assisted bound has been independently verified, with a link to the verification or data.

Each entry must link to its primary source.

## Known approaches

Searching arXiv and journals since the latest survey revision, checking construction files (for example published graphs that give lower bounds), and reading the papers' verification sections.

## Dead ends

Asymptotic results like the 2023 exponential improvement for diagonal Ramsey numbers do not change small-number bounds; keep the two separate. Bounds quoted on secondary websites are often out of date.
