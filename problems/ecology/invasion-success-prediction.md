---
id: invasion-success-prediction
title: Predict which introduced species will become invasive
field: ecology
tier: tractable
status: open
summary: Only a fraction of species moved to new regions establish and spread, but predicting which ones, before they arrive, is still unreliable. Build and test predictions that work out of sample.
tags: [invasive species, prediction, biosecurity, risk assessment]
added: 2026-11-29
references:
  - Kolar and Lodge (2001): Progress in invasion biology, predicting invaders | https://doi.org/10.1016/S0169-5347(01)02101-2
  - van Kleunen, Weber and Fischer (2010): A meta-analysis of trait differences between invasive and non-invasive plant species | https://doi.org/10.1111/j.1461-0248.2009.01418.x
  - Wikipedia: Invasive species | https://en.wikipedia.org/wiki/Invasive_species
---
## The problem

Many species are introduced to new regions by trade, travel and deliberate release. Most fail to establish; of those that establish, only some spread and cause harm. Biosecurity agencies screen proposed imports with risk assessments, but the underlying science of which species will succeed remains weak. Proposed predictors include a history of invasion elsewhere, the number of individuals and introduction events ("propagule pressure"), climate match between native and new range, traits such as fast growth or broad diets, and the absence of natural enemies in the new range.

Several of these correlate with success in retrospective studies, but correlations found in one group or region often fail to transfer to another, and many studies cannot separate species traits from how often a species was introduced.

## Why it matters

Invasive species cause large economic costs and are a major driver of extinctions, particularly on islands. Preventing introductions is far cheaper than controlling established invaders.

## What counts as progress

- A predictive model trained on one set of introductions and tested on a separate, later or geographically distinct set, with its accuracy reported honestly (including false positives that would block harmless trade).
- Studies that control for propagule pressure when testing whether species traits predict success.
- A comparison of formal risk-assessment schemes against what actually happened to the species they assessed.

## Known approaches

Trait-based comparisons of invasive and non-invasive relatives, climate-matching and species distribution models, enemy release and biotic resistance experiments, global databases of alien species and first records, and weed risk assessment protocols.

## Dead ends

Comparing invaders with native species, rather than with introduced species that failed, confuses "traits of invaders" with "traits of species people like to move". Models evaluated only on the data used to build them overstate their accuracy.
