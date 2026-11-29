---
id: glass-transition
title: The nature of the glass transition
field: chemistry
tier: grand
status: open
summary: When a liquid is cooled into a glass, its viscosity rises by many orders of magnitude with almost no visible change in structure. Is there an underlying phase transition?
tags: [physical chemistry, soft matter, statistical mechanics, amorphous materials]
added: 2026-11-29
references:
  - Debenedetti, Stillinger (2001): Supercooled liquids and the glass transition | https://doi.org/10.1038/35065704
  - Berthier, Biroli (2011): Theoretical perspective on the glass transition and amorphous materials | https://doi.org/10.1103/RevModPhys.83.587
  - Wikipedia: Glass transition | https://en.wikipedia.org/wiki/Glass_transition
---
## The problem

Cool many liquids fast enough to avoid crystallising and their relaxation time grows enormously, from picoseconds to longer than any experiment, over a modest temperature range. Below the glass transition temperature $T_g$ the material behaves as a solid, yet its structure looks like a frozen liquid. Is this slowdown purely kinetic, or is it controlled by a genuine thermodynamic transition (for example an "ideal glass" state at the Kauzmann temperature where the extrapolated excess entropy would vanish)? And why do growing timescales appear with so little growth in obvious structural length scales? In 1995 Philip Anderson called it perhaps the deepest and most interesting unsolved problem in solid state theory.

## Why it matters

Glasses are everywhere: window and optical glass, polymers, amorphous pharmaceuticals, metallic glasses, and vitrified biological samples. A predictive theory would guide the design of stable glasses and explain the slow aging of amorphous materials.

## What counts as progress

- A measurement or simulation that distinguishes between leading theories, for example by detecting (or ruling out) a growing static correlation length near $T_g$.
- Equilibrium simulations of model glass-formers at temperatures closer to the experimental $T_g$, with checked equilibration, using methods such as swap Monte Carlo.
- Quantitative predictions of relaxation times from structure alone that hold across several materials.
- Clear tests of the Kauzmann entropy crisis using ultrastable vapour-deposited glasses.

## Known approaches

Random first-order transition theory and mean-field theory (exact in infinite dimensions), dynamical facilitation and kinetically constrained models, mode-coupling theory (good for early slowing but predicts a spurious transition), frustration-limited domains, and the potential energy landscape picture. Experimental tools include dielectric spectroscopy, calorimetry, and ultrastable glasses made by vapour deposition.

## Dead ends

Mode-coupling theory's predicted divergence at $T_c$ is not observed; it is now read as a crossover. Fitting relaxation data alone can't discriminate between theories, because several functional forms (Vogel–Fulcher–Tammann, parabolic, others) fit the same data over the accessible range. An attempt should name a prediction where theories differ.
