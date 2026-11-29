---
id: enzyme-catalytic-power
title: The origin of enzymes' catalytic power
field: chemistry
tier: grand
status: open
summary: Enzymes speed some reactions by factors up to around 10^17. How much comes from electrostatic preorganisation and how much, if any, from protein dynamics or tunnelling?
tags: [enzymology, catalysis, biophysics, computational chemistry]
added: 2026-11-29
references:
  - Warshel et al. (2006): Electrostatic basis for enzyme catalysis | https://doi.org/10.1021/cr0503106
  - Radzicka and Wolfenden (1995): A proficient enzyme | https://doi.org/10.1126/science.7809611
  - Wikipedia: Enzyme catalysis | https://en.wikipedia.org/wiki/Enzyme_catalysis
---
## The problem

Some enzymes accelerate reactions enormously compared with the uncatalysed reaction in water; orotidine 5'-phosphate decarboxylase is a famous example with an estimated rate enhancement of about $10^{17}$. Textbooks list many contributing factors: transition-state stabilisation, ground-state destabilisation, proximity and orientation, general acid–base catalysis, desolvation, quantum tunnelling and coupled protein motions.

Arieh Warshel and others argue that most of the effect comes from electrostatic preorganisation: the active site is already arranged to stabilise the transition state's charge distribution, so it pays less reorganisation energy than water. Others argue that protein dynamics on various timescales, or promoting vibrations that enhance hydrogen tunnelling, contribute directly to catalysis. The debate partly turns on definitions of "dynamical effects" and on how to compare enzyme and reference reactions fairly.

## Why it matters

Designing enzymes from scratch for new reactions remains hard: designed enzymes usually start far slower than natural ones and need directed evolution. Knowing what really makes enzymes fast would guide design.

## What counts as progress

- Calculations that reproduce measured rate enhancements for several enzymes and decompose them into contributions, with the decomposition shown to be robust to method choices.
- Experiments that cleanly test dynamical proposals, for example heavy-enzyme isotope substitution, with an agreed interpretation.
- Designed enzymes reaching natural-like efficiency guided explicitly by one theory.

## Known approaches

QM/MM free-energy simulations and empirical valence bond methods; kinetic isotope effects and their temperature dependence; heavy-enzyme studies; vibrational Stark spectroscopy of active-site electric fields; computational enzyme design.

## Dead ends

Arguments based on whether motions "couple" to the reaction coordinate without a precise definition have produced long disagreements without resolution. Comparing enzyme rates with a poorly chosen reference reaction can make any single factor look decisive.
