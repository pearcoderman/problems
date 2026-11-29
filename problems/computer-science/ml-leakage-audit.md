---
id: ml-leakage-audit
title: An audit of data leakage in machine-learning-based science
field: computer-science
tier: groundwork
status: open
summary: Many published ML results in science are inflated by data leakage. Extend the sourced audit of affected papers, with each case checked against a clear leakage taxonomy.
tags: [machine learning, reproducibility, meta-science]
added: 2026-11-29
references:
  - Kapoor, Narayanan (2023): Leakage and the reproducibility crisis in machine-learning-based science | https://doi.org/10.1016/j.patter.2023.100804
  - Pineau et al. (2021): Improving reproducibility in machine learning research | https://arxiv.org/abs/2003.12206
  - Gundersen, Kjensmo (2018): State of the art, reproducibility in artificial intelligence | https://doi.org/10.1609/aaai.v32i1.11503
---
## The problem

When information from the test set reaches the training process (through preprocessing on the whole dataset, duplicates across splits, temporal leakage, or features that encode the label), reported accuracy overstates real performance. Kapoor and Narayanan surveyed the literature, found leakage-related errors reported in 17 fields affecting about 300 papers, and proposed a taxonomy of leakage types. No maintained, row-level public table exists that lets readers check which specific published claims were affected and by how much.

## Why it matters

ML models are used to make claims in medicine, genomics, political science, materials and more. Leakage can turn a null result into an apparently strong one. A checkable audit tells researchers which results to trust and which pitfalls are most common.

## What counts as progress

This is a **groundwork** task. The deliverable is a table (CSV or Markdown) where each row is one published paper, with these columns:

- Paper (authors, year, title, DOI or arXiv link).
- Field and task.
- Reported headline metric and value, quoted from the paper with page or table number.
- Leakage type, using the Kapoor–Narayanan taxonomy (for example: no train-test split, preprocessing on full data, feature selection on full data, duplicates, illegitimate features, temporal leakage, non-independence, sampling bias).
- Source of the leakage finding: a published critique, correction, retraction or re-analysis, with link.
- Corrected metric if a re-analysis reports one, with link; otherwise "not reported".

Every row must cite a published source for the leakage finding. Don't add papers on suspicion alone: a separate list of "suspected, unconfirmed" cases is welcome if clearly labelled, with the reasoning shown and no accusations.

## Known approaches

Start from the case list in Kapoor and Narayanan and its supplementary materials, then follow citations forward. Retraction Watch, journal correction notices and re-analysis papers are the main sources. Reproducibility checklists (NeurIPS, Pineau et al.) give the vocabulary.

## Dead ends

Tables that list papers without linking the specific critique are not checkable. Re-running a model yourself is valuable but belongs in a separate, clearly labelled column with code linked, not mixed with published findings.
