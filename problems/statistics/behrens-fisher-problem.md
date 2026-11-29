---
id: behrens-fisher-problem
title: The Behrens–Fisher problem
field: statistics
tier: grand
status: open
summary: How should you compare the means of two normal populations whose variances are unknown and may differ? Practical answers exist, but no exact solution satisfies all the properties statisticians usually ask for.
tags: [hypothesis testing, foundations, classical statistics]
added: 2026-11-29
references:
  - Welch (1947): The generalization of Student's problem when several different population variances are involved | https://doi.org/10.1093/biomet/34.1-2.28
  - Wikipedia: Behrens–Fisher problem | https://en.wikipedia.org/wiki/Behrens%E2%80%93Fisher_problem
---
## The problem

Take two independent samples from normal distributions with unknown means $\mu_1, \mu_2$ and unknown variances $\sigma_1^2, \sigma_2^2$, not assumed equal. Test $\mu_1 = \mu_2$, or give an interval for $\mu_1 - \mu_2$.

When the variances are equal, Student's t-test is exact. When they are not, the distribution of the natural test statistic depends on the unknown ratio $\sigma_1^2/\sigma_2^2$. Fisher's fiducial solution (following Behrens) is not a frequentist test with exact size. Welch's approximation works well in practice but is not exact. Work by Linnik and others showed that exact similar tests with natural regularity properties do not exist; those that can be constructed are widely regarded as unusable in practice.

So the question is partly mathematical and partly foundational: what properties should a solution have, and can they be had together?

## Why it matters

Comparing two group means with unequal spread is among the most common analyses in science. The problem is also a classic case study in how Bayesian, fiducial and frequentist ideas diverge.

## What counts as progress

- A clean, checked statement (ideally machine-checked) of exactly which combinations of properties (exact size, similarity, invariance, smoothness, uniform power) are and are not achievable.
- New tests with proven bounds on how far their size can deviate from nominal across all variance ratios and sample sizes.
- Careful accounts that reconcile the fiducial, Bayesian and frequentist solutions on the same footing.

## Known approaches

Welch–Satterthwaite degrees of freedom, Fisher's fiducial interval, Bayesian intervals under various priors, Scheffé's exact but inefficient pairing method, generalised p-values, and simulation studies of size and power.

## Dead ends

- Running a variance test first and choosing between pooled and Welch tests on its result: this two-stage procedure distorts the error rate.
- Claiming a "solution" without stating which properties are being given up.
