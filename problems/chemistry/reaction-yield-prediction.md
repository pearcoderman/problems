---
id: reaction-yield-prediction
title: Predicting chemical reaction yields
field: chemistry
tier: grand
status: open
summary: Chemists still cannot reliably predict how much product a new reaction will give. Can yields be predicted from first principles or data, across reaction types and conditions?
tags: [synthesis, machine learning, computational chemistry]
added: 2026-11-29
references:
  - Ahneman et al. (2018): Predicting reaction performance in C–N cross-coupling using machine learning | https://doi.org/10.1126/science.aar5169
  - Schwaller et al. (2021): Prediction of chemical reaction yields using deep learning | https://doi.org/10.1088/2632-2153/abc81d
---
## The problem

Given reactants, reagents, catalyst, solvent and temperature, what yield will a reaction give? Quantum chemistry can estimate barriers for a single pathway, but yields depend on competing pathways, catalyst deactivation, mixing, solubility, workup and impurities. Errors of a few kJ/mol in barriers translate into large errors in selectivity.

Machine-learning models trained on high-throughput experiment datasets can predict yields well within those narrow datasets. On broad literature or patent data they do much worse. Published yields are biased towards successes, record a single number without uncertainty, and omit failed reactions.

## Why it matters

Synthesis planning software can propose routes, but without reliable yields it cannot rank them. Accurate yield prediction would cut experimental trial and error in drug discovery and materials chemistry.

## What counts as progress

- A model that predicts yields on reaction types or substrates outside its training data better than strong simple baselines (for example, the mean yield for the reaction class), evaluated on prospective experiments.
- Datasets that include negative results and replicate measurements, so achievable accuracy can be estimated.
- Mechanistic or physics-based models that predict yield trends for a reaction class without fitting.

## Known approaches

Descriptor-based random forests; graph and transformer neural networks on reaction SMILES; transition-state calculations combined with microkinetic models; Bayesian optimisation for experiment planning.

## Dead ends

A published comment on the C–N coupling study (Chuang and Keiser, 2018) found that models given random or uninformative features performed surprisingly well on that dataset, suggesting strong scores can reflect dataset structure rather than chemistry. Literature yield data alone appears too noisy and biased to train general models.
