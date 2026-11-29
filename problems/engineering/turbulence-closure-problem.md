---
id: turbulence-closure-problem
title: The turbulence closure problem in engineering simulation
field: engineering
tier: grand
status: open
summary: Engineers cannot afford to simulate every eddy, so they model the effect of turbulence. No model yet predicts separated and transitional flows reliably across cases.
tags: [fluid mechanics, turbulence, CFD, modelling]
added: 2026-11-29
references:
  - Wikipedia: Turbulence modeling | https://en.wikipedia.org/wiki/Turbulence_modeling
  - Duraisamy, Iaccarino and Xiao (2019): Turbulence modeling in the age of data | https://arxiv.org/abs/1804.00183
  - Slotnick et al. (2014): CFD Vision 2030 Study, a path to revolutionary computational aerosciences | https://ntrs.nasa.gov/citations/20140003093
---
## The problem

The Navier–Stokes equations describe turbulent flow well, but resolving every scale of motion around a full aircraft, ship or turbine at realistic Reynolds numbers is far beyond today's computers. Engineers instead solve averaged equations (RANS) or filtered ones (LES). Averaging introduces new unknowns, the Reynolds stresses, and these must be "closed" with a model. This is the closure problem.

Decades of models (mixing length, $k$–$\varepsilon$, $k$–$\omega$ SST, Spalart–Allmaras, Reynolds-stress models) work well for attached boundary layers they were tuned on, but disagree with each other and with experiment for smooth-body separation, laminar–turbulent transition, strong curvature, swirl and shock–boundary-layer interaction.

## Why it matters

Aircraft certification, wind-farm layout, combustor design, heat exchangers and weather-sensitive structures all rely on turbulence models. NASA's CFD Vision 2030 study named the inability to predict separated flows as a key barrier to replacing wind-tunnel and flight tests with simulation.

## What counts as progress

- A closure (physics-based, data-driven or hybrid) that improves predictions on standard separated-flow benchmarks (for example the NASA wall-mounted hump or periodic hills) **and** does not degrade results on flows it was not trained on.
- Rigorous uncertainty estimates for existing models on a public benchmark set.
- Theoretical results on what any one-point closure can and cannot represent.

## Known approaches

Eddy-viscosity and Reynolds-stress transport models; hybrid RANS–LES methods such as detached-eddy simulation; wall-modelled LES; and machine-learned corrections to RANS terms trained on high-fidelity data.

## Dead ends

Data-driven corrections trained on one flow class have often failed to generalise to others, sometimes making attached-flow predictions worse. Tuning model constants case by case improves one benchmark at the cost of predictive power; a new closure should be tested on held-out flows.
