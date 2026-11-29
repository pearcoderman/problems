---
id: representational-drift
title: Why do neural representations drift while behaviour stays stable?
field: neuroscience
tier: tractable
status: open
summary: In several brain areas the neurons that respond to a given stimulus or action change over days and weeks, though perception and skill stay the same. Why this happens and how the brain copes is unclear.
tags: [neural coding, plasticity, memory, chronic recording]
added: 2026-11-29
references:
  - Driscoll et al. (2017): Dynamic Reorganization of Neuronal Activity Patterns in Parietal Cortex | https://doi.org/10.1016/j.cell.2017.07.021
  - Rule, O'Leary and Harvey (2019): Causes and consequences of representational drift | https://doi.org/10.1016/j.conb.2019.08.005
  - Schoonover et al. (2021): Representational drift in primary olfactory cortex | https://doi.org/10.1038/s41586-021-03628-7
---
## The problem

Long-term recordings that follow the same neurons for weeks have found that their tuning changes even when the animal's behaviour does not. This has been reported in mouse parietal cortex during a learned navigation task, in the hippocampus, and in olfactory cortex, where the response to a familiar smell changes almost completely over a month. Other areas and conditions look far more stable. Three questions are open. Is drift real, or produced by unmeasured changes in behaviour, internal state or the recording itself? What causes it: random turnover of synapses, continued learning, or something with a function such as marking time? And how do downstream areas keep reading a code that changes?

## Why it matters

Theories of memory assume that what is stored stays put. Drift challenges that assumption, and it sets practical limits on brain-machine interfaces, whose decoders must be recalibrated as signals change.

## What counts as progress

- Experiments that measure drift while tracking behaviour and state closely enough to estimate how much apparent drift they explain.
- Tests of whether drift is confined to directions in activity space that do not affect the downstream readout, using recordings from connected areas at once.
- Manipulations that speed up or slow down drift (for example changing how often a stimulus is experienced, or altering plasticity) with a predicted effect on behaviour.
- Models that reproduce measured drift rates from measured synaptic turnover and make a further prediction that is then tested.

## Known approaches

Chronic two-photon calcium imaging and long-lasting electrode arrays; alignment methods that find a stable low-dimensional structure under changing single-cell tuning; network models with noisy plasticity and continual compensation; comparison of drift rates across areas and tasks.

## Dead ends

Changes in imaging quality, small shifts of the imaging plane and spike-sorting errors can all look like drift; controls for these must be shown. A stable decoder retrained each day does not show the brain's own readout is stable.
