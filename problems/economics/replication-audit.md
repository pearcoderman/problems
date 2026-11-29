---
id: replication-audit
title: Which famous economics results reproduce?
field: economics
tier: groundwork
status: open
summary: Compile a sourced audit of widely cited economics papers: whether their code and data reproduce the published numbers, and whether independent replications found the same result.
tags: [replication, meta-science, methods, reproducibility]
added: 2026-11-29
references:
  - Camerer et al. (2016): Evaluating replicability of laboratory experiments in economics | https://doi.org/10.1126/science.aaf0918
  - Chang and Li (2015): Is economics research replicable? Sixty published papers from thirteen journals say "usually not" | https://doi.org/10.17016/FEDS.2015.083
---
## The problem

Economics has had fewer large replication projects than psychology, but those done so far show mixed results. Camerer and colleagues repeated 18 laboratory experiments from two leading journals and found a significant effect in the same direction in 11 of them. Chang and Li tried to reproduce published economics papers from the authors' own files and succeeded for only part of them, especially without the authors' help. Results famous enough to appear in textbooks and policy debates have sometimes been overturned by coding errors or re-analysis.

Two different questions get mixed up: computational reproducibility (do the same data and code give the same numbers?) and replicability (does a new sample or setting give the same result?).

## Why it matters

Policy decisions and teaching rely on these results. A clear, open record of which findings have held up helps everyone weigh them.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per paper and these columns:

- Citation (author, year, title, DOI) and why it is included (citation count, textbook use, policy use), with a source.
- Whether replication files are public, and where.
- Each reproduction or replication attempt: who, when, link, and the type (same code and data, re-coded, new data).
- Original key estimate and the attempt's estimate, copied exactly with table or page numbers.
- A plain verdict (reproduced, partly, not reproduced, untested) using a stated rule.

The selection method and verdict rule must be written up front, and every number must trace to a primary source.

## Known approaches

Large replication projects and replication journals; the American Economic Association's data editor reports; replication sections of journals; Institute for Replication reports; published comments and replies.

## Dead ends

- Verdicts based on blog posts or news coverage rather than the replication papers.
- Running new analyses inside the audit: link to published attempts; new reproductions belong in a separate, documented attempt.
