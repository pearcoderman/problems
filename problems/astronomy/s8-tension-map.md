---
id: s8-tension-map
title: A sourced map of the S8 tension
field: astronomy
tier: groundwork
status: open
summary: Some lensing surveys found the universe's matter less clumpy than the CMB predicts; newer results disagree. Build a sourced, up-to-date table of every S8 measurement.
tags: [cosmology, weak lensing, measurement]
added: 2026-11-29
references:
  - Planck Collaboration (2018): cosmological parameters | https://arxiv.org/abs/1807.06209
  - DES Collaboration (2021): Dark Energy Survey Year 3 Results: Cosmological Constraints from Galaxy Clustering and Weak Lensing | https://arxiv.org/abs/2105.13549
  - Wright et al. (2025): KiDS-Legacy: Cosmological constraints from cosmic shear with the complete Kilo-Degree Survey | https://arxiv.org/abs/2503.19441
---
## The problem

$S_8 = \sigma_8 \sqrt{\Omega_m / 0.3}$ measures how clumpy matter is today. Planck's CMB data, assuming ΛCDM, predict a value of about 0.83. Several weak-lensing surveys (KiDS, DES, HSC) reported lower values, giving a tension usually quoted at 2–3σ. Later analyses, including the final KiDS-Legacy cosmic shear result (2025), found values closer to Planck. Whether there is a real tension is unclear, and the literature is scattered.

## Why it matters

A real low $S_8$ would point to new physics (for example dark matter interactions or massive neutrinos) or to stronger baryonic feedback than expected. A resolved one would show which systematics mattered.

## What counts as progress

This is a **groundwork** task. A useful attempt is a careful table with these columns:

- Survey or probe (cosmic shear, galaxy clustering plus lensing, cluster counts, CMB lensing, thermal SZ, redshift-space distortions), data release, year.
- $S_8$ value and uncertainty exactly as published, and whether it is the headline or an alternative analysis.
- Key analysis choices: scale cuts, baryonic feedback model, intrinsic alignment model, photometric redshift calibration.
- Link to the paper (arXiv or DOI) and the table or equation number where the value appears.

Then a short sourced summary of which systematics have been shown to shift $S_8$, and by how much.

## Known approaches

Comparing survey reanalyses on common settings (such as joint DES and KiDS reanalyses), CMB lensing from Planck and ACT, cluster counts from SPT and eROSITA, and simulation studies of baryonic effects on small scales.

## Dead ends

Values from different papers often assume different priors and scale cuts, so a table that mixes them without noting those choices misleads. Every number needs its own source.
