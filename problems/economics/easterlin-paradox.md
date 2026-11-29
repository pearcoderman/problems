---
id: easterlin-paradox
title: Does economic growth make countries happier?
field: economics
tier: tractable
status: open
summary: Richer people and countries report higher life satisfaction, yet some long national time series show little rise as income grows. Test which pattern holds, using open survey data.
tags: [well-being, growth, happiness, measurement]
added: 2026-11-29
references:
  - Easterlin (1974): Does economic growth improve the human lot? Some empirical evidence | https://doi.org/10.1016/B978-0-12-205050-3.50008-7
  - Stevenson and Wolfers (2008): Economic growth and subjective well-being: reassessing the Easterlin paradox | https://www.nber.org/papers/w14282
  - Easterlin et al. (2010): The happiness–income paradox revisited | https://doi.org/10.1073/pnas.1015962107
---
## The problem

Easterlin observed in 1974 that within a country at one time, richer people report being happier, but that average reported happiness in the United States hadn't risen over decades of strong growth. Stevenson and Wolfers later argued that, with more countries and data, life satisfaction rises with the logarithm of income both across and within countries over time. Easterlin and colleagues replied that over long periods (ten years or more) the link between growth and happiness is close to zero, and that short-run correlations reflect business cycles.

The disagreement turns on choices that can be checked: which surveys and questions, which countries and years, how to handle changes in survey wording, and whether to look at short or long horizons.

## Why it matters

If growth doesn't raise well-being over the long run, it changes how we judge economic policy. If it does, the paradox dissolves.

## What counts as progress

- A reproducible analysis on openly available survey data (for example, the World Values Survey, Gallup World Poll aggregates where licensing allows, or national panels), with code and data linked.
- A clear statement of each analytic choice the two sides disagree on, and how the result changes under each choice.
- Long-horizon estimates, separating trend growth from business-cycle swings, with uncertainty reported.
- Checks for breaks in survey wording or sampling that could create or hide trends.

## Known approaches

Cross-country and within-country regressions of life satisfaction on log GDP per head; long-difference estimates; relative-income and adaptation models; comparisons of different well-being measures (life evaluation versus daily emotions).

## Dead ends

- Comparing levels across surveys with different question wording or response scales as if they were the same series.
- Arguments based on a single country or a short span, either way.
- Treating cross-sectional income–happiness links as evidence about growth over time.
