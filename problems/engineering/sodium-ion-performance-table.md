---
id: sodium-ion-performance-table
title: A sourced table of sodium-ion battery performance
field: engineering
tier: groundwork
status: open
summary: Sodium-ion cells are sold as a cheaper alternative to lithium-ion. Reported energy density and cycle life mix material-level and cell-level figures. Build a sourced table that separates them.
tags: [batteries, energy storage, materials, measurement]
added: 2026-11-29
references:
  - Hwang, Myung and Sun (2017): Sodium-ion batteries: present and future | https://doi.org/10.1039/C6CS00776G
  - Vaalma, Buchholz, Weil and Passerini (2018): A cost and resource analysis of sodium-ion batteries | https://doi.org/10.1038/natrevmats.2018.13
  - Wikipedia: Sodium-ion battery | https://en.wikipedia.org/wiki/Sodium-ion_battery
---
## The problem

Sodium is abundant and cheap, and sodium-ion cells avoid lithium, cobalt and often nickel. Several cathode families are in development or production: layered oxides, Prussian blue analogues and polyanionic compounds, usually paired with a hard carbon anode. Papers report capacity per gram of active material, often in small laboratory cells with excess sodium. Manufacturers announce energy density for whole cells, often without test conditions. The two kinds of figure differ by a large factor, and cycle life depends heavily on temperature, charging rate and depth of discharge. Comparisons with lithium iron phosphate cells are therefore hard to make from the published record.

## Why it matters

Decisions about grid storage and low-cost vehicles depend on realistic performance and cost. A table that states what was measured, and how, separates demonstrated performance from projections.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table with one row per reported result (at least 60 rows across the main chemistries), giving:

- Cathode, anode and electrolyte chemistry.
- Level of the figure: active material, electrode, or full cell, with cell format and capacity.
- Energy density by mass and by volume, average voltage, and the rate at which it was measured.
- Cycle life: number of cycles to a stated capacity retention, with temperature, rate and depth of discharge.
- Source type: peer-reviewed paper, independent test report, or manufacturer announcement.
- For commercial cells, whether an independent measurement exists.

Every number must link to its source. A short section should list, with sources, any cost estimates and the assumptions behind them.

## Known approaches

Start from recent reviews for the laboratory results; add manufacturer data sheets and independent teardown or test reports for commercial cells; where a paper reports only material-level capacity, record it as such and do not convert.

## Dead ends

Converting material capacity into cell energy density with an assumed factor produces numbers nobody measured. Announced figures for products not yet on sale should be kept in a separate column from tested ones. Half-cell cycling against sodium metal says little about full-cell life.
