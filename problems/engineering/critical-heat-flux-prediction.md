---
id: critical-heat-flux-prediction
title: Can the boiling crisis be predicted from first principles?
field: engineering
tier: grand
status: open
summary: Past a critical heat flux, vapour blankets a boiling surface and its temperature jumps. Designers rely on fitted correlations, because no accepted theory predicts the limit across fluids and surfaces.
tags: [heat transfer, boiling, two-phase flow, nuclear engineering]
added: 2026-11-29
references:
  - Kandlikar (2001): A Theoretical Model to Predict Pool Boiling CHF Incorporating Effects of Contact Angle and Orientation | https://doi.org/10.1115/1.1409265
  - Liang and Mudawar (2018): Pool boiling critical heat flux (CHF) – Part 1: Review of mechanisms, models, and correlations | https://doi.org/10.1016/j.ijheatmasstransfer.2017.09.134
  - Wikipedia: Critical heat flux | https://en.wikipedia.org/wiki/Critical_heat_flux
---
## The problem

Boiling removes heat very effectively until the heat flux reaches a limit, the critical heat flux (CHF). Beyond it, bubbles merge into a vapour film that insulates the surface, and the surface temperature can rise by hundreds of degrees. Several mechanisms have been proposed for what sets the limit: instability of the vapour columns leaving the surface, drying of the thin liquid layer under large bubbles, crowding of bubbles, and failure of liquid to rewet dry spots. Each leads to a model that fits some data. None predicts CHF across fluids, pressures, surface textures, wettability, orientation and flow conditions without fitted constants.

## Why it matters

CHF sets the safe operating limit of nuclear fuel rods, power electronics, rocket engine cooling and high-power chips. Margins are set with empirical correlations and look-up tables that hold only inside the range of the experiments behind them.

## What counts as progress

- A model with no fitted constants that predicts pool-boiling CHF within a stated error for a public dataset spanning several fluids, pressures and surface conditions.
- Experiments that image the surface during the transition, with temperature and phase resolved in space and time, and that rule out one or more of the proposed mechanisms.
- Simulations that resolve bubble growth, the liquid layer beneath bubbles and contact-line motion, and reproduce measured CHF without tuning.
- A public, cleaned benchmark dataset with full reporting of surface roughness, wettability and heater properties.

## Known approaches

Hydrodynamic instability theory; force balances on a bubble at the contact line; dry-spot and rewetting models; percolation-style descriptions of bubble interaction; high-speed infrared and optical imaging; machine-learning fits to large datasets.

## Dead ends

Agreement with water at atmospheric pressure on a plain metal surface is a weak test, since nearly every model was tuned on that case. Machine-learned fits interpolate well and fail outside their data, which is where predictions are most needed. Enhancement reported on a textured surface often cannot be compared across labs, because surface ageing and heater size were not controlled.
