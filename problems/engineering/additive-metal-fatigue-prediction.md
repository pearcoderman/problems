---
id: additive-metal-fatigue-prediction
title: Predicting fatigue life of 3D-printed metal parts
field: engineering
tier: tractable
status: open
summary: Additively manufactured metals often fail by fatigue earlier and with more scatter than wrought metal. Can fatigue life be predicted from process data and inspection, part by part?
tags: [additive manufacturing, fatigue, qualification, metals]
added: 2026-11-29
references:
  - Yadollahi and Shamsaei (2017): Additive manufacturing of fatigue resistant materials, challenges and opportunities | https://doi.org/10.1016/j.ijfatigue.2017.01.001
  - Wikipedia: Fatigue (material) | https://en.wikipedia.org/wiki/Fatigue_(material)
---
## The problem

Laser powder-bed fusion and related processes can print complex titanium, nickel, aluminium and steel parts. Static strength is often good, but fatigue performance is frequently worse than wrought material and far more variable. Cracks typically start at gas pores, lack-of-fusion defects, unmelted powder and rough as-built surfaces. Residual stresses and unusual microstructures add further variation.

Because defects differ from build to build and even from location to location in one part, conventional fatigue design based on coupon tests and safety factors is either very conservative or uncertain. Qualification for aerospace and medical parts is consequently slow and costly.

## Why it matters

Fatigue governs the life of most structural parts under cyclic load. A reliable, defect-aware prediction would let printed parts be certified faster and used in more safety-critical roles.

## What counts as progress

- A model that predicts fatigue life (with scatter) of specimens from CT-measured defect populations and surface data, validated on builds it was not fitted to.
- Demonstrations that in-situ process monitoring (melt-pool or layer imaging) can flag parts or regions with reduced fatigue life.
- Open datasets linking build parameters, CT scans and fatigue test results for the same specimens.

## Known approaches

Murakami's $\sqrt{\text{area}}$ defect parameter and Kitagawa–Takahashi diagrams; fracture-mechanics models of crack growth from defects; extreme-value statistics of defect size; hot isostatic pressing and machining to remove defects; machine-learning models trained on defect features.

## Dead ends

Using average porosity alone correlates poorly with fatigue life, since the largest defect near the surface usually controls failure. Results on machined, HIPed coupons do not transfer to as-built parts with rough surfaces.
