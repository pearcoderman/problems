---
id: brain-wide-association-effect-sizes-table
title: How large are brain–behaviour correlations? An effect size table
field: neuroscience
tier: groundwork
status: open
summary: Large imaging datasets suggest correlations between brain measures and traits such as cognition or mental health are much smaller than early studies reported. Tabulate the effect sizes from large samples by measure and trait.
tags: [neuroimaging, MRI, effect sizes, reproducibility, evidence map]
added: 2026-11-29
references:
  - Marek et al. (2022): Reproducible brain-wide association studies require thousands of individuals | https://doi.org/10.1038/s41586-022-04492-9
  - Button et al. (2013): Power failure: why small sample size undermines the reliability of neuroscience | https://doi.org/10.1038/nrn3475
  - Elliott et al. (2020): What is the test-retest reliability of common task-functional MRI measures? New empirical evidence and a meta-analysis | https://doi.org/10.1177/0956797620916786
---
## The problem

Many studies have linked individual differences in brain structure or function, measured with MRI, to traits such as intelligence, personality or psychiatric symptoms. Most used a few dozen participants. Using datasets with thousands of people (ABCD, UK Biobank, HCP), Marek and colleagues reported that the strongest reproducible correlations between single brain measures and behavioural traits were only about 0.16 in absolute size, with most far smaller, so small studies can only reach significance by overestimating effects. Others have replied that effects are larger for some measures, for within-person designs, or for multivariate predictions, and that the choice of trait and measurement reliability matters a lot.

There is no single reference that lists, for each kind of brain measure and each trait, what the large-sample effect sizes actually are.

## Why it matters

Researchers need realistic effect sizes to plan studies and to judge older results. Funders and journals need them to set sample size expectations.

## What counts as progress

This is a **groundwork** task. Deliver a table with one row per brain-measure and trait pair estimated in a sample of at least 1,000 people, with these columns:

- Citation and link; dataset; sample size; age range.
- Brain measure (for example cortical thickness, resting-state connectivity, task activation) and whether the analysis was univariate or multivariate.
- Trait or outcome, and how it was measured.
- Effect size as reported (correlation, variance explained, or prediction accuracy), with interval, and whether it was estimated out of sample.
- Reported reliability of the brain and behavioural measures, where available.

Add a short section comparing these with effect sizes from earlier small studies of the same pairs, where both exist.

## Known approaches

Start from the Marek paper, its published replies, and the ABCD, UK Biobank and ENIGMA consortium papers.

## Dead ends

- Mixing in-sample and out-of-sample estimates in one column; in-sample estimates from multivariate models are inflated.
- Concluding that brain imaging is useless for individual differences; the question is how big effects are and for which designs.
