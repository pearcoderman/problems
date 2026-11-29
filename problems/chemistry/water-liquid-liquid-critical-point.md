---
id: water-liquid-liquid-critical-point
title: Does supercooled water have a second critical point?
field: chemistry
tier: tractable
status: progress
summary: Water's anomalies may come from a liquid–liquid critical point deep in the supercooled region. Simulations support it; is there decisive experimental proof in real water?
tags: [physical chemistry, water, phase transitions, supercooled liquids]
added: 2026-11-29
references:
  - Poole, Sciortino, Essmann, Stanley (1992): Phase behaviour of metastable water | https://doi.org/10.1038/360324a0
  - Gallo et al. (2016): Water, a tale of two liquids | https://doi.org/10.1021/acs.chemrev.5b00750
  - Debenedetti, Sciortino, Zerze (2020): Second critical point in two realistic models of water | https://doi.org/10.1126/science.abb9796
  - Kim et al. (2020): Experimental observation of the liquid-liquid transition in bulk supercooled water under pressure | https://doi.org/10.1126/science.abb9385
---
## The problem

Water's density maximum at 4 °C, and the rise in its compressibility and heat capacity on cooling, are anomalous. In 1992 Poole and colleagues proposed, from simulations, that supercooled water has two distinct liquid phases (high- and low-density) separated by a first-order transition that ends at a liquid–liquid critical point. The anomalies at ordinary temperatures would then be the far tails of that critical point. The trouble is that the proposed point lies in "no man's land", roughly between 150 K and 230 K, where bulk water crystallises almost instantly.

## Why it matters

It would give a unified explanation of water's thermodynamics, with consequences for the physics of other tetrahedral liquids (silicon, silica) and for the behaviour of water in confinement, in cells and in the atmosphere.

## What counts as progress

- An experiment in bulk water that locates the critical point (temperature and pressure) with stated uncertainties, or shows convincingly that it doesn't exist.
- Independent replication of the 2020 X-ray laser results (Kim et al.), which reported a liquid–liquid transition in evaporatively cooled droplets under pressure.
- Equations of state fitted to experimental data that predict new measurable quantities near the region, then tested.
- Machine-learned or ab initio water models showing the same behaviour, with the critical point located by finite-size scaling.

## Known approaches

Molecular simulations: Debenedetti, Sciortino and Zerze (2020) located critical points in the TIP4P/2005 and TIP4P/Ice models with careful free-energy methods. Experiments: ultrafast X-ray scattering on micron-sized droplets, pressurised emulsions, studies of amorphous ice transitions (low- and high-density amorphous ice), and confined water.

## Dead ends

Water confined in nanopores avoids freezing but the confinement may change the behaviour, so confined results alone don't settle bulk water. The ST2 water model was the subject of a long dispute over whether its apparent liquid–liquid transition was real or an artefact of slow crystallisation; the dispute turned on simulation methodology. Any new simulation should report equilibration checks, the treatment of crystallisation, and finite-size analysis.
