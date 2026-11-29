---
id: few-treated-clusters-inference
title: Inference with only a few treated clusters
field: statistics
tier: tractable
status: open
summary: Policy studies often compare a handful of treated states or schools with many controls. Cluster-robust standard errors and common bootstraps then give misleading tests. What procedures are reliable, and when?
tags: [clustered data, difference in differences, bootstrap, econometrics]
added: 2026-11-29
references:
  - Cameron, Gelbach and Miller (2008): Bootstrap-based improvements for inference with clustered errors | https://doi.org/10.1162/rest.90.3.414
  - Conley and Taber (2011): Inference with "difference in differences" with a small number of policy changes | https://doi.org/10.1162/REST_a_00049
  - MacKinnon and Webb (2017): Wild bootstrap inference for wildly different cluster sizes | https://doi.org/10.1002/jae.2508
---
## The problem

When observations are grouped into clusters (states, schools, firms) and treatment is assigned by cluster, standard errors must allow for correlation within clusters. The usual cluster-robust variance estimator relies on many clusters. With few clusters, or many clusters but only a few treated, tests reject a true null far more often than the nominal rate. The wild cluster bootstrap improves matters when there are a moderate number of clusters, but MacKinnon and Webb showed it can be badly over- or under-sized when very few clusters are treated or cluster sizes differ greatly.

Alternatives include randomisation inference, methods that use the control clusters to estimate the distribution of the treated clusters' errors (Conley and Taber), synthetic control, and small-sample corrections. Each requires assumptions, such as similar error distributions across clusters, that may fail, and there is no agreed procedure for the common case of one to five treated clusters.

## Why it matters

Many policy evaluations involve a single state law or a few pilot sites. Inference in these studies drives real decisions, and over-rejection produces false findings.

## What counts as progress

- A procedure with proven size control when one or a few clusters are treated, under assumptions weaker than identical error distributions, with simulations that include heterogeneous cluster sizes.
- A placebo-based benchmark: real panel datasets with randomly assigned fake policies, used to compare the rejection rates of existing methods, with code.
- Clear rules, backed by such a benchmark, for which method to use given the number of treated clusters, total clusters and size variation.

## Known approaches

Wild cluster bootstrap (restricted and unrestricted, various weight distributions); randomisation and permutation inference; Conley–Taber and Ferman–Pinto methods; synthetic control and its inference procedures; bias-reduced linearisation with Satterthwaite degrees of freedom; t-tests on cluster-level estimates.

## Dead ends

- Reporting standard cluster-robust errors with a single treated cluster; they can be severely biased.
- Evaluating methods only on simulated data with equal-sized, identically distributed clusters.
