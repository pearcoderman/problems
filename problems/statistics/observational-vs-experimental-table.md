---
id: observational-vs-experimental-table
title: Table of studies that check observational methods against experiments
field: statistics
tier: groundwork
status: open
summary: Within-study comparisons test whether observational methods can recover the answer of a randomised experiment on the same question. Compile them in one sourced table with how close each method came.
tags: [causal inference, observational studies, randomised trials, benchmarking, meta-science]
added: 2026-11-29
references:
  - Dehejia and Wahba (1999): Causal Effects in Nonexperimental Studies: Reevaluating the Evaluation of Training Programs | https://doi.org/10.1080/01621459.1999.10473858
  - Cook, Shadish and Wong (2008): Three conditions under which experiments and observational studies produce comparable causal estimates: New findings from within-study comparisons | https://doi.org/10.1002/pam.20375
  - Anglemyer, Horvath and Bero (2014): Healthcare outcomes assessed with observational study designs compared with those assessed in randomized trials | https://doi.org/10.1002/14651858.MR000034.pub2
---
## The problem

Methods for estimating causal effects from observational data (regression adjustment, matching, propensity scores, difference-in-differences, regression discontinuity) rest on assumptions that the data cannot confirm. One way to test them is a within-study comparison: take a randomised experiment, replace its control group with a non-randomised comparison group, apply the observational method, and see whether it reproduces the experimental estimate.

The best-known example began with LaLonde's 1986 study of a job-training experiment in the United States, which found that the econometric methods of the time gave answers far from the experimental one. Dehejia and Wahba later reported that propensity-score methods came much closer on a subset of the same data, a result that was itself contested. Cook, Shadish and Wong reviewed a set of such comparisons and proposed conditions under which observational estimates tend to match. In medicine, the Cochrane review by Anglemyer and colleagues compared observational studies and trials at the level of whole literatures.

These comparisons are spread across economics, education, medicine and political science, use different measures of agreement, and are often cited selectively by both optimists and pessimists.

## Why it matters

Most causal questions cannot be settled by experiment. Knowing which methods, with which data, have a record of reproducing experimental results is the most direct evidence there is about when observational conclusions deserve trust.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per comparison (one method applied to one experiment) and these columns:

- Citation (author, year, title, DOI) and field.
- The experiment: intervention, outcome, sample size and experimental estimate with its interval.
- The source of the non-experimental comparison group and how similar it was (same place, same time, same data source).
- The observational method and the covariates available, including whether a pre-treatment measure of the outcome was used.
- The observational estimate with its interval, and the difference from the experimental estimate, each with the table it comes from.
- Whether the analysis was done blind to the experimental answer or pre-specified.

Keep literature-level comparisons, such as those pooled in the Cochrane review, in a separate labelled section, since they compare different studies and not the same one.

## Known approaches

Start from the three references above and their citing papers; search for "within-study comparison", "design replication" and "LaLonde"; include comparisons of regression-discontinuity and interrupted-time-series designs with experiments.

## Dead ends

- Summarising each comparison as "matched" or "did not match" without a stated criterion: the experimental estimate has its own sampling error.
- Counting the many reanalyses of the same job-training data as independent tests.
- Drawing a verdict on a method from cases where the analyst knew the experimental answer before choosing the specification.
