---
id: hard-sphere-nucleation-rates
title: Why simulated and measured hard-sphere nucleation rates disagree
field: chemistry
tier: tractable
status: open
summary: For hard-sphere colloids, the simplest model of crystallisation, computed nucleation rates disagree with experiments by many orders of magnitude at low supersaturation. The cause is still unknown.
tags: [physical chemistry, nucleation, colloids, simulation]
added: 2026-11-29
references:
  - Auer, Frenkel (2001): Prediction of absolute crystal-nucleation rate in hard-sphere colloids | https://doi.org/10.1038/35059035
  - Filion et al. (2010): Crystal nucleation of hard spheres using molecular dynamics, umbrella sampling, and forward flux sampling, a comparison of simulation techniques | https://doi.org/10.1063/1.3506838
  - Palberg (2014): Crystallization kinetics of colloidal model suspensions, recent achievements and new perspectives | https://doi.org/10.1088/0953-8984/26/33/333101
  - Wikipedia: Nucleation | https://en.wikipedia.org/wiki/Nucleation
---
## The problem

Hard spheres, particles that only repel on contact, crystallise once their volume fraction is high enough. Colloidal suspensions can be made to approximate them closely, and their crystallisation can be followed with light scattering and microscopy. This makes hard spheres the standard test of nucleation theory: the interactions are simple, and the absolute nucleation rate can in principle be computed with no adjustable parameters.

Auer and Frenkel (2001) computed absolute rates using umbrella-sampling simulations and found that, at the lower end of the crystallisation range, their rates were many orders of magnitude below the experimental ones, while at higher volume fractions the two roughly agree. Later simulations using different methods (brute-force molecular dynamics, umbrella sampling and forward flux sampling) agree with each other, which points away from a simple simulation error, yet the gap with experiment has persisted.

Proposed explanations include polydispersity in particle size, softness or residual charge on the colloids, errors in mapping an experimental sample to a hard-sphere volume fraction, hydrodynamic interactions, sedimentation under gravity, and heterogeneous nucleation on walls or impurities.

## Why it matters

If nucleation rates cannot be predicted for the simplest system, rate predictions for real crystallising materials (proteins, drugs, ice, metals) are on uncertain ground. Resolving the discrepancy would show which ingredients a quantitative theory of nucleation needs.

## What counts as progress

- A measurement on a well-characterised colloidal system (size distribution, softness and volume fraction determined independently) together with simulations of a model fitted to that same system, agreeing within stated uncertainty across the whole range of volume fractions.
- Or a demonstration that a specific factor (for example sedimentation, or the volume-fraction mapping) accounts for most of the gap, with a quantitative estimate and an experiment that removes it, such as density-matched or microgravity samples.
- A sourced compilation of published experimental and simulated rates on a common volume-fraction scale, stating how each experiment determined its volume fraction.

## Known approaches

Light scattering and confocal microscopy of PMMA and other sterically stabilised colloids; density-matched solvents and experiments in microgravity; simulations with umbrella sampling, forward flux sampling, seeding and brute-force molecular dynamics; simulations that add polydispersity, softness, gravity or hydrodynamics.

## Dead ends

Small changes in volume fraction change the rate enormously, so a comparison is only as good as the volume-fraction calibration; an apparent agreement after shifting one curve by a fitted offset doesn't settle the question. Classical nucleation theory with a fitted interfacial tension can be made to match either data set, so a fit is not an explanation.
