---
id: fiducial-inference
title: Can fiducial inference be made coherent?
field: statistics
tier: grand
status: open
summary: Fisher's fiducial argument tries to give a probability distribution for an unknown parameter without choosing a prior. Whether any version of it is consistent, unique and well calibrated in general is still unsettled.
tags: [foundations, fiducial inference, confidence distributions, classical statistics]
added: 2026-11-29
references:
  - Hannig et al. (2016): Generalized Fiducial Inference: A Review and New Results | https://doi.org/10.1080/01621459.2016.1165102
  - Zabell (1992): R. A. Fisher and the Fiducial Argument | https://doi.org/10.1214/ss/1177011233
  - Wikipedia: Fiducial inference | https://en.wikipedia.org/wiki/Fiducial_inference
---
## The problem

In 1930 R. A. Fisher proposed a way to obtain a probability distribution for an unknown parameter from the data alone, with no prior distribution. For a single parameter with a suitable pivotal quantity the recipe is simple and gives the usual confidence intervals. Fisher believed it gave genuine probability statements about the parameter.

The argument ran into trouble once it was extended. With several parameters, different but equally natural constructions give different fiducial distributions. The distributions do not always behave like probabilities when parameters are transformed or marginalised. And outside special cases they need not match either a Bayesian posterior or exact frequentist coverage. Zabell's history describes how Fisher's own position shifted and why most statisticians came to regard the idea as a failure.

The idea has returned in several modern forms: generalised fiducial inference (reviewed by Hannig and colleagues), confidence distributions, Dempster–Shafer theory and inferential models. Each repairs some defects and accepts others. The open question is whether there is a prior-free way to assign distributions to parameters that is unique, obeys stated rules of consistency, and has guaranteed frequentist calibration, or whether these demands provably conflict.

## Why it matters

Scientists routinely read confidence intervals as probability statements about parameters. Fiducial inference is the attempt to make that reading legitimate, and its status marks the boundary between the Bayesian and frequentist schools.

## What counts as progress

- A precise theorem stating which combinations of properties (uniqueness, invariance under reparametrisation, consistency under marginalisation, exact or asymptotic coverage) a prior-free distribution can and cannot have, for a clearly defined class of models.
- Proofs of exact or higher-order coverage for a named fiducial method in models beyond the group-invariant cases, or explicit counterexamples.
- A characterisation of when the modern variants agree with each other and with objective Bayesian posteriors.
- Checked worked examples (ideally with code) where the variants differ, showing by simulation which is better calibrated.

## Known approaches

Pivotal quantities and group-invariant models, where fiducial, Bayesian and frequentist answers coincide; generalised fiducial distributions defined through a data-generating equation; confidence distributions and confidence curves; inferential models built on random sets; and asymptotic results of Bernstein–von Mises type for generalised fiducial distributions.

## Dead ends

- Treating a fiducial distribution as an ordinary posterior and applying the probability calculus to it freely: this is where the classical paradoxes arise.
- Claiming a resolution that works only in location–scale or other group models, where the problem was never in doubt.
- Reporting good simulated coverage in a few examples as a general guarantee.
