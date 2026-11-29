---
id: fusion-disruption-prediction
title: Predicting and avoiding disruptions in tokamak plasmas
field: engineering
tier: grand
status: progress
summary: Tokamak plasmas can lose confinement in milliseconds, dumping energy into the walls. Can disruptions be predicted early and reliably enough to protect a reactor-scale machine?
tags: [fusion, plasma physics, machine learning, control]
added: 2026-11-29
references:
  - Kates-Harbeck, Svyatkovskiy and Tang (2019): Predicting disruptive instabilities in controlled fusion plasmas through deep learning | https://doi.org/10.1038/s41586-019-1116-4
  - Degrave et al. (2022): Magnetic control of tokamak plasmas through deep reinforcement learning | https://doi.org/10.1038/s41586-021-04301-9
  - Wikipedia: Tokamak | https://en.wikipedia.org/wiki/Tokamak
---
## The problem

In a tokamak, a hot plasma is held by magnetic fields. Under some conditions instabilities grow, the plasma's thermal energy is lost in about a millisecond, and the current then collapses. These disruptions put large heat loads and electromagnetic forces on the machine and can create beams of runaway electrons that damage the wall.

Larger, higher-current devices such as ITER store far more energy, so they can tolerate only a small number of unmitigated disruptions. The machine therefore needs warnings early enough to steer away from danger or to fire mitigation systems such as shattered-pellet injection, with very few false alarms.

## Why it matters

Reliable disruption handling is widely seen as a requirement for any commercial tokamak. A predictor that is accurate on existing machines but fails on a new one is of limited use, because a reactor cannot be run through thousands of disruptions to collect training data.

## What counts as progress

- Predictors whose warning time and false-alarm rate are reported on held-out shots, ideally on a different machine from the training data.
- Physics-based or interpretable indicators that explain which instability is developing, not only that one is.
- Control schemes that avoid disruptions (not just detect them) in real experiments.
- Open, shared multi-machine datasets with agreed scoring.

## Known approaches

Threshold rules on locked-mode and radiation signals; random forests and deep neural networks trained on large shot databases; physics-based stability models run in real time; reinforcement-learning controllers for plasma shape.

## Dead ends

Predictors tuned to one machine's diagnostics transfer poorly. Reporting accuracy on randomly split shots from the same campaign overstates real performance, because neighbouring shots are highly correlated.
