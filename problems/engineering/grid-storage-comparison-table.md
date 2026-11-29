---
id: grid-storage-comparison-table
title: A like-for-like table of non-lithium grid storage technologies
field: engineering
tier: groundwork
status: open
summary: Flow batteries, sodium-ion, iron-air, compressed air, thermal and pumped hydro are compared using inconsistent costs and assumptions. Build a sourced table that puts them on the same basis.
tags: [energy storage, grid, techno-economics, data]
added: 2026-11-29
references:
  - IEA: Grid-scale storage | https://www.iea.org/energy-system/electricity/grid-scale-storage
  - Wikipedia: Grid energy storage | https://en.wikipedia.org/wiki/Grid_energy_storage
  - PNNL: Energy Storage Cost and Performance Database | https://www.pnnl.gov/ESGC-cost-performance
---
## The problem

Grids with lots of wind and solar need storage lasting hours to days. Lithium-ion dominates short-duration storage today, but many alternatives claim to be cheaper for longer durations or to avoid constrained materials. Their published numbers are hard to compare: some quote cell costs, others installed system costs; some quote cost per kW, others per kWh; efficiencies may be DC or AC round trip; and many figures are projections from companies rather than measured from operating plants.

## Why it matters

Utilities, regulators and researchers choose among these technologies with large sums at stake. A neutral, sourced comparison would show where real evidence exists and where only claims do.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per technology (and per notable variant), covering at least: pumped hydro, compressed air, liquid air, vanadium flow, other flow chemistries, sodium-ion, iron-air, zinc-based, sodium–sulfur, thermal (molten salt, sand or brick), and hydrogen storage for power.

Columns for each row:

- Typical duration (hours) and round-trip efficiency, stating AC or DC basis.
- Installed cost per kWh and per kW, with year, currency and whether it is measured or projected.
- Cycle life and calendar life, with the source.
- Largest operating installation and its commissioning year.
- Technology readiness, key materials and known failure modes.
- A citation for every number (DOE, NREL, PNNL, IEA, peer-reviewed papers or plant operator reports), flagging company claims separately.

A short note should explain how figures were normalised.

## Known approaches

DOE/PNNL cost and performance assessments, NREL's Annual Technology Baseline, IEA reports and academic levelised-cost-of-storage studies each cover part of this space with their own assumptions.

## Dead ends

Mixing levelised cost of storage figures from studies with different durations, discount rates and cycling assumptions gives misleading rankings. Quoting start-up press releases as performance data is not evidence.
