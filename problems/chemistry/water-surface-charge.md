---
id: water-surface-charge
title: Is the surface of pure water acidic or basic?
field: chemistry
tier: tractable
status: open
summary: Bubbles and oil drops in water carry negative charge, often credited to hydroxide at the surface, while simulations and surface spectroscopy suggest hydronium is enriched there instead. Which is right?
tags: [physical chemistry, interfaces, water, electrokinetics]
added: 2026-11-29
references:
  - Buch et al. (2007): Water surface is acidic | https://doi.org/10.1073/pnas.0611285104
  - Beattie, Djerdjev, Warr (2009): The surface of neat water is basic | https://doi.org/10.1039/b805266b
  - Wikipedia: Zeta potential | https://en.wikipedia.org/wiki/Zeta_potential
---
## The problem

Air bubbles and oil droplets in pure water move in an electric field as if negatively charged, and the charge falls toward zero only in acidic solutions. The common interpretation is that hydroxide ions adsorb strongly at hydrophobic surfaces, making the interface basic; Beattie and colleagues argued this case from electrophoresis and titrations of oil-in-water emulsions.

Molecular simulations and several surface-sensitive spectroscopy experiments point the other way: hydronium ions tend to sit at the surface, while hydroxide shows little or no enrichment there. Buch and colleagues titled their 2007 paper "Water surface is acidic". Other explanations of the negative charge have been put forward, including trace surface-active impurities (for example fatty acids or carbonate), and a small charge transfer between water molecules at the interface.

The two lines of evidence also measure different things: electrokinetic experiments see a charge at a shear plane some distance from the surface, while spectroscopy and simulations look at the outermost molecular layers.

## Why it matters

The charge on water–air and water–oil interfaces affects the stability of emulsions and foams, atmospheric aerosol chemistry, the claims of special chemistry in microdroplets, and the interpretation of surface pH.

## What counts as progress

- An electrokinetic measurement on an interface whose surfactant contamination is measured and controlled to a stated level, showing whether the negative charge survives as purity improves.
- A surface-specific spectroscopic measurement that directly detects (or rules out) hydroxide enrichment, with a calibrated detection limit.
- A single model that reproduces both the zeta-potential data and the spectroscopic data quantitatively, including the pH at which the charge vanishes.

## Known approaches

Electrophoresis of bubbles and emulsion droplets; vibrational sum-frequency generation and second-harmonic generation spectroscopy; X-ray photoelectron spectroscopy of liquid jets; classical and ab initio molecular dynamics with explicit hydronium and hydroxide; studies of how the charge depends on pH, salt and deliberate contaminants.

## Dead ends

Electrophoretic mobility alone can't distinguish adsorbed hydroxide from adsorbed impurities, since both give a negative charge. Simulations with non-polarisable force fields can misplace ions at interfaces, so a single force field's result should be checked against other models. Concluding that the surface is "acidic" or "basic" from one kind of measurement ignores that the methods probe different depths.
