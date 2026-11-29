---
id: uncongenial-multiple-imputation
title: Multiple imputation when the imputation and analysis models disagree
field: statistics
tier: tractable
status: open
summary: Rubin's rules for combining multiply imputed datasets can give wrong standard errors when the model used to fill in missing data differs from the analyst's model. When does this matter, and what should replace them?
tags: [missing data, multiple imputation, variance estimation, survey statistics]
added: 2026-11-29
references:
  - Meng (1994): Multiple-imputation inferences with uncongenial sources of input | https://doi.org/10.1214/ss/1177010269
  - Rubin (1996): Multiple imputation after 18+ years | https://doi.org/10.1080/01621459.1996.10476908
  - Wikipedia: Imputation (statistics) | https://en.wikipedia.org/wiki/Imputation_(statistics)
---
## The problem

Multiple imputation fills in missing values several times by drawing from a model, analyses each completed dataset, and combines the results with Rubin's rules. It is the standard approach to missing data in medicine and social science, and it is often done by one party (a survey agency) and analysed by another.

Rubin's variance formula is valid when the imputation model and the analysis model are "congenial", roughly meaning both are consistent with one Bayesian model. Meng showed that when they are not, for example when the imputer includes variables the analyst omits, or the analyst fits interactions the imputer ignored, the combined variance can be biased in either direction. Since then, alternatives have been proposed, including bootstrap-then-impute schemes, robust variance estimators and Bayesian combinations, but practitioners lack clear guidance on how large the bias is in common situations and which fix to use.

## Why it matters

Imputation is used in a very large number of published analyses and official statistics. Incorrect standard errors give misleading confidence intervals and tests.

## What counts as progress

- Formulas or bounds for the bias in Rubin's variance under specified, common forms of uncongeniality (omitted auxiliary variables, omitted interactions, different link functions), verified by simulation.
- A simulation study, with code, comparing Rubin's rules with the leading alternatives across realistic scenarios and stating when each gives nominal coverage.
- A practical diagnostic that flags, from the imputed datasets alone, when uncongeniality is likely to distort the variance.

## Known approaches

Rubin's rules and degrees-of-freedom corrections; bootstrap followed by imputation; imputation followed by bootstrap; von Hippel and Bartlett's methods; substantive-model-compatible fully conditional specification; robust (sandwich) variance estimators for multiple imputation.

## Dead ends

- Simulations where data are generated from the imputation model itself can't reveal uncongeniality problems.
- Claiming Rubin's rules are always conservative under uncongeniality; Meng's analysis and later work show they can also understate the variance.
