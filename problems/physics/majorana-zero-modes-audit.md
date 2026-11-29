---
id: majorana-zero-modes-audit
title: An audit of reported Majorana zero modes
field: physics
tier: groundwork
status: open
summary: Several claims of Majorana zero modes in superconducting nanowires were retracted or disputed, and newer topological-qubit claims are debated. Build a neutral, sourced table of every major claim and its status.
tags: [condensed matter, topological quantum computing, reproducibility]
added: 2026-11-29
references:
  - Nature (2021): Retraction Note: Quantized Majorana conductance | https://doi.org/10.1038/s41586-021-03373-x
  - Microsoft Quantum (2023): InAs-Al Hybrid Devices Passing the Topological Gap Protocol | https://arxiv.org/abs/2207.02472
  - Microsoft Azure Quantum (2025): Interferometric single-shot parity measurement in InAs–Al hybrid devices | https://doi.org/10.1038/s41586-024-08445-2
---
## The problem

Majorana zero modes are predicted bound states at the ends of topological superconductors. They could store quantum information robustly and are the basis of Microsoft's approach to quantum computing. Since 2012, many experiments have reported signatures, mainly zero-bias conductance peaks in semiconductor–superconductor nanowires. But such peaks can also come from ordinary (trivial) Andreev bound states and disorder. A 2018 Nature paper claiming quantised conductance was retracted in 2021, and other papers have been corrected or questioned. Microsoft's 2023 "topological gap protocol" paper and 2025 Nature parity-measurement paper drew public criticism, and the Nature paper's editorial note stated that it did not itself show evidence of Majorana zero modes.

## Why it matters

Billions of dollars and the credibility of a field depend on whether these states have been seen. A neutral record helps researchers and readers judge new claims.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table, one row per significant claim:

- Paper, group, year, platform (nanowire, planar junction, atomic chain, vortex in iron-based superconductor, other), link.
- The signature claimed (zero-bias peak, quantised conductance, gap protocol, parity measurement, other).
- Later events: corrections, retractions, editorial notes, published comments and replies, independent replications or failed replications, each linked.
- Current status in neutral words (stands, corrected, retracted, disputed, unreplicated).

Then a short sourced summary of which signatures the literature regards as necessary versus merely consistent with Majorana modes.

## Known approaches

Tunnelling spectroscopy, nonlocal conductance, the topological gap protocol, interferometry, and theoretical work on trivial mimics (for example by Das Sarma, Pan and colleagues) and on data-selection concerns raised by Frolov, Legg and others.

## Dead ends

Taking sides is not the task. Record what each source says, with links, and avoid characterising motives.
