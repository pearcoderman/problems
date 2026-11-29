---
id: microdroplet-chemistry-audit
title: An audit of microdroplet chemistry claims
field: chemistry
tier: groundwork
status: open
summary: Reactions in tiny water droplets are reported to run far faster than in bulk, and even to make hydrogen peroxide from pure water. Some claims have been contested. Audit them against each paper's controls.
tags: [physical chemistry, interfaces, mass spectrometry, reproducibility]
added: 2026-11-29
references:
  - Yan, Bain, Cooks (2016): Organic reactions in microdroplets, reaction acceleration revealed by mass spectrometry | https://doi.org/10.1002/anie.201602270
  - Lee et al. (2019): Spontaneous generation of hydrogen peroxide from aqueous microdroplets | https://doi.org/10.1073/pnas.1911883116
  - Musskopf et al. (2021): The air–water interface of water microdroplets formed by ultrasonication or condensation does not produce H2O2 | https://doi.org/10.1021/acs.jpclett.1c02953
---
## The problem

Over the past decade many papers have reported that chemical reactions in micrometre-sized droplets, made by spraying, electrospray, ultrasonication or condensation, proceed much faster than the same reactions in bulk solution, often by several orders of magnitude. Proposed causes include strong electric fields at the air–water interface, partial solvation of reactants, evaporation that concentrates solutes, and the charge of the droplets. Some reports go further, describing reactions that are unfavourable in bulk water, such as the spontaneous formation of hydrogen peroxide from pure water microdroplets (Lee and colleagues, 2019).

Some of these results have been contested. Musskopf and colleagues found no hydrogen peroxide from droplets made by ultrasonication or condensation when ozone was excluded, and attributed earlier detections to ozone in the surrounding air. More generally, many acceleration claims rest on mass spectrometry, where reactions can continue in the ion source or in evaporating droplets, so the measured product ratio may not reflect what happened in the droplet.

## Why it matters

If microdroplet acceleration is real and general, it matters for atmospheric chemistry, prebiotic chemistry and synthesis. If many results come from artefacts of detection or contamination, that should be known before others build on them.

## What counts as progress

This is a **groundwork** task. The deliverable is a table covering a defined, reproducible sample of papers (for example, all papers matching a stated database query over a stated date range, or the most-cited 100). One row per claim:

- Reaction or product, droplet generation method, droplet size and charge, and the reported acceleration factor or yield, with how it was defined (relative to what bulk rate, at what concentration).
- Detection method: online mass spectrometry, offline collection and analysis (NMR, chromatography, colorimetric assay), or other.
- Controls: bulk reaction at matching concentrations after evaporation, reaction in the ion source without droplets, exclusion of ozone and other gas-phase oxidants, blank droplets, isotope labelling.
- Independent replications or challenges, with citations, and how the original authors responded.
- A graded verdict on a stated rubric (for example: supported by offline detection and controls; supported by mass spectrometry only; contested; refuted).

A summary should report how often each control appears and whether claims with offline detection differ systematically from those with online mass spectrometry only.

## Known approaches

Reviews of microdroplet chemistry; offline collection of sprayed droplets followed by NMR or chromatography; levitated single-droplet experiments; molecular simulations of interfacial fields and solvation.

## Dead ends

A product seen in a mass spectrometer may have formed during ionisation rather than in the droplet, so online detection alone can't establish an acceleration factor. Comparing a concentrated, evaporated droplet with a dilute bulk solution overstates acceleration. Detecting an oxidant without excluding ozone and other gas-phase sources does not show that water itself was oxidised.
