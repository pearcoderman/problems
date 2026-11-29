---
id: friction-from-first-principles
title: Predicting the friction coefficient from first principles
field: engineering
tier: grand
status: open
summary: Friction coefficients are still measured, not predicted. Can we compute macroscopic friction between real surfaces from their atomic structure, roughness and chemistry?
tags: [tribology, contact mechanics, multiscale modelling]
added: 2026-11-29
references:
  - Vanossi et al. (2013): Colloquium, modeling friction: from nanoscale to mesoscale | https://doi.org/10.1103/RevModPhys.85.529
  - Wikipedia: Friction | https://en.wikipedia.org/wiki/Friction
---
## The problem

Amontons' laws, that friction is proportional to load and independent of apparent contact area, are taught in school and hold surprisingly well. Yet nobody can take two real surfaces, describe them, and predict their friction coefficient to within, say, 20% without measuring it.

The difficulty is that friction couples many scales at once: atomic bonding and wear at contacting asperities, roughness spanning nanometres to millimetres, adsorbed water and contaminants, tribochemical films that form during sliding, plastic deformation and heating. Small changes in any of these can change the result substantially.

## Why it matters

Friction and wear cost a large share of energy in machines and vehicles. Brakes, bearings, seals, tyres, joints, earthquake faults and micro-devices are all designed around friction values found by trial and error. A predictive theory would let engineers design surfaces rather than test them.

## What counts as progress

- A model that predicts measured friction for a well-characterised material pair (with stated roughness, environment and load) before the measurement is published, with error bars.
- Clear demonstrations linking atomistic simulations of single contacts to macroscopic friction through rough-surface contact mechanics.
- Open datasets of carefully characterised surfaces with repeated friction measurements across labs.

## Known approaches

Prandtl–Tomlinson and Frenkel–Kontorova models; molecular dynamics of sliding contacts; Greenwood–Williamson and Persson theories of rough contact; structural superlubricity studies in layered materials; rate-and-state friction laws used in geophysics.

## Dead ends

Atomistic simulations reach only nanoseconds and nanometres, with sliding speeds far above experiment, so direct comparison is hard. Empirical rate-and-state laws fit data well but contain fitted parameters and do not predict them.
