---
id: reliability-paradox
title: Can classic cognitive tasks measure differences between individuals?
field: psychology
tier: tractable
status: open
summary: Tasks such as Stroop give robust effects on average but unreliable scores for individuals, the "reliability paradox". Is this a measurement limit that better methods can fix, or are the true differences small?
tags: [measurement, reliability, individual differences, cognitive control]
added: 2026-11-29
references:
  - Hedge, Powell and Sumner (2018): The reliability paradox: why robust cognitive tasks do not produce reliable individual differences | https://doi.org/10.3758/s13428-017-0935-1
  - Enkavi et al. (2019): Large-scale analysis of test–retest reliabilities of self-regulation measures | https://doi.org/10.1073/pnas.1818430116
  - Rouder and Haaf (2019): A psychometrics of individual differences in experimental tasks | https://doi.org/10.3758/s13423-018-1558-y
---
## The problem

Experimental psychology has a set of tasks whose effects appear in almost every sample: the Stroop task, the flanker task, the stop-signal task and others. Researchers also use scores on these tasks to compare individuals, for example to ask whether people with better "inhibition" differ in other ways.

Hedge and colleagues pointed out in 2018 that these two uses pull against each other. A task gives a dependable average effect when people differ little from one another, but a score can only rank people reliably when they differ a lot compared with the measurement noise. They found that the test-retest reliability of several classic tasks was too low for studying individuals. Enkavi and colleagues tested a large set of self-regulation measures twice in the same people and found that task measures were much less stable over time than questionnaires.

What follows is debated. One view is that the scores are poor but the underlying differences are real, and that statistical models which separate trial noise from true variation, or tasks redesigned for the purpose, can recover them. Rouder and Haaf developed such models and showed that correcting for noise is possible in principle but that the true differences in these effects are small relative to trial noise, so that very many trials are needed. Another view is that for some effects there is little stable difference between people to find, and that concepts such as a general ability to inhibit need rethinking.

## Why it matters

Low reliability limits every correlation a score can show, so it affects studies linking tasks to the brain, to genes, to questionnaires and to behaviour. Many such studies may have been unable to find what they looked for.

## What counts as progress

- A task or scoring method that reaches a stated level of test-retest reliability in a preregistered study with an independent sample, with data and code shared.
- An analysis of open datasets that estimates, for each classic task, the true between-person variation and the number of trials needed for reliable scores.
- A test of whether noise-corrected scores from different tasks said to measure the same ability correlate with one another.
- A sourced table of published reliabilities for common tasks: sample, number of trials, retest interval and scoring method.

## Known approaches

Test-retest studies; hierarchical Bayesian models of trial-level data; cognitive models such as drift-diffusion that replace difference scores with model parameters; gamified or adaptive versions of tasks; latent-variable models across several tasks.

## Dead ends

Correcting a correlation for unreliability after the fact gives wide uncertainty and can't rescue a small study. Adding trials helps only up to a point, as fatigue and practice change what is measured. A high reliability found by choosing among many scoring methods in one sample may not hold in the next. A robust group effect says nothing about how well a task ranks individuals.
