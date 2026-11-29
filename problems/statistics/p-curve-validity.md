---
id: p-curve-validity
title: Can we detect p-hacking from published p-values?
field: statistics
tier: tractable
status: open
summary: Methods such as p-curve infer evidential value and p-hacking from the distribution of significant p-values. How reliable are they under realistic mixes of true effects, heterogeneity and selective reporting?
tags: [meta-science, p-hacking, publication bias, meta-analysis]
added: 2026-11-29
references:
  - Simonsohn, Nelson and Simmons (2014): P-curve: a key to the file-drawer | https://doi.org/10.1037/a0033242
  - Head et al. (2015): The extent and consequences of p-hacking in science | https://doi.org/10.1371/journal.pbio.1002106
  - Bruns and Ioannidis (2016): p-Curve and p-hacking in observational research | https://doi.org/10.1371/journal.pone.0149144
---
## The problem

If a set of studies reports only significant results, the shape of their p-values below 0.05 carries information. True effects should produce many very small p-values (a right-skewed curve). p-hacking, the theory goes, produces a bump just below 0.05. P-curve and related tools turn this into tests of "evidential value", and large text-mining studies have applied them across thousands of papers.

Critics have shown that these inferences can mislead. Heterogeneous true effects, confounding in observational studies, rounding of reported p-values, and different forms of p-hacking (some of which do not produce a bump) can all distort the curve. Simulation studies reach different verdicts depending on their assumptions, and there is no agreed account of when the methods can be trusted.

## Why it matters

These tools are used to judge whole literatures and sometimes individual researchers. A false alarm or a false all-clear has real consequences.

## What counts as progress

- Simulation studies with pre-registered, realistic data-generating models (including effect heterogeneity and several p-hacking strategies) that report error rates of each method.
- Validation against literatures where the truth is now known from large registered replications.
- A clear statement of the conditions under which each method's conclusions hold, with code others can rerun.

## Known approaches

P-curve, p-uniform, z-curve, caliper tests around thresholds, selection models, and text-mined distributions of p-values from abstracts and results sections.

## Dead ends

- Text-mining p-values from abstracts without accounting for which results authors choose to put there.
- Treating a single method's verdict on a literature as proof of misconduct or of a real effect.
