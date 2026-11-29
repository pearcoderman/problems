---
id: reporting-errors-table
title: How common are reporting errors in published statistics?
field: statistics
tier: groundwork
status: open
summary: Automated checks find that many papers report test statistics, degrees of freedom and p-values that don't agree. Build a sourced table of every large study measuring such errors, by field and method.
tags: [meta-science, reproducibility, statcheck, research integrity]
added: 2026-11-29
references:
  - Nuijten et al. (2016): The prevalence of statistical reporting errors in psychology (1985–2013) | https://doi.org/10.3758/s13428-015-0664-2
  - Bakker and Wicherts (2011): The (mis)reporting of statistical results in psychology journals | https://doi.org/10.3758/s13428-011-0089-5
  - Brown and Heathers (2017): The GRIM test: a simple technique detects numerous anomalies in the reporting of results in psychology | https://doi.org/10.1177/1948550616673876
---
## The problem

A reported result like "t(28) = 2.20, p = .04" can be checked for internal consistency: the p-value should follow from the statistic and its degrees of freedom. Tools such as statcheck do this automatically. Nuijten and colleagues applied it to a large sample of psychology papers and reported that about half contained at least one inconsistency, and a smaller share contained one that could change a conclusion about significance. Other tests check whether reported means are possible given the sample size (GRIM) or whether standard deviations are possible (SPRITE).

Studies of this kind now exist for several fields and periods, but they use different tools, sampling frames and definitions of an error, so it is unclear how error rates compare across fields or have changed over time.

## Why it matters

Reporting errors are a cheap, objective signal of quality control. Knowing where they cluster helps journals decide whether automated checks are worth requiring.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per study and these columns:

- Citation (author, year, title, DOI).
- Field, journals and years covered, and number of papers and results checked.
- Tool or test used (statcheck, GRIM, SPRITE, manual recomputation) and its known false-positive behaviour.
- Error definitions used (any inconsistency, "gross" or decision-changing inconsistency).
- Headline rates exactly as reported, per paper and per result, with the table or page cited.
- Whether errors were biased in one direction (for example, towards significance).

Note studies that checked a tool's accuracy against manual coding as a separate column.

## Known approaches

Start from the three papers above, the statcheck validation literature, and journal reports after statcheck was introduced into peer review.

## Dead ends

- Comparing per-paper rates across studies that checked very different numbers of results per paper.
- Treating every flagged inconsistency as an error without checking for one-sided tests or corrections.
