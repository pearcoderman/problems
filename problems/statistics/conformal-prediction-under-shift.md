---
id: conformal-prediction-under-shift
title: Reliable prediction intervals when the data shift
field: statistics
tier: tractable
status: progress
summary: Conformal prediction gives distribution-free coverage guarantees, but only if new data are exchangeable with the training data. Which guarantees can survive realistic, unknown distribution shift?
tags: [conformal prediction, uncertainty quantification, distribution shift, machine learning]
added: 2026-11-29
references:
  - Tibshirani et al. (2019): Conformal prediction under covariate shift | https://arxiv.org/abs/1904.06019
  - Barber et al. (2022): Conformal prediction beyond exchangeability | https://arxiv.org/abs/2202.13415
  - Angelopoulos and Bates (2021): A gentle introduction to conformal prediction and distribution-free uncertainty quantification | https://arxiv.org/abs/2107.07511
---
## The problem

Conformal prediction wraps any predictive model and produces prediction sets that contain the true outcome with probability at least $1-\alpha$, with no assumptions about the model and only one about the data: that the calibration and test points are exchangeable. In deployment that assumption often fails. Patients, sensors, markets and language change over time.

Partial answers exist. If the shift is a known change in the covariate distribution, weighting by the likelihood ratio restores coverage (Tibshirani and colleagues). Barber and colleagues bound the loss of coverage in terms of how far the data depart from exchangeability. Adaptive online methods keep long-run average coverage under arbitrary shift. What is missing is a practical method whose coverage guarantee holds conditionally, at the time of use, under shift that is unknown and must be estimated.

## Why it matters

Prediction intervals are used for medical triage, forecasting and automated decisions. A guarantee that silently fails under shift may be worse than no guarantee.

## What counts as progress

- A method with a proven coverage bound under a clearly stated, checkable class of shifts, where the size of the shift is estimated from data, plus a demonstration of when the bound is tight.
- Impossibility results showing what cannot be guaranteed without strong assumptions.
- Benchmarks on real, documented temporal or geographic shifts that report both coverage and set size, against existing methods, with code.

## Known approaches

Weighted conformal prediction with estimated density ratios, robust conformal methods over divergence balls, adaptive conformal inference for online settings, label-shift corrections, and localised or group-conditional conformal methods.

## Dead ends

- Reporting only average coverage over a long sequence when the user needs coverage now.
- Evaluating on synthetic shifts chosen to suit the method.
