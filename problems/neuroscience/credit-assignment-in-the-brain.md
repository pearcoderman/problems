---
id: credit-assignment-in-the-brain
title: How does the brain solve credit assignment?
field: neuroscience
tier: grand
status: open
summary: Learning means changing the right synapses among billions so that behaviour improves. Artificial networks do this with backpropagation, which brains seem unable to run. What do real circuits do instead?
tags: [learning, synaptic plasticity, backpropagation, computational neuroscience]
added: 2026-11-29
references:
  - Lillicrap et al. (2020): Backpropagation and the brain | https://doi.org/10.1038/s41583-020-0277-3
  - Richards et al. (2019): A deep learning framework for neuroscience | https://doi.org/10.1038/s41593-019-0520-2
  - Lillicrap et al. (2016): Random synaptic feedback weights support error backpropagation for deep learning | https://doi.org/10.1038/ncomms13276
---
## The problem

When an animal makes a mistake, the synapses responsible may be many steps away from where the error shows up, in a different brain area or seconds earlier. Deciding how much each synapse contributed, and changing it accordingly, is the credit assignment problem.

Deep networks solve it with backpropagation, which sends exact error signals backwards through the same weights used going forwards. Real synapses don't obviously carry signals backwards, neurons communicate in spikes rather than precise numbers, and learning happens continuously rather than in separate forward and backward phases. Local rules such as Hebbian and spike-timing-dependent plasticity are biologically realistic but, on their own, don't scale to the hard tasks animals learn. Proposals in between include feedback alignment, dendritic error signals, predictive coding, equilibrium propagation, and three-factor rules gated by neuromodulators such as dopamine. None has been shown to be what the cortex actually does.

## Why it matters

How the brain learns is a central question in neuroscience. An answer would link synaptic plasticity, circuit anatomy and behaviour, and could inform both treatments for learning disorders and more efficient machine learning.

## What counts as progress

- Experiments that measure a candidate error signal in identified neurons or dendrites during learning and show that blocking it prevents learning while leaving performance on already learned tasks intact.
- A learning rule that uses only locally available signals and reaches performance comparable to backpropagation on standard benchmarks of increasing difficulty, with code released.
- Distinguishing predictions: specific measurements (for example, how weight changes correlate across connected layers) that would separate two or more candidate rules, published before the data are collected.

## Known approaches

Feedback alignment and its variants; segregated-dendrite and burst-multiplexing models of pyramidal neurons; predictive coding networks; equilibrium propagation; node and weight perturbation; dopamine-gated three-factor plasticity; inferring learning rules from recorded activity during training.

## Dead ends

- Showing that a rule can train a network is not evidence that the brain uses it.
- Reporting that brain activity resembles a trained deep network's activity says little about how the brain learned it; many learning rules can reach similar solutions.
- Rules that only work on small or easy tasks don't answer the scaling question.
