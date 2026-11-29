---
id: thermoelectric-zt-reproducibility
title: An audit of reported thermoelectric figures of merit
field: engineering
tier: groundwork
status: open
summary: Record thermoelectric zT values combine several hard measurements, and round-robin tests show large spreads. Audit high reported zT values against independent reproductions.
tags: [thermoelectrics, reproducibility, measurement, materials]
added: 2026-11-29
references:
  - Alleno et al. (2015): A round robin test of the uncertainty on the measurement of the thermoelectric dimensionless figure of merit of Co0.97Ni0.03Sb3 | https://doi.org/10.1063/1.4905250
  - Zhao et al. (2014): Ultralow thermal conductivity and high thermoelectric figure of merit in SnSe crystals | https://doi.org/10.1038/nature13184
  - Wikipedia: Thermoelectric materials | https://en.wikipedia.org/wiki/Thermoelectric_materials
---
## The problem

A thermoelectric material's efficiency is summarised by the dimensionless figure of merit $zT = S^2 \sigma T / \kappa$, combining the Seebeck coefficient $S$, electrical conductivity $\sigma$ and thermal conductivity $\kappa$. Each is measured separately, often on different samples, instruments and directions, and thermal conductivity is especially error-prone (it is often derived from diffusivity, heat capacity and density). Round-robin studies across laboratories have found substantial spread in measured $zT$ for the same material.

Some headline values have been revisited: for example, the thermal conductivity of SnSe has been debated in later work on polycrystalline and single-crystal samples. A clear picture of which record claims have been independently reproduced does not exist in one place.

## Why it matters

Thermoelectric generators and coolers could recover waste heat and cool electronics without moving parts. Research funding follows record zT claims; inflated values distort where effort goes.

## What counts as progress

This is a **groundwork** task. The deliverable is a table of materials reported with peak $zT$ above about 1.5 (or another stated threshold), with one row per claim:

- Material, form (single crystal, polycrystal, film), reported peak $zT$ and temperature, citation.
- How each of $S$, $\sigma$ and $\kappa$ was measured, on the same sample or not, and in the same direction.
- Whether heat capacity was measured or assumed (for example Dulong–Petit).
- Independent reproductions, their values and citations; whether a device efficiency was measured.
- A short verdict: reproduced, partly reproduced, disputed or not yet tested.

A summary should list common sources of overestimation found.

## Known approaches

Round-robin interlaboratory tests, consistency checks via the Harman method, and device-level efficiency measurement.

## Dead ends

Combining $\kappa$ measured perpendicular to the pressing direction with $\sigma$ measured parallel to it can inflate $zT$ in anisotropic samples; rows should flag this.
