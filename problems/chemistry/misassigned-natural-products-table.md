---
id: misassigned-natural-products-table
title: A table of misassigned natural product structures
field: chemistry
tier: groundwork
status: open
summary: Hundreds of published natural product structures were later shown to be wrong, often by total synthesis. Build a sourced table of revisions, recording what went wrong and which method caught it.
tags: [natural products, structure elucidation, NMR, total synthesis]
added: 2026-11-29
references:
  - Nicolaou, Snyder (2005): Chasing molecules that were never there, misassigned natural products and the role of chemical synthesis in modern structure elucidation | https://doi.org/10.1002/anie.200460864
  - Maier (2009): Structural revisions of natural products by total synthesis | https://doi.org/10.1039/b809658a
  - Rychnovsky (2006): Predicting NMR spectra by computational methods, structure revision of hexacyclinol | https://doi.org/10.1021/ol0611346
  - Smith, Goodman (2010): Assigning stereochemistry to single diastereoisomers by GIAO NMR calculation, the DP4 probability | https://doi.org/10.1021/ja105035r
---
## The problem

The structures of natural products (compounds isolated from plants, microbes and marine organisms) are usually deduced from NMR spectroscopy and mass spectrometry, often on small samples that can't be crystallised. Mistakes happen: wrong ring sizes, wrong connectivity and, most often, wrong relative or absolute stereochemistry. Reviews by Nicolaou and Snyder (2005) and by Maier (2009) collected hundreds of structures revised after publication, many because a total synthesis of the proposed structure gave a compound whose spectra didn't match the natural one. A well-known case is hexacyclinol, whose proposed structure was revised after Rychnovsky's computed NMR spectra pointed to a different one, later confirmed.

Since then, computational methods such as DP4 probabilities from calculated NMR shifts, microcrystal electron diffraction and crystalline-sponge X-ray methods have changed how structures are checked. There is no maintained, open, sourced table of revisions that would show how often errors occur, what kinds are most common, and whether these methods have reduced them.

## Why it matters

Wrong structures waste synthetic effort, mislead studies of biological activity and biosynthesis, and contaminate databases used to train structure-prediction and spectrum-prediction models.

## What counts as progress

This is a **groundwork** task. The deliverable is an open table, built from the published reviews and a stated literature search, with one row per revised structure:

- Compound name, source organism, original structure paper and revision paper (DOIs).
- Type of error: constitution, relative stereochemistry, absolute configuration, or molecular formula.
- Methods used in the original assignment (which NMR experiments, crystallography or not, sample amount if stated).
- What revealed the error: total synthesis, computed NMR (for example DP4), X-ray or electron diffraction, re-isolation and re-analysis.
- Years of the original assignment and of the revision.

A short summary should give counts by error type and by revealing method, and show how these change over time, with the search method stated so the table can be extended.

## Known approaches

The 2005 and 2009 reviews and later reviews of structural revisions; journal searches for "structure revision" and "revised structure"; natural product databases; computed NMR comparison tools.

## Dead ends

Counts of revisions per year can't be read directly as error rates without the number of new structures published each year as the denominator. A revision listed in a review should be checked against the primary papers, since some proposed revisions were themselves later revised.
