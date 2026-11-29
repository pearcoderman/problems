---
id: transporting-trial-results
title: When can an experiment's result be carried to a new population?
field: statistics
tier: grand
status: open
summary: Randomised trials give unbiased effects for the people studied, but decisions concern other people, places and times. Methods to transport effects exist, but rest on assumptions that are hard to check.
tags: [external validity, causal inference, generalisability, transportability]
added: 2026-11-29
references:
  - Stuart et al. (2011): The use of propensity scores to assess the generalizability of results from randomized trials | https://doi.org/10.1111/j.1467-985X.2010.00673.x
  - Pearl and Bareinboim (2014): External validity: from do-calculus to transportability across populations | https://doi.org/10.1214/14-STS486
  - Wikipedia: External validity | https://en.wikipedia.org/wiki/External_validity
---
## The problem

Randomisation ensures that a trial estimates the average effect for the people who took part. But trial participants are often unrepresentative, and programmes that worked in one country, decade or setting sometimes fail elsewhere. The question of external validity is: given a trial in one population and some data about another, what can be said about the effect in the second?

Formal methods exist. Reweighting or modelling approaches adjust for measured differences in characteristics that modify the effect. Pearl and Bareinboim's transportability theory gives graphical conditions under which effects can be carried across populations. Meta-analytic and hierarchical models use several sites to estimate how much effects vary. All rely on an assumption that, after adjusting for measured variables, the effect works the same way in both populations, and this cannot be tested with the trial data alone. Empirical checks, where a programme was tested in several places, suggest that adjustment for observed characteristics often explains only part of the variation in effects.

## Why it matters

Medicine, development economics, education and policy all rely on applying trial results to new people. Getting this wrong wastes money or causes harm.

## What counts as progress

- Empirical benchmarks: collections of multi-site trials in which transport methods are used to predict the result at a held-out site, scoring how often the prediction interval contains the actual estimate.
- Sensitivity analysis methods that state how large an unmeasured difference between populations would need to be to change a conclusion, with guidance validated on real cases.
- Theory that characterises when site-level variation can be bounded using a modest number of sites.

## Known approaches

Inverse probability of sampling weights; outcome modelling and doubly robust estimators; transportability via causal graphs; Bayesian hierarchical models across sites; prediction intervals from meta-analysis; mechanism-based reasoning about why an effect occurs.

## Dead ends

- Treating a large trial sample as automatically representative.
- Reweighting on demographics alone and calling the result "the population effect" when the key effect modifiers were not measured.
- Methods validated only on simulations that satisfy the method's own assumptions.
