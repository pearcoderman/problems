---
id: navier-stokes-smoothness
title: Navier–Stokes existence and smoothness
field: mathematics
tier: grand
status: open
summary: Do smooth solutions of the three-dimensional incompressible Navier–Stokes equations exist for all time, or can they blow up from smooth initial data?
tags: [analysis, partial differential equations, fluid dynamics, Millennium Prize]
added: 2026-11-29
references:
  - Clay Mathematics Institute: Navier–Stokes equation | https://www.claymath.org/millennium/navier-stokes-equation/
  - Tao (2014): Finite time blowup for an averaged three-dimensional Navier-Stokes equation | https://arxiv.org/abs/1402.0290
  - Chen and Hou (2022): Stable nearly self-similar blowup of the 2D Boussinesq and 3D Euler equations with smooth data I: Analysis | https://arxiv.org/abs/2210.07191
---
## The problem

The incompressible Navier–Stokes equations
$$\partial_t u + (u \cdot \nabla) u = -\nabla p + \nu \Delta u, \qquad \nabla \cdot u = 0$$
describe viscous fluid flow. In three dimensions, given smooth, rapidly decaying (or periodic) initial velocity, does a smooth solution exist for all time? Or can the velocity become infinite in finite time? This is one of the Clay Millennium Prize Problems. In two dimensions global smoothness has long been known.

## Why it matters

The equations underpin fluid dynamics in engineering and physics. Proving they are well posed, or that they break down, would tell us whether the model is mathematically complete, and the techniques would affect much of nonlinear analysis.

## What counts as progress

- New regularity criteria that weaken the conditions under which smoothness is known (for example improving on the Caffarelli–Kohn–Nirenberg partial regularity theorem or endpoint Serrin-type criteria).
- Rigorous blowup results for model equations that are closer to true Navier–Stokes than existing ones.
- Computer-assisted proofs of singularity formation in related systems, with all code and interval arithmetic published.
- Formal verification of key known results (for example Leray's existence of weak solutions).

## Known approaches

Energy methods and Leray–Hopf weak solutions, partial regularity, critical-space well-posedness (Koch–Tataru), Tao's averaged-equation blowup construction, numerical searches for self-similar or nearly self-similar singularities, and computer-assisted proofs such as Chen and Hou's blowup for the 3D Euler equations with a boundary.

## Dead ends

Tao's averaged equation obeys the same energy identity as Navier–Stokes but blows up, so any proof of global regularity must use finer structure than the energy estimate and harmonic analysis alone. Weak solutions are not unique in some classes (Buckmaster and Vicol), so working only with very weak solutions will not settle the question.
