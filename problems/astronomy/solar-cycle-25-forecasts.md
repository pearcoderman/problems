---
id: solar-cycle-25-forecasts
title: A scorecard of Solar Cycle 25 forecasts
field: astronomy
tier: groundwork
status: open
summary: Dozens of methods forecast the strength and timing of Solar Cycle 25 before it started. Build a sourced scorecard of every published forecast against the observed sunspot record.
tags: [Sun, solar cycle, forecasting, space weather]
added: 2026-11-29
references:
  - Petrovay (2020): Solar cycle prediction | https://arxiv.org/abs/1907.02107
  - McIntosh et al. (2020): Overlapping Magnetic Activity Cycles and the Sunspot Number: Forecasting Sunspot Cycle 25 Amplitude | https://arxiv.org/abs/2006.15263
  - NOAA SWPC: Solar cycle progression | https://www.swpc.noaa.gov/products/solar-cycle-progression
---
## The problem

The Sun's activity rises and falls over roughly 11 years, but the strength and length of each cycle vary, and nobody can yet predict them reliably from physics. Before Cycle 25 began (minimum around December 2019), many groups published forecasts using precursor methods, dynamo models, statistics and machine learning. The official NOAA/NASA panel expected a fairly weak cycle; observed activity ran higher than that. A systematic comparison of which methods did well would show which physics carries real predictive power.

## Why it matters

Solar activity drives space weather, satellite drag and radio disruption. Knowing which forecasting approaches work guides the forecasts for Cycle 26.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table with one row per published forecast:

- Authors, year, link (arXiv or DOI), and the date the forecast was first made public (forecasts made after the cycle had begun deserve a flag).
- Method class (polar-field precursor, geomagnetic precursor, flux-transport dynamo, statistical, machine learning, other).
- Predicted peak smoothed sunspot number (version 2 scale) with stated uncertainty, and predicted peak date.
- Observed values from SILSO (the Royal Observatory of Belgium's sunspot index) with retrieval date, and the error in each.

Then a short sourced summary of which method classes performed best, noting that one cycle is a small sample.

## Known approaches

Polar magnetic field strength at minimum is widely seen as the best precursor. Surface flux-transport and dynamo models, the "terminator" approach of McIntosh and colleagues, and many regression and neural-network forecasts are in the literature.

## Dead ends

Mixing sunspot number version 1 and version 2 values (the scale was revised in 2015) produces false errors. Check which scale each paper used.
