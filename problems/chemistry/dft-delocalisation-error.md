---
id: dft-delocalisation-error
title: Fixing delocalisation error in density functional theory
field: chemistry
tier: tractable
status: progress
summary: Common density functionals spread electrons out too much, causing errors in band gaps, barriers and charge transfer. Can a practical functional remove this error without breaking other properties?
tags: [quantum chemistry, DFT, electronic structure]
added: 2026-11-29
references:
  - Cohen, Mori-Sánchez and Yang (2008): Insights into current limitations of density functional theory | https://doi.org/10.1126/science.1158722
  - Medvedev et al. (2017): Density functional theory is straying from the path toward the exact functional | https://doi.org/10.1126/science.aah5975
  - Wikipedia: Density functional theory | https://en.wikipedia.org/wiki/Density_functional_theory
---
## The problem

Density functional theory (DFT) is the workhorse of computational chemistry and materials science, but the exact exchange–correlation functional is unknown and approximations are used. Most widely used functionals suffer from delocalisation error (closely related to self-interaction error): the energy curves wrongly as a function of fractional electron number, rather than being piecewise linear as the exact functional requires.

Consequences include underestimated band gaps and reaction barriers, overly delocalised charges and radicals, poor descriptions of charge-transfer excitations, and wrong dissociation of ions such as H₂⁺. A related failure, static correlation error, affects stretched bonds and many transition-metal systems.

## Why it matters

Errors of this kind decide whether DFT predicts the right catalyst mechanism, battery voltage or semiconductor gap. Fixing them would make high-throughput materials and molecule screening more trustworthy.

## What counts as progress

- A functional of practical cost that satisfies the fractional-charge (piecewise linearity) condition to a stated tolerance and keeps accuracy on standard benchmarks such as GMTKN55.
- Demonstrations that it improves predictions of experimentally measured properties known to suffer from delocalisation error.
- Rigorous tests of new machine-learned functionals on exact constraints, not only on benchmark energies.

## Known approaches

Hybrid and range-separated hybrid functionals; DFT+U; localised orbital scaling corrections; Koopmans-compliant functionals; self-interaction corrections such as Perdew–Zunger; machine-learned functionals trained with fractional-charge data (for example DM21).

## Dead ends

Medvedev and colleagues argued that some modern functionals tuned to energies give worse electron densities, showing that benchmark energy accuracy alone is not evidence of approaching the exact functional. Perdew–Zunger self-interaction correction often worsens properties near equilibrium.
