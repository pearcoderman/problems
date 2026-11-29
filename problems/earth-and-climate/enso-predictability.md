---
id: enso-predictability
title: Extend the predictability of El Niño and La Niña
field: earth-and-climate
tier: tractable
status: progress
summary: El Niño forecasts are skilful a few months ahead but drop sharply when made before northern spring. Find what limits longer forecasts and show skill that holds up out of sample.
tags: [ENSO, El Niño, seasonal forecasting, tropical Pacific]
added: 2026-11-29
references:
  - Timmermann et al. (2018): El Niño-Southern Oscillation complexity | https://doi.org/10.1038/s41586-018-0252-6
  - McPhaden, Zebiak and Glantz (2006): ENSO as an integrating concept in Earth science | https://doi.org/10.1126/science.1132588
  - Wikipedia: El Niño-Southern Oscillation | https://en.wikipedia.org/wiki/El_Ni%C3%B1o%E2%80%93Southern_Oscillation
---
## The problem

The El Niño–Southern Oscillation is a coupled ocean–atmosphere cycle in the tropical Pacific that recurs irregularly every few years and affects weather worldwide. Forecasts by dynamical and statistical models are useful several months ahead, but skill drops for forecasts made before about April–May, the "spring predictability barrier". ENSO events also vary in their location (central versus eastern Pacific), strength and duration in ways models often fail to anticipate.

What limits predictability is debated. Contributions include random atmospheric forcing such as westerly wind bursts, the weak ocean–atmosphere coupling in spring, interactions with other ocean basins, and model biases in the mean state of the tropical Pacific. Some studies report skill at longer leads with machine learning or improved initialisation, but it is not settled whether these gains are robust or how much they depend on the period tested.

## Why it matters

ENSO forecasts guide preparations for drought, floods, fisheries and disease outbreaks in many countries. Even a few months' extra lead time has economic and humanitarian value.

## What counts as progress

- Forecast skill beyond what current operational systems achieve, demonstrated on years not used in training or tuning, with comparison to a simple baseline.
- Identification of a physical process that explains part of the spring barrier, tested in models and observations.
- Reduction of the tropical Pacific mean-state biases in models, with evidence that this improves forecasts.

## Known approaches

Coupled general circulation models, linear inverse models, recharge oscillator theory, deep learning trained on model output and reanalysis, and analysis of observing system impact (such as the TAO/TRITON buoy array).

## Dead ends

Reporting skill on validation years that overlap training data, or tuning on the test period. Long-lead skill measured only over a few decades rests on few events and has large uncertainty.
