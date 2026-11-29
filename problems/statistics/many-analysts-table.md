---
id: many-analysts-table
title: How much do results depend on the analyst?
field: statistics
tier: groundwork
status: open
summary: In many-analysts studies, independent teams answer the same question with the same data and often disagree. Build a sourced table of every such study and how widely the answers varied.
tags: [meta-science, researcher degrees of freedom, garden of forking paths, reproducibility]
added: 2026-11-29
references:
  - Silberzahn et al. (2018): Many analysts, one data set: making transparent how variations in analytic choices affect results | https://doi.org/10.1177/2515245917747646
  - Botvinik-Nezer et al. (2020): Variability in the analysis of a single neuroimaging dataset by many teams | https://doi.org/10.1038/s41586-020-2314-9
  - Breznau et al. (2022): Observing many researchers using the same data and hypothesis reveals a hidden universe of uncertainty | https://doi.org/10.1073/pnas.2203150119
---
## The problem

Every analysis involves choices: which observations to exclude, which controls to include, which model to fit. Gelman and Loken called the space of possible choices the "garden of forking paths". Many-analysts studies measure its consequences directly by giving the same data and question to many independent teams.

The results have been striking. In Silberzahn and colleagues' study of football referees and players' skin tone, 29 teams produced estimates that ranged from no effect to a sizeable one. Similar projects in neuroimaging, sociology, economics, ecology and finance found wide spreads. But the studies differ in design, number of teams, how the question was worded and how dispersion was summarised, so there is no overall picture of how large analyst-driven variation typically is.

## Why it matters

If the analyst matters as much as sampling error, standard errors understate real uncertainty, and single published analyses should be read with that in mind.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per many-analysts study and these columns:

- Citation (author, year, title, DOI) and field.
- Research question, dataset, and whether the data were observational or experimental.
- Number of teams that submitted, and how teams were recruited.
- Outcome measure and how results were summarised (range, interquartile range, share reaching the same qualitative conclusion, variance relative to the typical standard error), each with the table or figure it comes from.
- Whether peer review between teams or a later convergence round changed the spread.
- Main sources of disagreement the authors identified.

Include multiverse or specification-curve analyses only in a separate, clearly labelled section, since one team running many specifications is a different design.

## Known approaches

Start from the three studies above and their citing papers; search for "many analysts", "crowdsourced analysis" and "multi-analyst".

## Dead ends

- Comparing ranges across studies with very different numbers of teams without noting it.
- Summarising each study only by its most dramatic finding.
