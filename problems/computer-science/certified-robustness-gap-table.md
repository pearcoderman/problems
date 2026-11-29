---
id: certified-robustness-gap-table
title: The gap between certified and empirical adversarial robustness
field: computer-science
tier: groundwork
status: open
summary: Neural networks can be attacked with tiny input changes. Tabulate, on standard benchmarks, how much robustness can be proved versus only measured against attacks, and how the gap has moved.
tags: [machine learning, adversarial robustness, verification, benchmarks]
added: 2026-11-29
references:
  - Croce et al. (2021): RobustBench, a standardized adversarial robustness benchmark | https://arxiv.org/abs/2010.09670
  - Cohen, Rosenfeld and Kolter (2019): Certified adversarial robustness via randomized smoothing | https://arxiv.org/abs/1902.02918
  - Athalye, Carlini and Wagner (2018): Obfuscated gradients give a false sense of security | https://arxiv.org/abs/1802.00420
---
## The problem

Image classifiers can be fooled by perturbations too small for people to notice. Defences are evaluated in two ways. Empirical robustness measures accuracy under the strongest known attacks, which gives an upper bound on true robustness. Certified robustness proves that no perturbation within a given radius changes the prediction, which gives a lower bound. On benchmarks such as CIFAR-10, certified robust accuracy has generally been well below the best empirical robust accuracy at the same perturbation size.

It is unclear how much of this gap reflects weak certification methods and how much reflects attacks that are not yet strong enough, and results are scattered across papers with different threat models.

## Why it matters

Safety-critical uses of machine learning need guarantees, not just resistance to known attacks. Knowing the size and trend of the gap shows whether verification is catching up.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per (method, dataset, threat model, radius):

- Method, citation, year, model architecture and size.
- Dataset (at least CIFAR-10 and ImageNet), norm ($\ell_\infty$ or $\ell_2$) and radius.
- Clean accuracy, certified robust accuracy (deterministic or probabilistic, such as randomised smoothing, stated clearly) and best reported empirical robust accuracy under a standard attack suite such as AutoAttack.
- Whether the empirical figure comes from RobustBench or the paper itself.
- Verification cost (compute time) where reported.

A chart or summary should show the gap over time for a few fixed settings.

## Known approaches

Interval bound propagation and linear relaxation verifiers; randomised smoothing; Lipschitz-constrained networks; complete verifiers based on branch and bound; adversarial training evaluated with AutoAttack.

## Dead ends

Defences that relied on obfuscated gradients appeared robust until adaptive attacks broke them. Probabilistic certificates from randomised smoothing are not directly comparable to deterministic ones and should be marked separately.
