---
id: likelihood-principle
title: Does Birnbaum's argument for the likelihood principle hold?
field: statistics
tier: grand
status: open
summary: Birnbaum argued in 1962 that two principles most statisticians accept force the likelihood principle, which most frequentist methods break. Sixty years on, experts still disagree on whether the proof is sound.
tags: [foundations, likelihood, conditionality, sufficiency, philosophy of statistics]
added: 2026-11-29
references:
  - Birnbaum (1962): On the Foundations of Statistical Inference | https://doi.org/10.1080/01621459.1962.10480660
  - Mayo (2014): On the Birnbaum Argument for the Strong Likelihood Principle | https://doi.org/10.1214/13-STS457
  - Evans (2013): What does the proof of Birnbaum's theorem prove? | https://doi.org/10.1214/13-EJS857
  - Gandenberger (2015): A New Proof of the Likelihood Principle | https://doi.org/10.1093/bjps/axt039
---
## The problem

The likelihood principle says that all the evidence an experiment gives about a parameter is contained in the likelihood function of the observed data. Two experiments that yield proportional likelihood functions should therefore support the same conclusions. Many standard methods break this rule: a p-value depends on outcomes that could have occurred but did not, so it changes with the stopping rule even when the likelihood is the same.

In 1962 Allan Birnbaum presented an argument that the likelihood principle follows from two principles that frequentists generally accept. The sufficiency principle says that a sufficient statistic carries all the evidence. The conditionality principle says that when a coin toss decides which of two experiments is run, only the experiment actually performed is relevant. If the argument is right, anyone who accepts both must give up methods that depend on the sampling plan.

The argument has been disputed ever since. Mayo argues that it is unsound, because the two principles are applied in ways that cannot hold together. Evans argues that the theorem, stated carefully, proves less than is claimed. Gandenberger offers a different proof from premises he argues are harder to reject. There is no agreed formal statement on which both sides accept that the question turns.

## Why it matters

The result bears on whether stopping rules, multiple looks at data and the design of an experiment should affect the conclusions drawn from it. These are practical questions in clinical trials and in the debate between Bayesian and frequentist methods.

## What counts as progress

- A fully formal statement of the principles and the theorem (ideally machine-checked) in which each premise is explicit, so that it is clear which version is proved and which is not.
- A precise account of where the published critiques and defences differ: which definition of "evidential meaning", which form of each principle, which step.
- A classification of weaker forms of conditionality and sufficiency, showing which pairs entail the likelihood principle and which do not, with proofs or counterexamples.
- An analysis of what a frequentist can consistently keep (for example, conditioning on some ancillary statistics but not all) with the consequences worked out for standard examples.

## Known approaches

Birnbaum's original construction using a mixture of two experiments; Durbin's and Kalbfleisch's restrictions on the order in which the principles are applied; relational formulations such as Evans's, which treat the principles as relations on inference bases; and alternative proofs from different premises, such as Gandenberger's.

## Dead ends

- Declaring the matter settled by citing only one side of the literature.
- Arguing about the likelihood principle's consequences (for example, for stopping rules) as though that decided whether the proof is valid.
- Restating the principles informally: the disagreement is about exactly how they are formalised.
