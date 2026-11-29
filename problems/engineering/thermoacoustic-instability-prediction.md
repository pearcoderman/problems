---
id: thermoacoustic-instability-prediction
title: Predicting thermoacoustic instability in combustors
field: engineering
tier: grand
status: open
summary: Flames and sound waves can feed each other until a gas turbine or rocket engine shakes itself apart. Engineers still cannot reliably predict at the design stage which combustors will do this.
tags: [combustion, acoustics, gas turbines, rockets]
added: 2026-11-29
references:
  - Poinsot (2017): Prediction and control of combustion instabilities in real engines | https://doi.org/10.1016/j.proci.2016.05.007
  - Juniper and Sujith (2018): Sensitivity and nonlinearity of thermoacoustic oscillations | https://doi.org/10.1146/annurev-fluid-122316-045125
  - Wikipedia: Combustion instability | https://en.wikipedia.org/wiki/Combustion_instability
---
## The problem

When the heat released by a flame fluctuates in step with pressure waves in the combustion chamber, it can add energy to the sound field (the Rayleigh criterion). The oscillation grows until nonlinear effects limit it, often at amplitudes high enough to damage hardware, blow out the flame or cause flashback. The phenomenon has troubled liquid rocket engines since the 1950s and became a central problem for low-emission lean premixed gas turbines, which are especially prone to it.

Prediction is hard because the outcome depends on small details. The flame's response to acoustic forcing (its flame transfer or describing function) depends on fuel, flow and geometry; acoustic boundary conditions and damping are uncertain; and the stability margin is very sensitive to small changes, so that a minor redesign or a change of fuel can make a stable engine unstable. Hydrogen and hydrogen blends, with faster and more compact flames, add new uncertainty.

## Why it matters

Instabilities found late in testing cost manufacturers years of redesign and are a main barrier to burning hydrogen in existing gas turbines. In rockets they have caused engine losses. A reliable prediction method would cut testing and widen the range of fuels and operating points engines can use.

## What counts as progress

- Blind predictions, made before testing, of which operating points of a full annular or multi-injector combustor are unstable, with frequencies and limit-cycle amplitudes, compared afterwards with measurements.
- Flame response models for hydrogen-rich fuels validated across a range of conditions, not only at the points used to fit them.
- Uncertainty quantification that gives the probability of instability for a design, tested on a published set of combustor cases.
- Passive design changes whose stabilising effect is predicted by a model before being confirmed in tests.

## Known approaches

Low-order acoustic network models coupled to measured or simulated flame transfer functions; Helmholtz solvers; large eddy simulation of the reacting flow; adjoint methods for finding which parameters the stability is most sensitive to; precursor detection with nonlinear time-series measures; passive dampers and active feedback control.

## Dead ends

Treating linear stability alone as the answer: some combustors are linearly stable but can be triggered into large oscillations by a finite disturbance. Single large eddy simulations that reproduce a known instability after the fact do not show predictive ability. Active control has worked in demonstrations but is rarely relied on in service, so it is not a substitute for prediction.
