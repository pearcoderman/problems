---
id: artificial-photosynthesis-efficiency-table
title: A records table for solar fuel efficiency
field: chemistry
tier: groundwork
status: open
summary: Solar-to-hydrogen and solar-to-carbon-fuel efficiencies are reported with incompatible methods. Build a sourced records table, like NREL's solar cell chart, with stability and measurement details.
tags: [solar fuels, water splitting, CO2 reduction, benchmarking]
added: 2026-11-29
references:
  - Jia et al. (2016): Solar water splitting by photovoltaic-electrolysis with a solar-to-hydrogen efficiency over 30% | https://doi.org/10.1038/ncomms13237
  - Nishiyama et al. (2021): Photocatalytic solar hydrogen production from water on a 100-m2 scale | https://doi.org/10.1038/s41586-021-03907-3
  - Wikipedia: Artificial photosynthesis | https://en.wikipedia.org/wiki/Artificial_photosynthesis
---
## The problem

Artificial photosynthesis uses sunlight to make fuels, such as hydrogen from water or carbon compounds from CO₂. Devices range from photovoltaic cells wired to electrolysers, to integrated photoelectrochemical cells, to suspended photocatalyst particles and panels. Reported efficiencies span orders of magnitude, reflecting genuinely different approaches but also different definitions: some use an applied bias, sacrificial reagents or concentrated light; some quote quantum yield at one wavelength rather than solar-to-fuel efficiency; device areas and test durations vary widely.

Unlike solar cells, which have NREL's certified efficiency chart, there is no single widely used, sourced records table for solar fuels.

## Why it matters

Funding and comparisons depend on efficiency and stability. A clear table would show which approaches are closest to practical and which claims rest on favourable test conditions.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per reported record or notable result, grouped by category (PV-electrolysis, integrated photoelectrochemical, particulate photocatalyst, CO₂-to-fuel):

- Product, solar-to-fuel efficiency and how it was calculated, citation.
- Illumination (AM1.5G, intensity, concentration), illuminated area.
- Whether external bias or sacrificial reagents were used; whether products were measured directly (for example by gas chromatography) or inferred from current.
- Stability: duration and efficiency loss.
- Independent certification or reproduction, if any.

A short note should define the categories and flag results that don't meet standard reporting protocols.

## Known approaches

Published reporting protocols for solar-to-hydrogen efficiency; benchmark compilations in reviews; outdoor field tests of photocatalyst panels.

## Dead ends

Efficiencies with sacrificial electron donors or applied bias are not solar-to-fuel efficiencies and should be listed separately. Faradaic efficiency inferred from current alone can overstate product formation.
