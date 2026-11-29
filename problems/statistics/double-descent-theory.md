---
id: double-descent-theory
title: Why do overparameterised models generalise?
field: statistics
tier: grand
status: progress
summary: Models with far more parameters than data points can fit noise perfectly and still predict well, and test error can fall again past the interpolation point. Theory explains this for simple models but not for deep networks.
tags: [statistical learning theory, machine learning, generalisation, double descent]
added: 2026-11-29
references:
  - Belkin et al. (2019): Reconciling modern machine-learning practice and the classical bias–variance trade-off | https://doi.org/10.1073/pnas.1903070116
  - Bartlett et al. (2020): Benign overfitting in linear regression | https://doi.org/10.1073/pnas.1907378117
  - Zhang et al. (2016): Understanding deep learning requires rethinking generalization | https://arxiv.org/abs/1611.03530
---
## The problem

The classical bias–variance picture says that as a model grows more flexible, test error first falls and then rises as the model starts fitting noise. Modern neural networks have far more parameters than training examples, can fit randomly relabelled data exactly, and yet often generalise well. Belkin and colleagues described "double descent": test error peaks near the point where the model can just interpolate the data, then falls again as the model grows.

For linear regression, random features and kernel methods, there are now precise results describing when interpolation is "benign" (for example, Bartlett and colleagues' conditions on the data covariance). For deep networks trained by gradient descent, there is no accepted theory that predicts test error from quantities we can measure in advance.

## Why it matters

Learning theory that cannot explain the most successful models in use is incomplete. A working theory would guide model size, data needs and when overfitting is genuinely dangerous.

## What counts as progress

- Generalisation bounds for realistic deep networks that are non-vacuous and track actual test error across architectures and dataset sizes.
- Precise asymptotic results for richer model classes (for example, networks in feature-learning regimes, not only the kernel limit).
- Careful experiments that test a theory's quantitative prediction and could have refuted it.

## Known approaches

Minimum-norm interpolation and implicit regularisation of gradient descent, random matrix theory for high-dimensional asymptotics, neural tangent kernel limits, PAC-Bayes and compression bounds, and studies of the role of label noise.

## Dead ends

- Bounds based purely on parameter counts or VC dimension: they are vacuous for these models.
- Explanations that only hold in the infinite-width kernel limit, where networks don't learn features, presented as if they cover practical networks.
