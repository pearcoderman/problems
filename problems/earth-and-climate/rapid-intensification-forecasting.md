---
id: rapid-intensification-forecasting
title: Forecast the rapid intensification of tropical cyclones
field: earth-and-climate
tier: tractable
status: progress
summary: Hurricane track forecasts have improved greatly, but sudden strengthening near land is still hard to predict. Improve forecasts of rapid intensification and show it on independent storms.
tags: [hurricanes, tropical cyclones, forecasting, weather]
added: 2026-11-29
references:
  - DeMaria et al. (2014): Is tropical cyclone intensity guidance improving? | https://doi.org/10.1175/BAMS-D-12-00240.1
  - Bhatia et al. (2019): Recent increases in tropical cyclone intensification rates | https://doi.org/10.1038/s41467-019-08471-z
  - Wikipedia: Rapid intensification | https://en.wikipedia.org/wiki/Rapid_intensification
---
## The problem

Rapid intensification is usually defined as an increase in maximum sustained winds of at least 30 knots in 24 hours. Many of the strongest and most damaging hurricanes go through it, sometimes shortly before landfall, leaving little time to prepare. Track forecasts have improved steadily for decades, while intensity forecasts improved more slowly, and rapid intensification remains the hardest part.

Rapid intensification depends on processes at several scales: warm, deep ocean heat content, low vertical wind shear, moist mid-levels, and the storm's inner core structure, including convective bursts and eyewall replacement cycles. Many of these are poorly observed and hard for models to resolve. Statistical tools give probabilities based on the environment, and high-resolution models and data assimilation have improved, but forecasters still often miss or overpredict events.

## Why it matters

Under-forecast intensification leads to inadequate evacuations; over-forecasts erode trust. Some studies suggest rapid intensification is becoming more frequent in a warming climate.

## What counts as progress

- Forecast methods (dynamical, statistical, machine learning or combined) that improve detection of rapid intensification over operational guidance, verified on storms from seasons not used to develop them, with both hit rates and false alarm rates.
- Process studies that show which inner-core observations most improve forecasts when assimilated.
- Better ocean observations and their measured effect on forecasts.

## Known approaches

Statistical-dynamical schemes such as SHIPS and its rapid intensification index, high-resolution hurricane models (HWRF and its successor HAFS), aircraft reconnaissance and dropsondes, ocean gliders, satellite microwave imagery, and machine learning on satellite data.

## Dead ends

Evaluating on a handful of famous storms, or on storms used in training. Reporting only hit rates without false alarms.
