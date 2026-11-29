---
id: galactic-center-excess-evidence-map
title: An evidence map of the Galactic Centre gamma-ray excess
field: astronomy
tier: groundwork
status: open
summary: Fermi data show extra GeV gamma rays from the inner Milky Way. Dark matter annihilation and unresolved millisecond pulsars both fit, and analyses disagree. Map every analysis, its method and its conclusion.
tags: [gamma rays, dark matter, pulsars, Fermi, evidence map]
added: 2026-11-29
references:
  - Hooper and Goodenough (2011): Dark Matter Annihilation in The Galactic Center As Seen by the Fermi Gamma Ray Space Telescope | https://arxiv.org/abs/1010.2752
  - Bartels, Krishnamurthy and Weniger (2016): Strong support for the millisecond pulsar origin of the Galactic center GeV excess | https://arxiv.org/abs/1506.05104
  - Lee et al. (2016): Evidence for Unresolved Gamma-Ray Point Sources in the Inner Galaxy | https://arxiv.org/abs/1506.05124
  - Leane and Slatyer (2019): Revival of the Dark Matter Hypothesis for the Galactic Center Gamma-Ray Excess | https://arxiv.org/abs/1904.08430
---
## The problem

After subtracting models of known gamma-ray emission, data from the Fermi Large Area Telescope show an excess of photons around 1–3 GeV from a roughly spherical region around the Galactic Centre. Its spectrum and shape were found to be consistent with annihilating dark matter particles of a few tens of GeV. A population of unresolved millisecond pulsars, concentrated in the Galactic bulge, could also produce it.

Statistical methods that look for "photon clustering" (non-Poissonian template fitting and wavelet analyses) were taken in 2015–16 as evidence for point sources, but later work showed that mismodelled diffuse emission can bias these methods. Analyses also disagree on whether the excess follows a spherical dark-matter-like profile or the boxy, bar-shaped stellar bulge. Results depend heavily on the model of diffuse Galactic emission, and the literature is large and scattered.

## Why it matters

A confirmed dark matter signal would be one of the most important results in physics. A pulsar origin would reveal a large hidden population of old neutron stars in the bulge. Either way, the case shows how strongly conclusions can depend on background modelling.

## What counts as progress

This is a **groundwork** task. The deliverable is a table with one row per analysis, with these columns:

- paper, year, Fermi data span and event class;
- region of interest and energy range;
- diffuse emission model and how its uncertainty was handled;
- method (template fitting, non-Poissonian template fitting, wavelets, machine learning, image reconstruction);
- preferred spatial morphology (spherical, bulge or bar, other) and the stated significance;
- stated conclusion about the origin, quoted exactly;
- related constraints the authors cite: dwarf galaxy limits, radio or X-ray pulsar searches, antiproton data.

A short summary should group analyses by method and diffuse model, and note which conclusions survive changes of background model.

## Known approaches

Starting from the papers above, the Fermi-LAT collaboration's own Galactic Centre analyses, and reviews; following citing papers; noting complementary tests such as searches for bulge pulsars with radio telescopes.

## Dead ends

Treating the stated significance of different analyses as comparable when they use different background models. Counting a fit that "is consistent with" dark matter as evidence against pulsars, or the reverse.
