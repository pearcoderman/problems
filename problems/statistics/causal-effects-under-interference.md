---
id: causal-effects-under-interference
title: Measuring causal effects when units affect each other
field: statistics
tier: tractable
status: progress
summary: Standard causal inference assumes one person's treatment does not affect another's outcome. In networks, markets and classrooms it does. How do we design experiments and estimators that stay valid under unknown interference?
tags: [causal inference, experiments, networks, interference]
added: 2026-11-29
references:
  - Hudgens and Halloran (2008): Toward causal inference with interference | https://doi.org/10.1198/016214508000000292
  - Aronow and Samii (2017): Estimating average causal effects under general interference, with application to a social network experiment | https://doi.org/10.1214/16-AOAS1005
  - Ugander et al. (2013): Graph cluster randomization: network exposure to multiple universes | https://arxiv.org/abs/1305.6979
---
## The problem

Most causal methods rely on the "no interference" part of SUTVA: unit $i$'s outcome depends only on unit $i$'s treatment. Vaccines protect the unvaccinated, a discount for some sellers moves prices for all, and a feature shown to some users changes what their friends see. Under interference, a simple difference in means estimates neither the effect of treating everyone nor the effect of treating no one.

Methods exist when the interference structure is known: partial interference within separate clusters, exposure mappings on a known network, or cluster randomisation that keeps neighbours together. The open part is the realistic case where the network is unknown, mismeasured or dense, and where the quantity of interest (the effect of a full rollout) is not directly observed in any experiment.

## Why it matters

Large online platforms, public-health programmes and economic policies all operate in interconnected populations. Biased estimates lead to wrong rollout decisions.

## What counts as progress

- Estimators with proven bias and variance bounds when the exposure mapping is misspecified, with the misspecification quantified.
- Experimental designs that provably reduce bias for global effects under stated, weak assumptions, with clear trade-offs against variance.
- Validation on real experiments where a global (full rollout) effect was later observed, comparing estimates with the truth.

## Known approaches

Two-stage randomisation, exposure mappings with Horvitz–Thompson estimators, graph cluster randomisation, switchback designs in two-sided markets, bipartite experiments, and sensitivity analysis for interference.

## Dead ends

- Ignoring interference and treating the result as the rollout effect.
- Assuming a network is fully known when it was inferred from incomplete data, without propagating that uncertainty.
