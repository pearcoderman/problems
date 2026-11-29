---
id: granular-flow-constitutive-law
title: A general constitutive law for granular flow
field: engineering
tier: grand
status: open
summary: Sand, grain, powders and ores flow like a liquid one moment and jam like a solid the next. No single set of equations predicts both behaviours, and the transitions between them, across real equipment.
tags: [granular materials, rheology, powders, continuum mechanics]
added: 2026-11-29
references:
  - Jop, Forterre and Pouliquen (2006): A constitutive law for dense granular flows | https://doi.org/10.1038/nature04801
  - Kamrin and Koval (2012): Nonlocal constitutive relation for steady granular flow | https://doi.org/10.1103/PhysRevLett.108.178301
  - Wikipedia: Granular material | https://en.wikipedia.org/wiki/Granular_material
---
## The problem

Granular materials are collections of solid grains that interact by contact and friction. Depending on how fast they are sheared and how tightly packed they are, they behave as a solid (a sand pile at rest), a dense liquid (sand pouring from a hopper) or a dilute gas (grains bouncing in a fluidised bed). Engineers need continuum equations, like the Navier–Stokes equations for fluids, to simulate silos, chutes, mixers, landslides and pharmaceutical powder lines.

The dense-flow "$\mu(I)$" rheology relates an effective friction coefficient to a dimensionless shear rate, the inertial number $I$, and predicts many steady flows well. But it is known to be ill-posed for some parameter ranges, it fails near the jamming transition and in slow, creeping flows, and it does not capture size effects such as the dependence of the angle at which a thin layer stops flowing on the layer thickness. Nonlocal models add a length scale to fix some of these failures. Cohesion, moisture, non-spherical grains, wide size distributions and the interstitial fluid make things harder still, and no framework covers the solid, liquid and gas regimes together.

## Why it matters

Granular handling is a large part of mining, agriculture, chemicals, food and pharmaceuticals. Silo failures, blocked hoppers, segregated powder blends and poor scale-up from pilot plants are routine problems, and are usually solved by trial and error. Geophysical flows such as debris flows and avalanches pose the same modelling question.

## What counts as progress

- A continuum model that is mathematically well-posed across the dense regime and reproduces, with one set of material parameters, the standard benchmark flows (plane shear, inclined plane including thin-layer stopping, annular shear, silo discharge) as checked against experiments or discrete element simulations.
- A quantified extension to one hard case, such as cohesive powders or strongly polydisperse mixtures, validated on flows not used for calibration.
- Predictions for an industrial-scale geometry (for example a full-scale hopper discharge rate and flow pattern) that are made before the measurement and then compared.

## Known approaches

Kinetic theory for rapid dilute flows; the $\mu(I)$ rheology and its regularisations; nonlocal granular fluidity models; critical-state soil mechanics for quasi-static deformation; and discrete element method simulations used both as virtual experiments and to fit continuum laws.

## Dead ends

Fitting a model separately to each flow and then calling it general. Discrete element simulations with idealised spherical grains are not a substitute for experiments on real particles; results tuned to spheres often transfer poorly. Simply running larger discrete element simulations does not remove the need for a continuum law at plant scale.
