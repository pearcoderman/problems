---
id: heavy-tailed-mean-estimation
title: The best possible estimate of a mean from heavy-tailed data
field: statistics
tier: tractable
status: progress
summary: With only a finite variance assumed, how tightly can a mean be estimated at a given confidence level? The sharp answer is known in one dimension; sharp constants in many dimensions are still open in general.
tags: [robust statistics, mean estimation, heavy tails, high-dimensional statistics, concentration]
added: 2026-11-29
references:
  - Lugosi and Mendelson (2019): Mean Estimation and Regression Under Heavy-Tailed Distributions: A Survey | https://doi.org/10.1007/s10208-019-09427-x
  - Catoni (2012): Challenging the empirical mean and empirical variance: A deviation study | https://doi.org/10.1214/11-AIHP454
  - Lee and Valiant (2020): Optimal Sub-Gaussian Mean Estimation in R | https://arxiv.org/abs/2011.08384
  - Hopkins (2020): Mean estimation with sub-Gaussian rates in polynomial time | https://doi.org/10.1214/19-AOS1843
---
## The problem

Given $n$ independent draws from a distribution with mean $\mu$ and variance $\sigma^2$, and nothing else assumed, how close to $\mu$ can an estimate be guaranteed to fall with probability $1-\delta$? For normal data the sample mean errs by about $\sigma\sqrt{2\log(1/\delta)/n}$. For heavy-tailed data the sample mean does far worse at small $\delta$, but other estimators, such as the median of means, recover the same rate up to a constant factor.

In one dimension the picture is now close to complete. Catoni gave an estimator that matches the normal-data constant when the variance is known, and Lee and Valiant gave one that does so, up to a factor tending to one, without knowing the variance.

In $d$ dimensions the target is an error of roughly $\sqrt{\operatorname{tr}(\Sigma)/n} + \sqrt{2\lambda_{\max}(\Sigma)\log(1/\delta)/n}$, where $\Sigma$ is the covariance matrix. Lugosi and Mendelson showed that this rate can be achieved up to constant factors, and Hopkins showed it can be done in polynomial time. What remains open in general is whether the sharp constants of the normal case can be matched for every dimension and confidence level, by an estimator that can actually be computed, and what the right answer is when only weaker moments exist or the estimator must not depend on $\delta$. The survey by Lugosi and Mendelson lists these and related open questions.

## Why it matters

Estimating a mean is the most basic task in statistics, and heavy tails are common in finance, network data and machine learning. Sharp constants determine how much data a guarantee really costs.

## What counts as progress

- An estimator for $d$-dimensional data with finite covariance whose error matches the normal-case bound with leading constant one across a stated range of $d$, $n$ and $\delta$, with a proof; or a lower bound showing this is impossible in some regime.
- The same with a polynomial-time algorithm, with the running time stated.
- Sharp rates under a finite moment of order between one and two, or for estimators that work for all $\delta$ at once, with matching upper and lower bounds.
- A careful, reproducible numerical comparison of the published estimators at realistic sample sizes, showing where the asymptotic constants are and are not reached.

## Known approaches

Median of means and its multivariate versions (geometric median, median-of-means tournaments); Catoni's influence-function estimator; trimmed means; sum-of-squares and spectral algorithms for the multivariate case; and lower bounds from two-point and Gaussian comparisons.

## Dead ends

- Quoting a rate "up to constants" as an answer to the sharp-constant question.
- Assuming a known variance, known covariance or bounded fourth moment without saying so: each changes the problem.
- Judging estimators only by average error in simulation, when the problem is about the tail at small $\delta$.
