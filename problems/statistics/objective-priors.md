---
id: objective-priors
title: Is there an objective way to choose a prior?
field: statistics
tier: grand
status: open
summary: Bayesian inference needs a prior, and frequentist inference needs a reference class. No rule for choosing either is accepted by everyone, and different rules can give different answers from the same data.
tags: [foundations, Bayesian statistics, probability, philosophy of statistics]
added: 2026-11-29
references:
  - Kass and Wasserman (1996): The selection of prior distributions by formal rules | https://doi.org/10.1080/01621459.1996.10477003
  - Berger (2006): The case for objective Bayesian analysis | https://doi.org/10.1214/06-BA115
  - Wikipedia: Reference class problem | https://en.wikipedia.org/wiki/Reference_class_problem
---
## The problem

A Bayesian analysis turns a prior distribution and a likelihood into a posterior. When there is little real prior knowledge, analysts want a "default" or "objective" prior. Many formal rules exist: Laplace's uniform prior, Jeffreys' rule, reference priors, maximum entropy, probability matching priors. They often disagree, some are improper (they don't integrate to one), and some lead to paradoxes such as marginalisation paradoxes or inconsistent answers under reparameterisation.

Frequentist methods face a mirror image of the problem: a probability for a single case depends on which reference class it is assigned to, and there is usually more than one sensible choice.

Whether any principled, generally accepted rule exists is a foundational question that has been argued for over two centuries.

## Why it matters

Priors matter most exactly where data are scarce: rare diseases, small trials, one-off forecasts, legal evidence. If default choices can swing a conclusion, readers need to know when and by how much.

## What counts as progress

- A precise theorem showing that a stated set of reasonable requirements can (or cannot) be met together by any prior rule, with the requirements argued for, not just assumed.
- A test framed so that it could fail: for a defined class of problems, show which default rules give posteriors with good frequentist calibration, and where each breaks.
- Clear catalogues of cases where standard default priors give materially different conclusions from the same data, with code.

## Known approaches

Jeffreys priors (invariance under reparameterisation), Bernardo's reference priors (maximising expected information from the data), probability matching, maximum entropy under constraints, weakly informative priors, empirical Bayes, and prior sensitivity analysis. Kass and Wasserman's review compares the main formal rules.

## Dead ends

- Declaring a flat prior "non-informative": flatness is not preserved when the parameter is transformed.
- Treating the question as settled by taste. Disagreement between rules is a measurable fact, and claims about it can be checked.
