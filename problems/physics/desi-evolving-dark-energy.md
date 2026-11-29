---
id: desi-evolving-dark-energy
title: Is dark energy evolving? An evidence map
field: physics
tier: groundwork
status: open
summary: DESI's baryon acoustic oscillation results, combined with supernovae and the CMB, prefer dark energy that changes over time. Build a sourced table of each data combination and its significance.
tags: [cosmology, dark energy, measurement]
added: 2026-11-29
references:
  - DESI Collaboration (2024): DESI 2024 VI: Cosmological Constraints from the Measurements of Baryon Acoustic Oscillations | https://arxiv.org/abs/2404.03002
  - DESI Collaboration (2025): DESI DR2 Results II: Measurements of Baryon Acoustic Oscillations and Cosmological Constraints | https://arxiv.org/abs/2503.14738
---
## The problem

In standard cosmology dark energy is a cosmological constant, with equation of state $w = -1$ at all times. The Dark Energy Spectroscopic Instrument (DESI) first-year (2024) and DR2 (2025) analyses, combined with CMB data and type Ia supernova samples, prefer a model in which $w$ evolves (parametrised as $w(a) = w_0 + w_a(1-a)$). The reported preference varies with the supernova sample, from under 3σ to around 4σ in DR2. Whether this is real evolution, a statistical fluctuation, or a systematic in one data set is open.

## Why it matters

Evolving dark energy would rule out a pure cosmological constant and point to a dynamical field, with large consequences for fundamental physics and the future of the universe.

## What counts as progress

This is a **groundwork** task. A useful attempt is a table, one row per published constraint:

- Data combination (for example DESI BAO + CMB + Pantheon+, + Union3, + DES-SN5YR), data release, year.
- Best-fit $w_0$ and $w_a$ with uncertainties, and the significance of the preference over ΛCDM, exactly as published.
- Priors and parametrisation used.
- Link (arXiv or DOI) and table number.

Then a short sourced section on tests of robustness: supernova calibration differences between samples, alternative parametrisations, the role of the neutrino mass prior, and independent BAO data. Every number must trace to a primary source.

## Known approaches

Reanalyses with different supernova samples and CMB likelihoods, non-parametric reconstructions of $w(z)$, physical quintessence models, and forecasts for Euclid, Rubin and later DESI releases.

## Dead ends

The $w_0 w_a$ fits sometimes imply $w < -1$ at some epochs ("phantom crossing"), which many simple models can't produce; treat the parametrisation as a description, not a physical model. Mixing results from different releases without saying so causes confusion.
