---
id: turbulence-theory
title: A predictive theory of fluid turbulence
field: physics
tier: grand
status: open
summary: Turbulence is everywhere, from coffee to galaxies, yet we cannot predict its statistics from the equations of motion. Can its intermittency exponents be derived from first principles?
tags: [fluid dynamics, statistical physics, nonlinear dynamics]
added: 2026-11-29
references:
  - Isett (2016): A Proof of Onsager's Conjecture | https://arxiv.org/abs/1608.08301
  - Wikipedia: Turbulence | https://en.wikipedia.org/wiki/Turbulence
---
## The problem

The Navier–Stokes equations describe fluids well, but at high Reynolds number they produce turbulence: chaotic eddies over a huge range of scales. Kolmogorov's 1941 theory predicts that velocity differences across a distance $r$ scale so that the structure functions behave as $\langle |\delta v(r)|^p \rangle \propto r^{\zeta_p}$ with $\zeta_p = p/3$. Experiments and simulations show $\zeta_p$ departs from $p/3$ for larger $p$ (intermittency). No theory derives the measured exponents from the equations. Engineering relies on closure models with tuned constants that fail outside the flows they were tuned on.

## Why it matters

Turbulence controls drag on aircraft and ships, mixing in the oceans and atmosphere, combustion, and star formation. A predictive theory would replace a great deal of empirical modelling. (Whether smooth solutions of the 3D Navier–Stokes equations always exist is a separate mathematics problem.)

## What counts as progress

- A derivation of the anomalous exponents $\zeta_p$, or of a related universal quantity, from the Navier–Stokes equations with controlled approximations, matching high-resolution simulation data.
- A rigorous proof of anomalous dissipation (energy dissipation that stays finite as viscosity goes to zero) for a physically relevant class of solutions.
- A closure model with no flow-specific tuning that predicts a benchmark flow it was not calibrated on, with published code and data.

## Known approaches

Kolmogorov–Obukhov refined similarity, multifractal models, field-theoretic renormalisation group methods, shell models, the exactly solvable case of passive scalar turbulence (Kraichnan model), convex integration results on the Euler equations (Isett's proof of Onsager's conjecture), and data-driven closures trained on direct numerical simulations.

## Dead ends

Perturbation theory in the Reynolds number diverges. Machine-learned closures often fail to generalise to new geometries; claims need out-of-distribution tests.
