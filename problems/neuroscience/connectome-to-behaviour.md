---
id: connectome-to-behaviour
title: Why can't we predict a worm's behaviour from its wiring diagram?
field: neuroscience
tier: tractable
status: open
summary: The roundworm C. elegans has had a full map of its 302 neurons and their connections since 1986, yet its behaviour still can't be simulated from that map. What is missing?
tags: [connectome, C. elegans, neuromodulation, modelling]
added: 2026-11-29
references:
  - White et al. (1986): The structure of the nervous system of the nematode Caenorhabditis elegans | https://doi.org/10.1098/rstb.1986.0056
  - Bargmann and Marder (2013): From the connectome to brain function | https://doi.org/10.1038/nmeth.2451
  - Cook et al. (2019): Whole-animal connectomes of both Caenorhabditis elegans sexes | https://doi.org/10.1038/s41586-019-1352-7
---
## The problem

The hermaphrodite *C. elegans* has 302 neurons. Its chemical synapses and gap junctions were mapped from electron micrographs in 1986, and the map has since been revised and extended to both sexes. Despite this, no model built from the wiring diagram predicts the worm's behaviour well.

Known gaps include: the map doesn't say whether a synapse excites or inhibits, or how strong it is; neuromodulators such as neuropeptides and monoamines act outside the wired connections and can reconfigure circuits; many of the worm's neurons don't fire classic action potentials; and the same circuit can behave differently with the animal's state, such as hunger. Measurements of how signals actually spread between neurons have found that functional connections often differ from the anatomical ones.

## Why it matters

Large connectome projects are now under way for flies and parts of the mouse brain. The worm is the test case for how much a wiring diagram alone can explain, and what else must be measured.

## What counts as progress

- A model that predicts a specific, measured behaviour (for example a navigation or escape response) from the connectome plus a *stated* set of extra measurements, tested on data it wasn't fit to.
- A clear accounting of which missing ingredients (synapse signs, weights, neuromodulation, neuron dynamics) matter most for prediction, shown by adding them one at a time.
- Open datasets that pair whole-brain activity recordings with behaviour and the connectome in the same animals.

## Known approaches

Whole-brain calcium imaging in freely moving worms; systematic stimulation of single neurons to measure signal propagation; neuropeptide-receptor maps (the "wireless" connectome); biophysical simulation projects such as OpenWorm; reduced dynamical models of locomotion.

## Dead ends

Simulating the connectome with uniform, generic neurons and synapses has not reproduced behaviour.
