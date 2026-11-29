---
id: volcanic-unrest-outcomes
title: Telling which volcanic unrest will end in an eruption
field: earth-and-climate
tier: tractable
status: open
summary: Many volcanoes show unrest (earthquakes, ground swelling, gas) that never ends in eruption. Can monitoring data tell erupting from non-erupting unrest in advance?
tags: [volcanology, forecasting, hazards, monitoring]
added: 2026-11-29
references:
  - Sparks (2003): Forecasting volcanic eruptions | https://doi.org/10.1016/S0012-821X(03)00124-9
  - Poland and Anderson (2020): Partly cloudy with a chance of lava flows, forecasting volcanic eruptions in the twenty-first century | https://doi.org/10.1029/2018JB016974
  - WOVOdat: database of volcanic unrest | https://wovodat.org/
---
## The problem

Volcano observatories watch for signs that magma is moving: swarms of small earthquakes, ground deformation, changes in gas emissions and heat. Some eruptions have been forecast well, but a large share of unrest episodes end without an eruption ("failed eruptions"), and some eruptions come with little warning. Sparks (2003) and Poland and Anderson (2020) describe forecasting as probabilistic and site-specific, with no general rule for when unrest will turn into eruption.

The narrower question: **using monitoring records from many volcanoes, which features of unrest best separate episodes that ended in eruption from those that did not, and how reliable are they?**

## Why it matters

Hundreds of millions of people live near active volcanoes. False alarms cost money and trust, and missed warnings cost lives. Better ways to judge unrest would directly help evacuation decisions.

## What counts as progress

- A compiled dataset of unrest episodes from many volcanoes, each labelled with its outcome, the monitoring data available, the volcano type, and sources (observatory reports, papers, databases), with clear rules for what counts as an episode.
- A tested classifier or set of rules, evaluated on episodes or volcanoes held out from training, reporting false alarms and misses honestly.
- Evidence about which physical processes cause unrest to stall, tested against data.

## Known approaches

Seismic analysis (including rate changes and the "failure forecast method"), InSAR and GNSS ground deformation, gas monitoring by satellite and ground instruments, Bayesian event trees used by observatories, physics-based models of magma movement, and machine learning on seismic signals.

## Dead ends

Methods tuned to a single volcano's past eruptions that are presented as general. Retrospective "forecasts" that pick the time window after seeing the outcome. Evaluations that ignore unrest that did not lead to eruption.
