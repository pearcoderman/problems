---
id: crystal-structure-prediction
title: Predicting crystal structures of organic molecules
field: chemistry
tier: tractable
status: progress
summary: Given a molecule, which crystal structures will it form, and which is most stable? Blind tests show steady progress, but ranking polymorphs and handling flexible molecules remains hard.
tags: [crystallography, polymorphism, computational chemistry, pharmaceuticals]
added: 2026-11-29
references:
  - Reilly et al. (2016): Report on the sixth blind test of organic crystal structure prediction methods | https://doi.org/10.1107/S2052520616007447
  - Wikipedia: Crystal structure prediction | https://en.wikipedia.org/wiki/Crystal_structure_prediction
---
## The problem

Molecules can pack into many different crystal arrangements (polymorphs), and the energy differences between them are often only a few kJ/mol. Crystal structure prediction (CSP) aims to generate plausible packings from the molecular diagram alone and rank them by stability. The Cambridge Crystallographic Data Centre has run blind tests since 1999 in which groups predict structures before they are revealed.

Methods now often find the observed structure among the low-energy candidates for rigid small molecules. Problems remain for flexible molecules, salts, hydrates and multi-component crystals, and ranking is unreliable because free-energy differences at finite temperature are smaller than typical errors. Predicted landscapes also contain many low-energy structures that are never observed.

## Why it matters

An unexpected, more stable polymorph can change a drug's solubility and bioavailability, as with ritonavir. Reliable CSP would reduce such risks and help design pigments, organic semiconductors and other molecular materials.

## What counts as progress

- Correct top-ranked predictions in blind tests for flexible or multi-component targets.
- Free-energy rankings including thermal and entropic effects that agree with measured relative stabilities across a benchmark set.
- Explanations of why many predicted low-energy structures are not observed (kinetics, nucleation), with predictive criteria.

## Known approaches

Random and quasi-random structure generation with force fields; dispersion-corrected DFT reranking; machine-learned potentials; lattice-dynamics free energies; kinetics-aware methods.

## Dead ends

Ranking by lattice energy alone misorders polymorphs in many cases. Force fields fitted for single molecules can mistreat intermolecular packing. Claims of success based on finding the observed structure somewhere in a long candidate list, rather than ranked first, overstate predictive power.
