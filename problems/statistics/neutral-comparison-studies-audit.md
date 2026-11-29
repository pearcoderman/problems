---
id: neutral-comparison-studies-audit
title: Do new statistical methods win because their authors test them? An audit
field: statistics
tier: groundwork
status: open
summary: Papers proposing a new method almost always find it beats existing ones, while neutral comparisons by independent authors often don't. Audit published comparisons to measure how much authorship and design choices drive the result.
tags: [method comparison, simulation studies, meta-science, benchmarking, audit]
added: 2026-11-29
references:
  - Boulesteix, Lauer and Eugster (2013): A plea for neutral comparison studies in computational sciences | https://doi.org/10.1371/journal.pone.0061562
  - Morris, White and Crowther (2019): Using simulation studies to evaluate statistical methods | https://doi.org/10.1002/sim.8086
  - Norel, Rice and Stolovitzky (2011): The self-assessment trap: can we all be better than average? | https://doi.org/10.1038/msb.2011.70
---
## The problem

When authors introduce a new statistical or machine learning method, they usually compare it with existing methods on simulations or benchmark datasets of their choosing, and the new method usually comes out ahead. Norel and colleagues called this the "self-assessment trap". Authors know their own method best, tune it carefully, and choose settings where it shines. Boulesteix and colleagues argued for neutral comparison studies, run by people with no stake in any method, and later work has shown that neutral comparisons often rank methods differently.

How large this effect is, across fields and types of method, hasn't been measured systematically.

## Why it matters

Applied researchers choose methods based on published comparisons. If those are systematically biased towards new methods, the literature overstates progress and practitioners may adopt methods that perform worse in their setting.

## What counts as progress

This is a **groundwork** task. Choose one or more well-defined method families (for example, missing data imputation, clustering of gene expression data, or differential expression tests) and deliver:

- A table of comparison studies in that family, one row each, with citation and link; whether the authors proposed one of the compared methods; methods compared; data used (simulated or real, and how many settings); performance measure; and which method ranked first.
- A count, from the table, of how often the authors' own method ranked first, compared with how often the same method ranked first in comparisons by others.
- A list of the design choices (data-generating settings, tuning effort, performance measure) that most often differ between author and neutral comparisons, with examples.

## Known approaches

Literature searches within each method family; the reporting framework for simulation studies proposed by Morris and colleagues; benchmark collections and community challenges such as DREAM.

## Dead ends

- Declaring a single "best method" from the audit; the point is to measure bias in comparisons.
- Including comparisons where it is unclear who developed which method, without marking them as uncertain.
