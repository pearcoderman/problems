---
id: boundary-layer-transition-prediction
title: Can we predict where a boundary layer turns turbulent?
field: engineering
tier: grand
status: open
summary: Flow over a wing or a high-speed vehicle starts smooth and becomes turbulent somewhere downstream, raising drag and heating. Predicting that location in real conditions still relies on calibrated rules.
tags: [fluid dynamics, aerodynamics, hypersonics, turbulence]
added: 2026-11-29
references:
  - Reshotko (1976): Boundary-layer stability and transition | https://doi.org/10.1146/annurev.fl.08.010176.001523
  - Fedorov (2011): Transition and Stability of High-Speed Boundary Layers | https://doi.org/10.1146/annurev-fluid-122109-160750
  - Wikipedia: Laminar–turbulent transition | https://en.wikipedia.org/wiki/Laminar%E2%80%93turbulent_transition
---
## The problem

The thin layer of fluid next to a surface begins laminar and becomes turbulent after disturbances grow large enough. The path depends on how disturbances from outside (free-stream turbulence, sound, surface roughness, particles) enter the layer, which instabilities amplify them, and how they finally break down. Linear stability theory describes the amplification stage well. The standard engineering method predicts transition where the computed amplification reaches a factor $e^N$, with $N$ chosen to match experiments. The value of $N$ changes with the facility and the flight environment, so the method is a calibrated correlation. At hypersonic speeds, wind tunnels are often too noisy to represent flight, and several instability types compete.

## Why it matters

Turbulent flow has several times the skin friction of laminar flow, and at hypersonic speeds several times the heating. Uncertainty in transition location forces heavy thermal protection on re-entry vehicles and limits the use of laminar-flow wings to save fuel.

## What counts as progress

- A method that predicts transition location from measured free-stream disturbances and surface roughness, with no facility-specific calibration, tested blind against quiet-tunnel or flight data.
- Receptivity theory or simulation that gives the initial disturbance amplitudes for realistic environments.
- Direct numerical simulations of the full path to turbulence for a flight-relevant case, validated against measurements.
- Open flight or quiet-tunnel datasets with the disturbance environment fully characterised.

## Known approaches

Linear stability theory and the $e^N$ method; parabolised stability equations; transient-growth and bypass-transition theory for high disturbance levels; direct numerical simulation; transport-equation transition models in engineering codes; quiet wind tunnels and flight experiments.

## Dead ends

An $N$ factor calibrated in one tunnel does not transfer to flight or to another tunnel. Roughness cannot be handled by a single height parameter; shape and distribution matter. Models validated only on flat plates at zero pressure gradient say little about real geometries with crossflow and curvature.
