---
id: desalination-energy-gap-table
title: Desalination energy use versus the thermodynamic minimum
field: engineering
tier: groundwork
status: open
summary: Seawater reverse osmosis already uses only a few times the thermodynamic minimum energy. Build a sourced table of real plants and technologies showing where the remaining gap lies.
tags: [desalination, water, energy, thermodynamics]
added: 2026-11-29
references:
  - Elimelech and Phillip (2011): The future of seawater desalination, energy, technology, and the environment | https://doi.org/10.1126/science.1200488
  - Wikipedia: Desalination | https://en.wikipedia.org/wiki/Desalination
---
## The problem

Separating fresh water from seawater has a thermodynamic minimum energy that depends on salinity and recovery ratio. For typical seawater at around 50% recovery it is roughly 1 kWh per cubic metre. Modern seawater reverse-osmosis plants with energy recovery devices use a few kWh per cubic metre for the RO step, and more once intake, pretreatment, pumping and post-treatment are included. Thermal methods use considerably more.

Claims for new technologies (forward osmosis, membrane distillation, capacitive deionisation, novel membranes) are often reported without the system boundary, salinity or recovery needed to compare them with this baseline, so it is hard to see which parts of the gap are worth attacking.

## Why it matters

Desalination is expanding as freshwater stress grows, and energy is a major share of its cost and emissions. Knowing where energy is actually lost guides research towards what can matter.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per operating plant or reported technology:

- Name or technology, location (for plants), feed salinity, recovery ratio, year.
- Specific energy consumption for the separation step and for the whole plant, in kWh/m³, stating the boundary.
- The thermodynamic minimum for that salinity and recovery, and the ratio of actual to minimum.
- Breakdown by stage where available (intake, pretreatment, high-pressure pumps, energy recovery, post-treatment).
- Source (operator reports, peer-reviewed papers, IDA or government data) and whether the figure is measured or design.

A short analysis should show which stages dominate the remaining gap.

## Known approaches

Elimelech and Phillip's analysis of seawater RO energy; operator disclosures; thermodynamic analysis of finite-time separation.

## Dead ends

Comparing a lab membrane's energy use, at low salinity and recovery, with a full plant's figure is misleading. Better membrane permeability alone yields limited savings because RO already operates near the osmotic pressure of the concentrate.
