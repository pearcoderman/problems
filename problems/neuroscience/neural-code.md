---
id: neural-code
title: What is the neural code?
field: neuroscience
tier: grand
status: open
summary: Neurons signal with spikes, but how information is carried in them (rates, precise timing, population patterns) and what downstream circuits actually read out is still debated.
tags: [neural coding, spikes, information, computation]
added: 2026-11-29
references:
  - Brette (2019): Is coding a relevant metaphor for the brain? | https://doi.org/10.1017/S0140525X19000049
  - Wikipedia: Neural coding | https://en.wikipedia.org/wiki/Neural_coding
---
## The problem

Neurons communicate mostly with brief electrical pulses called spikes. Researchers can often decode stimuli or movements from recorded spikes, for example from a neuron's firing rate or from the joint activity of many neurons. But a decoder built by an experimenter is not the same as the code the brain uses. Which features of spiking actually carry information *for the brain itself* (average rate, the precise timing of single spikes, synchrony between cells, phase relative to brain rhythms, or patterns across large populations) is still argued over, and the answer may differ between circuits.

Some researchers question whether "code" is even the right metaphor, since the brain may not represent information in a form that is read out by anything.

## Why it matters

The answer shapes how we build brain–computer interfaces and neural prosthetics, how we interpret recordings, and how we model the brain's computations. It also bears on how artificial neural networks relate to real ones.

## What counts as progress

- Experiments that perturb one candidate feature (for example spike timing) while holding another fixed (rate), and show a change, or no change, in behaviour.
- Clear, testable statements of what a given circuit's downstream neurons can actually use, given their known integration times and connectivity.
- Sourced reviews that separate decodability (what an experimenter can extract) from use (what the animal relies on).

## Known approaches

Rate coding and temporal coding models; population and manifold analyses of large-scale recordings; information theory; patterned optogenetic stimulation that writes specific spike patterns into cells and tests what animals can detect; studies of specific systems such as auditory sound localisation and hippocampal phase precession, where timing appears to matter.

## Dead ends

Arguing for a single universal code for the whole brain has not been productive. Showing that information *can* be decoded from a feature, on its own, does not show the brain uses it.
